# Udemy Dark Mode

A customizable dark theme for Udemy's website, including the homepage, course pages, My Learning dashboard, and course player.

> **Unofficial community project.** This extension is not affiliated with, endorsed by, or sponsored by Udemy, Inc. Udemy is a trademark of its respective owner.

## Features

- Dark theme for supported Udemy pages: homepage/browse, course details, My Learning, and the course player.
- Three surface modes: Soft, Deep, and OLED.
- Three accent themes: Purple, Blue, and Teal.
- Independent course-player theme toggle.
- Toolbar popup with enable/disable, theme, accent, and player controls.
- Keyboard shortcut: `Alt+Shift+D` (Chrome shortcut configuration can be changed at `chrome://extensions/shortcuts`).
- No build step or external runtime dependencies.

## Compatibility

- Manifest V3.
- Chrome 105 or newer (as declared by `minimum_chrome_version`).
- Runs only on `https://www.udemy.com/*` and `https://udemy.com/*`.

## Install locally (Developer mode)

1. Download this repository as a ZIP and extract it, or clone it with Git.
2. Open `chrome://extensions` in Chrome or `brave://extensions` in Brave.
3. Enable **Developer mode**.
4. Select **Load unpacked**.
5. Choose the project folder containing `manifest.json` (this repository root).
6. Open Udemy and refresh any Udemy tabs that were already open.

The extension is also intended to be distributed through the Chrome Web Store once the listing has passed Google's review.
The extension is already available on Microsoft Edge extensions store  `https://microsoftedge.microsoft.com/addons/detail/udemy-dark-mode/hmfklfbongihkgnkbpcfeeialfjbeelf`

## User settings and permissions

The extension declares only:

- `storage` — persists the user's selected theme settings in `chrome.storage.local`.
- Host access to `udemy.com` and `www.udemy.com` — allows the content scripts and stylesheets to run only on Udemy pages.

The content script reads the current Udemy page path locally to choose the appropriate page styling and follows client-side route changes. It does not send page content, browsing activity, account details, or settings to a server. It does not include remotely hosted executable code.

See [PRIVACY_POLICY.md](PRIVACY_POLICY.md) for the project's privacy statement and [STORE_LISTING_DRAFT.md](STORE_LISTING_DRAFT.md) for draft Chrome Web Store text and permission justifications.

## Project structure

```text
.
├── manifest.json
├── icons/
└── src/
    ├── background/       # Service worker, shortcut and toolbar badge
    ├── common/           # Shared settings and storage helpers
    ├── content/          # Udemy page detection and theme styles
    └── popup/            # Extension popup UI
```

## Development

There is no transpilation or bundling step. The content stylesheets are listed in the order they are applied in `manifest.json`. Keep the manifest version updated for each release and validate that every referenced file exists before packaging.

### Package for the Chrome Web Store

Create a ZIP containing the contents of the project root, so that `manifest.json` is at the ZIP root. Do not ZIP the parent folder itself. For this release, use the separately provided `udemy-dark-mode-v0.3.34-store.zip` file for the Chrome Web Store upload. Attach that ZIP to the GitHub release as described in [GITHUB_PUBLISH.md](GITHUB_PUBLISH.md).

## Contributing

Bug reports should include the Udemy page type, the relevant DOM element/classes (when applicable), the expected appearance, and a screenshot. Avoid sharing course account details, private course materials, cookies, or other personal information.

## License

## License

This project is licensed under the MIT License.
See [LICENSE](LICENSE) for details.

The license applies to this project's original code and assets only.
Udemy's name, logos, trademarks and website content remain the
property of their respective owners.
