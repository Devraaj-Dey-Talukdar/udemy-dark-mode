# Chrome Web Store listing draft — Udemy Dark Mode

## Product name
Udemy Dark Mode

## Short description
A customizable dark theme for Udemy, including course pages, My Learning, and the course player.

## Detailed description
Give Udemy a darker, more comfortable interface with a theme you can customize.

**Features**
- Applies dark styling to Udemy's homepage and browse pages, course detail pages, My Learning dashboard, and course player.
- Choose Soft, Deep, or OLED surfaces.
- Choose Purple, Blue, or Teal accents.
- Enable or disable course-player styling independently.
- Toggle the theme from the extension popup or use `Alt+Shift+D`.
- Saves appearance preferences locally in your browser.

The extension runs only on Udemy domains. It does not collect or send your course content, account information, browsing activity, or theme settings to the developer or third parties. It does not use remotely hosted executable code.

Udemy Dark Mode is an unofficial independent project and is not affiliated with Udemy, Inc.

## Privacy practices — suggested answers

**Single-purpose description**  
Apply a customizable dark theme to Udemy website pages and the course player.

**Permission: `storage`**  
Used to store the user's selected theme enabled state, surface mode, accent colour, and course-player toggle in local extension storage.

**Host permissions: `https://www.udemy.com/*` and `https://udemy.com/*`**  
Required to apply the bundled stylesheets and page detection only on Udemy pages. The extension reads the current path locally to decide which page-specific theme rules to apply.

**Remote code**  
No. The extension's JavaScript and CSS are packaged in the extension. It does not load remotely hosted executable code.

**Data collection**  
Based on the current source inspection, select the dashboard option indicating that the extension does not collect user data. Its appearance preferences are stored locally; the extension does not transmit them to the developer or third parties. Re-check this answer if data collection or telemetry is added in a future version.

**Privacy policy URL**  
After the public repository is created, use its public `PRIVACY_POLICY.md` page URL, for example: `https://github.com/OWNER/udemy-dark-mode/blob/main/PRIVACY_POLICY.md`.

## Distribution
Public is appropriate if you intend anyone to find and install it. Unlisted is appropriate for sharing only by direct link during a limited test. Pick one in the dashboard.

## Assets still needed for listing

- At least one real screenshot showing the extension running on Udemy. Capture the actual product UI; don't use a mockup that implies unsupported features.
- A promotional tile/graphic if desired.
- A support email or public contact method to monitor user reports.
- Confirm the final Chrome Web Store display name and developer/publisher identity.
