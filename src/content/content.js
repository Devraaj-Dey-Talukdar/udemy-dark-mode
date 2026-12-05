/* Udemy Dark Mode — content script.
 *
 * Responsibilities:
 *   1. Decide the theme synchronously at document_start so there is no
 *      white flash before the first paint.
 *   2. Keep the decision in sync with chrome.storage and with client-side
 *      route changes.
 *
 * The stylesheet is written against two attributes on <html>:
 *   data-udm-theme  = "dark" | "light"
 *   data-udm-page   = "player" | "course" | "my-learning" | "browse" | "cart" | "other"
 *
 * When the theme is off the attribute simply does not say "dark", so every
 * rule in the stylesheets stops matching. There is no need to unload CSS.
 */
(() => {
    "use strict";

    const CONFIG = globalThis.UDM_CONFIG;
    if (!CONFIG) return;

    const root = document.documentElement;
    if (!root) return;

    const THEME_ATTR = "data-udm-theme";
    const PAGE_ATTR = "data-udm-page";
    const SURFACE_ATTR = "data-udm-surface";
    const ACCENT_ATTR = "data-udm-accent";

    /* -----------------------------------------------------------------
     * Route classification
     * --------------------------------------------------------------- */

    const ROUTES = [
        { page: "player", pattern: /^\/course\/[^/]+\/learn(?:\/|$)/i },
        { page: "course", pattern: /^\/course\/[^/]+(?:\/|$)/i },
        { page: "my-learning", pattern: /^\/home\/my-courses(?:\/|$)/i },
        { page: "browse", pattern: /^\/(?:courses|browse|collections|topic|featured-topics)(?:\/|$)/i },
        { page: "cart", pattern: /^\/(?:cart|payment|checkout|purchase)(?:\/|$)/i }
    ];

    function classify(pathname) {
        const path = pathname || "/";
        for (const route of ROUTES) {
            if (route.pattern.test(path)) return route.page;
        }
        return "other";
    }

    /* -----------------------------------------------------------------
     * State
     * --------------------------------------------------------------- */

    /* Merely *touching* window.localStorage throws when storage is blocked
       by policy or a partitioned profile, so every access goes through this
       helper. Passing null through to the config helpers is safe: they treat
       it as "no cache available". */
    const cache = (() => {
        try {
            return window.localStorage;
        } catch (error) {
            return null;
        }
    })();

    let settings = CONFIG.readCache(cache) || Object.assign({}, CONFIG.DEFAULTS);
    let lastSignature = "";

    /** A page the user has explicitly opted out of. */
    function isOptedOut(page) {
        return page === "player" && !settings.player;
    }

    /* -----------------------------------------------------------------
     * Apply
     * --------------------------------------------------------------- */

    function apply(force) {
        const page = classify(window.location.pathname);
        const dark = settings.enabled && !isOptedOut(page);
        const theme = dark ? "dark" : "light";
        const signature = [theme, page, settings.surface, settings.accent].join("|");

        if (!force && signature === lastSignature) return;
        lastSignature = signature;

        root.setAttribute(THEME_ATTR, theme);
        root.setAttribute(PAGE_ATTR, page);
        root.setAttribute(SURFACE_ATTR, settings.surface);
        root.setAttribute(ACCENT_ATTR, settings.accent);

        /* Kept so a page reload does not depend on chrome.storage. */
        CONFIG.writeCache(cache, settings);
    }

    /* -----------------------------------------------------------------
     * Navigation tracking
     *
     * Udemy is a Next.js app that never does a full page load between
     * routes. Three signals, cheapest first:
     *
     * 1. popstate / hashchange — browser back and forward.
     * 2. A shallow observer on <head>. Content scripts live in an isolated
     *    world, so wrapping history.pushState here cannot see the page's own
     *    calls; but every route change makes Next.js swap the document title,
     *    meta tags and stylesheets in <head>, which this does observe.
     * 3. A low-frequency href comparison as a backstop.
     *
     * `apply()` bails out when the resulting signature is unchanged, so a
     * burst of head mutations costs one string comparison.
     * --------------------------------------------------------------- */

    let navScheduled = false;

    function scheduleApply() {
        if (navScheduled) return;
        navScheduled = true;
        requestAnimationFrame(() => {
            navScheduled = false;
            apply(false);
        });
    }

    function wrapHistoryMethod(name) {
        const original = history[name];
        if (typeof original !== "function" || original.__udmWrapped) return;
        const wrapped = function () {
            const result = original.apply(this, arguments);
            scheduleApply();
            return result;
        };
        wrapped.__udmWrapped = true;
        try {
            history[name] = wrapped;
        } catch (error) {
            /* Harmless: the head observer and the interval cover this. */
        }
    }

    wrapHistoryMethod("pushState");
    wrapHistoryMethod("replaceState");

    window.addEventListener("popstate", scheduleApply, { passive: true });
    window.addEventListener("hashchange", scheduleApply, { passive: true });

    /* At document_start <head> may not have been parsed yet. Watching the
       root shallowly until it appears avoids attaching a subtree observer to
       the entire document, which is what made the original build expensive. */
    const headObserver = new MutationObserver(scheduleApply);

    function observeHead() {
        if (document.head) {
            headObserver.observe(document.head, {
                childList: true,
                subtree: true,
                characterData: true
            });
        }
    }

    if (document.head) {
        observeHead();
    } else {
        const waiter = new MutationObserver(() => {
            if (!document.head) return;
            waiter.disconnect();
            observeHead();
        });
        waiter.observe(root, { childList: true });
    }

    let lastHref = window.location.href;
    window.setInterval(() => {
        if (window.location.href === lastHref) return;
        lastHref = window.location.href;
        apply(false);
    }, 500);

    /* -----------------------------------------------------------------
     * Boot
     * --------------------------------------------------------------- */

    apply(true);

    /* Reconcile with chrome.storage once it answers, then follow it live. */
    if (globalThis.chrome && chrome.storage && chrome.storage.local) {
        chrome.storage.local
            .get(CONFIG.STORAGE_KEY)
            .then((result) => {
                const stored = result && result[CONFIG.STORAGE_KEY];
                if (stored === undefined) {
                    /* First run: persist the defaults we are already using. */
                    return chrome.storage.local.set({ [CONFIG.STORAGE_KEY]: settings });
                }
                settings = CONFIG.normalize(stored);
                apply(true);
                return undefined;
            })
            .catch(() => {});

        CONFIG.subscribe((next) => {
            settings = next;
            apply(true);
        });
    }

    /* Lets the popup detect tabs that were opened before the extension was
       installed (no content script yet, so no theme until a reload). */
    if (globalThis.chrome && chrome.runtime && chrome.runtime.onMessage) {
        chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
            if (message && message.type === "udm:ping") {
                sendResponse({ ok: true, theme: root.getAttribute(THEME_ATTR) });
            }
            return false;
        });
    }
})();
