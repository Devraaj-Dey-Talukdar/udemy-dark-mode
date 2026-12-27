# Manual release QA checklist

Use this checklist when testing a release candidate. Record the browser version, operating system, extension version and test date with each run.

## Installation and first run

- [ ] Load the unpacked extension from the repository root in Chrome 105 or newer.
- [ ] Confirm the extension loads without manifest or service-worker errors.
- [ ] Open a Udemy tab that was already open before installation and verify the popup offers a reload when the content script is not present.
- [ ] Reload the tab and confirm the selected theme is applied.
- [ ] Confirm no unrelated website is modified.

## Supported page types

Test the theme on each supported page type:

- [ ] Homepage / browse pages.
- [ ] Course detail page.
- [ ] My Learning page.
- [ ] Course player at a `/course/{slug}/learn` route.
- [ ] Cart / checkout routes, where available.

For each page, check the header, main content, cards, dialogs, forms, menus, text contrast and hover/focus states. Record any Udemy layout changes that expose unthemed elements.

## Settings and persistence

- [ ] Enable and disable the global theme from the popup.
- [ ] Confirm the toolbar badge reflects the global enabled/disabled state.
- [ ] Switch between Soft, Deep and OLED surface modes.
- [ ] Switch between Purple, Blue and Teal accents.
- [ ] Disable the course-player theme while leaving other pages themed.
- [ ] Close and reopen the popup; verify settings persist.
- [ ] Reload the tab and verify the selected settings remain applied.
- [ ] Use Reset and confirm all settings return to documented defaults.

## Navigation behavior

- [ ] Navigate between Udemy page types using in-site links.
- [ ] Use browser Back and Forward.
- [ ] Open a course player and return to a course detail page.
- [ ] Confirm the page classification and theme update without requiring a full reload, where Udemy's route transitions permit it.
- [ ] Confirm the theme does not flicker to an unintended light state during navigation.

## Keyboard and assistive technology

- [ ] Toggle the theme using `Alt+Shift+D`.
- [ ] Navigate popup controls using the keyboard only.
- [ ] Confirm visible focus indicators on switches and radio controls.
- [ ] Confirm switch state is exposed through `aria-checked`.
- [ ] Confirm popup status changes are announced as a polite status message.
- [ ] Check text and control contrast in each accent theme.

## Failure and recovery checks

- [ ] Test with a non-Udemy active tab; the popup should explain that the theme is only active on Udemy.
- [ ] Test with the global theme disabled.
- [ ] Test with the player-specific setting disabled.
- [ ] Confirm storage failures do not break the popup or prevent the default theme from loading.
- [ ] Inspect the extension service worker and content-script consoles for uncaught errors.

## Release hygiene

- [ ] Confirm every path referenced by `manifest.json` exists.
- [ ] Confirm the manifest version matches the release notes.
- [ ] Confirm permissions and host permissions have not expanded without justification.
- [ ] Confirm no secrets, cookies, account data or course content are included in the package.
- [ ] Test the exact ZIP intended for store submission, not only the unpacked working tree.
- [ ] Record known issues and tested-but-unavailable page types in the release notes.

## Test record

- Extension version:
- Browser and version:
- Operating system:
- Date:
- Tester:
- Passed checks:
- Failed checks:
- Known issues:
- Release decision: Pass / Pass with known issues / Block
