/* Udemy Dark Mode — popup controller. */
(() => {
    "use strict";

    const CONFIG = globalThis.UDM_CONFIG;
    if (!CONFIG) return;

    const $ = (id) => document.getElementById(id);

    const els = {
        theme: $("theme-toggle"),
        player: $("player-toggle"),
        status: $("status"),
        version: $("version"),
        reload: $("reload"),
        reset: $("reset")
    };

    const UDEMY_URL = /^https:\/\/(?:www\.)?udemy\.com\//i;
    const PLAYER_URL = /^https:\/\/(?:www\.)?udemy\.com\/course\/[^/]+\/learn(?:\/|$)/i;

    let settings = Object.assign({}, CONFIG.DEFAULTS);
    let tab = null;

    /* -----------------------------------------------------------------
     * Rendering
     * --------------------------------------------------------------- */

    function setStatus(text, tone) {
        els.status.textContent = text;
        els.status.classList.toggle("app__status--active", tone === "active");
        els.status.classList.toggle("app__status--warn", tone === "warn");
    }

    function updateStatus() {
        const url = tab && tab.url;

        if (!UDEMY_URL.test(url || "")) {
            setStatus("Open udemy.com to see the theme");
            return;
        }
        if (!settings.enabled) {
            setStatus("Theme is switched off", "warn");
            return;
        }
        if (PLAYER_URL.test(url) && !settings.player) {
            setStatus("Course player is excluded", "warn");
            return;
        }
        setStatus("Active on this tab", "active");
    }

    function render() {
        els.theme.setAttribute("aria-checked", String(settings.enabled));
        els.player.setAttribute("aria-checked", String(settings.player));
        document.body.classList.toggle("is-off", !settings.enabled);
        document.body.dataset.accent = settings.accent;

        for (const input of document.querySelectorAll('input[name="surface"]')) {
            input.checked = input.value === settings.surface;
        }
        for (const input of document.querySelectorAll('input[name="accent"]')) {
            input.checked = input.value === settings.accent;
        }

        updateStatus();
    }

    /* -----------------------------------------------------------------
     * Wiring
     * --------------------------------------------------------------- */

    async function update(patch) {
        settings = await CONFIG.save(patch);
        render();
    }

    els.theme.addEventListener("click", () => update({ enabled: !settings.enabled }));
    els.player.addEventListener("click", () => update({ player: !settings.player }));

    for (const input of document.querySelectorAll('input[name="surface"]')) {
        input.addEventListener("change", () => {
            if (input.checked) update({ surface: input.value });
        });
    }

    for (const input of document.querySelectorAll('input[name="accent"]')) {
        input.addEventListener("change", () => {
            if (input.checked) update({ accent: input.value });
        });
    }

    els.reset.addEventListener("click", async () => {
        settings = await CONFIG.reset();
        render();
    });

    els.reload.addEventListener("click", () => {
        if (tab && typeof tab.id === "number") {
            chrome.tabs.reload(tab.id);
        }
        window.close();
    });

    /* -----------------------------------------------------------------
     * Boot
     * --------------------------------------------------------------- */

    /**
     * A tab that was already open before the extension was installed has no
     * content script in it. Ask it directly; silence means "reload needed".
     */
    async function checkInjected() {
        if (!tab || typeof tab.id !== "number" || !UDEMY_URL.test(tab.url || "")) {
            els.reload.hidden = true;
            return;
        }
        try {
            const response = await chrome.tabs.sendMessage(tab.id, { type: "udm:ping" });
            els.reload.hidden = Boolean(response && response.ok);
        } catch (error) {
            els.reload.hidden = false;
        }
    }

    (async function init() {
        els.version.textContent = "v" + chrome.runtime.getManifest().version;

        settings = await CONFIG.load();

        try {
            const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
            tab = tabs && tabs[0] ? tabs[0] : null;
        } catch (error) {
            tab = null;
        }

        render();
        checkInjected();
    })();
})();
