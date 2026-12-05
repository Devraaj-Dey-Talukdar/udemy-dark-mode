/* Udemy Dark Mode — shared configuration.
 *
 * Loaded as a classic script by the content script, the service worker and
 * the popup so the extension needs no build step. Everything hangs off
 * `globalThis.UDM_CONFIG`.
 */
(function (global) {
    "use strict";

    /** Key used inside chrome.storage.local. */
    const STORAGE_KEY = "settings";

    /** Key used inside window.localStorage as a synchronous cache. */
    const CACHE_KEY = "udm:settings";

    const DEFAULTS = Object.freeze({
        enabled: true,
        surface: "deep",
        accent: "purple",
        player: true
    });

    const ENUMS = Object.freeze({
        surface: ["soft", "deep", "oled"],
        accent: ["purple", "blue", "teal"]
    });

    /** Coerce anything at all into a valid settings object. */
    function normalize(raw) {
        const out = Object.assign({}, DEFAULTS);
        if (!raw || typeof raw !== "object") return out;

        if (typeof raw.enabled === "boolean") out.enabled = raw.enabled;
        if (typeof raw.player === "boolean") out.player = raw.player;
        if (ENUMS.surface.indexOf(raw.surface) !== -1) out.surface = raw.surface;
        if (ENUMS.accent.indexOf(raw.accent) !== -1) out.accent = raw.accent;

        return out;
    }

    /* ---------------------------------------------------------------
     * Synchronous cache.
     *
     * chrome.storage is asynchronous, but the theme has to be decided
     * before the first paint or the page flashes white. The content
     * script therefore mirrors the settings into localStorage, which can
     * be read synchronously at document_start.
     * ------------------------------------------------------------- */

    function readCache(storage) {
        try {
            const raw = storage.getItem(CACHE_KEY);
            return raw ? normalize(JSON.parse(raw)) : null;
        } catch (error) {
            return null;
        }
    }

    function writeCache(storage, value) {
        try {
            storage.setItem(CACHE_KEY, JSON.stringify(normalize(value)));
        } catch (error) {
            /* Private mode / storage disabled — the async path still works. */
        }
    }

    /* ---------------------------------------------------------------
     * Authoritative settings.
     * ------------------------------------------------------------- */

    function hasStorage() {
        return Boolean(global.chrome && global.chrome.storage && global.chrome.storage.local);
    }

    async function load() {
        if (!hasStorage()) return Object.assign({}, DEFAULTS);
        try {
            const result = await global.chrome.storage.local.get(STORAGE_KEY);
            return normalize(result && result[STORAGE_KEY]);
        } catch (error) {
            return Object.assign({}, DEFAULTS);
        }
    }

    async function save(patch) {
        const next = normalize(Object.assign({}, await load(), patch));
        if (hasStorage()) {
            await global.chrome.storage.local.set({ [STORAGE_KEY]: next });
        }
        return next;
    }

    async function reset() {
        const next = Object.assign({}, DEFAULTS);
        if (hasStorage()) {
            await global.chrome.storage.local.set({ [STORAGE_KEY]: next });
        }
        return next;
    }

    /** Subscribe to settings changes. Returns an unsubscribe function. */
    function subscribe(handler) {
        if (!(global.chrome && global.chrome.storage && global.chrome.storage.onChanged)) {
            return function () {};
        }
        const listener = (changes, area) => {
            if (area !== "local" || !changes[STORAGE_KEY]) return;
            handler(normalize(changes[STORAGE_KEY].newValue));
        };
        global.chrome.storage.onChanged.addListener(listener);
        return function () {
            global.chrome.storage.onChanged.removeListener(listener);
        };
    }

    global.UDM_CONFIG = {
        STORAGE_KEY,
        CACHE_KEY,
        DEFAULTS,
        ENUMS,
        normalize,
        readCache,
        writeCache,
        load,
        save,
        reset,
        subscribe
    };
})(typeof globalThis !== "undefined" ? globalThis : self);
