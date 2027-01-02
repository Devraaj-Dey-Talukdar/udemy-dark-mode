# Course player media regression checklist

Use this checklist when changing the course-player theme, layout, video controls, or page-observation logic. Run it against a real course that you are authorised to access. Do not record course content or account details in bug reports.

## Test environment

Record the extension version, browser version, operating system, display scale, theme preset, and test date. Note whether the issue occurs in a fresh browser profile and whether other extensions are enabled.

## Playback and rendering

- [ ] Open a course lesson and confirm the player container is visible before playback.
- [ ] Start playback and verify both audio and video render.
- [ ] Pause and resume; confirm the video frame remains visible.
- [ ] Seek forward and backward; confirm the frame updates and playback resumes.
- [ ] Switch between lessons using the course curriculum.
- [ ] Navigate away from the player and return using browser Back.
- [ ] Test a lesson after a full page reload.
- [ ] Confirm the extension does not hide the video element, video wrapper, poster, or controls.
- [ ] Confirm the player is not covered by a theme overlay or pseudo-element.
- [ ] Confirm captions, playback speed, volume, and full-screen controls remain usable.

## Audio/video failure diagnosis

When audio plays but the video is blank, record the following separately:

1. Does the video element exist in the DOM?
2. Does it report non-zero `videoWidth` and `videoHeight` after playback starts?
3. Is the element's computed `display`, `visibility`, and `opacity` valid?
4. Does any ancestor have zero dimensions, `overflow: hidden`, or a transform that moves it off-screen?
5. Is another element positioned above the video?
6. Does the issue persist when the extension is disabled?
7. Does the issue persist with the player-specific theme disabled?
8. Does the issue occur in a clean browser profile?

Do not assume a CSS cause until the same lesson has been checked with the extension disabled. A blank frame can also be caused by network, DRM, codec, browser, or platform playback failures.

## Theme and layout checks

- [ ] Video remains visible in Soft, Deep, and OLED modes.
- [ ] Player controls retain readable contrast in each accent theme.
- [ ] Focus indicators remain visible on keyboard navigation.
- [ ] Hover and focus states do not cover the video surface.
- [ ] Player layout remains usable at narrow viewport widths.
- [ ] Full-screen mode uses the available viewport without clipping controls.
- [ ] Theme changes do not reset playback position or pause the lesson unexpectedly.

## Navigation and dynamic page updates

- [ ] Open a lesson from the curriculum.
- [ ] Switch to another lesson without a full page reload.
- [ ] Use browser Back and Forward.
- [ ] Confirm theme styles are applied once and are not duplicated after repeated navigation.
- [ ] Confirm delayed player mounting is handled without repeated observer loops.
- [ ] Confirm a missing player element does not throw an uncaught exception.

## Console and bug-report evidence

Capture only technical diagnostics. Never include account credentials, cookies, personal details, or copyrighted course media.

Record:
- URL route pattern with course and lesson identifiers removed;
- browser and extension versions;
- whether audio plays;
- whether video dimensions are non-zero;
- relevant console errors with sensitive values removed;
- whether the problem reproduces with the extension disabled;
- whether it reproduces with player theming disabled;
- the smallest repeatable sequence of steps.

## Release gate

- [ ] No regression in audio or video rendering.
- [ ] No new uncaught content-script or service-worker errors.
- [ ] Playback controls remain operable.
- [ ] Theme toggling does not interrupt playback.
- [ ] A known issue is documented if a supported page type cannot be tested.
