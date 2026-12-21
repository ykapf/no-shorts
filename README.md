# No Shorts

A browser extension for Chrome and Safari (macOS and iOS) that hides YouTube Shorts and community posts on youtube.com and m.youtube.com, and keeps hiding them as YouTube loads more content.

## Settings

Click the toolbar button (in iOS Safari: the extensions button in the address bar, then No Shorts):

| Switch | Default | What it does |
| --- | --- | --- |
| On / off | on | Master switch for everything below |
| Hide Shorts | on | Shorts shelves, the Shorts tab, Shorts in search, subscriptions and channel pages, the "Shorts" filter chip |
| Open Shorts as normal videos | on | `/shorts/ID` opens as `/watch?v=ID`, the Shorts feed goes home, a channel's Shorts tab goes to its Videos |
| Hide posts | on | Community posts in feeds (still shown on a channel's Posts tab and on a post you open) |
| Hide comments | off | Comments under a video |
| Hide recommendations | off | Related videos beside and under a video, and the end screen grid |

Settings are saved in extension storage and apply to open YouTube tabs straight away.

## Layout

```
extension/          the extension itself, shared by Chrome and Safari
  manifest.json     Manifest V3
  settings.js       defaults and storage helpers
  content.js        sets data-ns-* switches on <html>, Shorts redirect, chip marking
  content.css       the hiding rules, each group gated by a data-ns-* switch
  popup.html/js/css settings popup (also the options page)
safari/No Shorts/   Xcode project from xcrun safari-web-extension-converter
scripts/            packaging
```

The Xcode project references the files in `extension/` directly, so there is one copy of the code.

## Chrome

Load unpacked: open `chrome://extensions`, turn on Developer mode, click Load unpacked and pick the `extension` folder.

Chrome Web Store: run

```sh
scripts/package-chrome.sh
```

and upload `dist/no-shorts-chrome-<version>.zip` in the developer dashboard. Bump `version` in `extension/manifest.json` for each upload.

## Safari

Open `safari/No Shorts/No Shorts.xcodeproj`. Bundle IDs are `com.ykapf.noshorts` (app) and `com.ykapf.noshorts.extension` (extension), team D4A22LRR63.

- **macOS:** run the "No Shorts (macOS)" scheme, then in Safari open Settings, Extensions, tick No Shorts and allow it on youtube.com.
- **iOS:** run the "No Shorts (iOS)" scheme on a phone, then Settings, Apps, Safari, Extensions, No Shorts: turn on Allow Extension and set m.youtube.com and youtube.com to Allow.

If the manifest gains new files, add them to the Xcode project's extension resources (or rerun the converter with `--rebuild-project`).

## Keeping up with YouTube

YouTube renames its elements now and then. When something slips through, inspect it and add a selector to the right group in `content.css`. One selector per rule, so a selector a browser does not understand only drops its own rule.
