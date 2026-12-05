/* Udemy Dark Mode — service worker.
 *
 * Deliberately small: it owns the keyboard shortcut, the toolbar badge and
 * first-run defaults. The theme itself is applied by the content script.
 */

importScripts("/src/common/config.js");

const CONFIG = self.UDM_CONFIG;

async function refreshBadge(settings) {
    const enabled = settings.enabled;

    await chrome.action.setBadgeBackgroundColor({
        color: enabled ? "#b49aff" : "#4a5164"
    });

    /* A darkened icon is its own signal, so only the "off" state needs a
       badge. Text is limited to four characters by the platform. */
    await chrome.action.setBadgeText({ text: enabled ? "" : "OFF" });

    if (chrome.action.setBadgeTextColor) {
        await chrome.action.setBadgeTextColor({ color: "#ffffff" }).catch(() => {});
    }
}

async function syncBadge() {
    const settings = await CONFIG.load();
    await refreshBadge(settings);
    return settings;
}

chrome.runtime.onInstalled.addListener(async () => {
    const existing = await chrome.storage.local.get(CONFIG.STORAGE_KEY);
    if (existing[CONFIG.STORAGE_KEY] === undefined) {
        await chrome.storage.local.set({ [CONFIG.STORAGE_KEY]: Object.assign({}, CONFIG.DEFAULTS) });
    }
    await syncBadge();
});

chrome.runtime.onStartup.addListener(() => {
    syncBadge().catch(() => {});
});

chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "toggle-dark-mode") return;
    const settings = await CONFIG.load();
    await CONFIG.save({ enabled: !settings.enabled });
});

CONFIG.subscribe((settings) => {
    refreshBadge(settings).catch(() => {});
});

/* Keep the badge correct on first load of a fresh worker. */
syncBadge().catch(() => {});
