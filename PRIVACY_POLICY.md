# Privacy Policy — Udemy Dark Mode

**Last updated:** 6 December 2026  
**Extension version covered:** 0.3.34

Udemy Dark Mode is an unofficial browser extension that applies a user-configurable dark theme to pages on `udemy.com` and `www.udemy.com`.

## Information the extension handles

The extension does not collect, sell, or transmit personal information, browsing history, course content, account information, or user settings to the developer or to third parties.

The extension processes the current Udemy page path locally in the browser so it can select the correct page-specific stylesheet. This route check is not sent to a server.

The extension stores only its appearance preferences, such as whether the theme is enabled, the selected surface, the accent colour, and whether the course-player theme is enabled. These preferences are stored locally using Chrome's `chrome.storage.local` API. A small local-storage copy is also maintained on Udemy pages so the theme can be applied before the page's first paint. These settings are not sent to the developer or synced by this extension to an external service.

## Permissions

- **Storage:** saves the extension's appearance preferences locally in the browser.
- **Udemy host access:** allows the extension's content scripts and stylesheets to run on Udemy pages and detect the current page type. The extension does not request access to other websites.

## Sharing and third parties

The extension does not sell, share, or disclose information to advertisers, analytics providers, data brokers, or other third parties. It contains no analytics SDK, advertising code, or remote executable code.

Udemy's own website, services, and privacy practices remain separate and are governed by Udemy's policies when you use Udemy.

## Data retention and deletion

Appearance preferences remain in the browser's extension storage while the extension is installed. Chrome manages the extension storage lifecycle. The local theme cache on Udemy may remain in that site's local storage until the site's data is cleared. You can clear Udemy site data through your browser's site settings.

## Changes to this policy

If the extension's data practices change, this policy will be updated before or alongside the release that introduces those changes. The updated date and policy will be published with the source repository and reflected in the Chrome Web Store listing where applicable.

## Contact

For privacy questions, use the contact method published on the extension's GitHub repository or Chrome Web Store listing.

---

Udemy Dark Mode is an independent project and is not affiliated with, endorsed by, or sponsored by Udemy, Inc.
