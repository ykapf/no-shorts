# No Shorts

**A free browser extension that removes YouTube Shorts and community posts from YouTube.** It works in Chrome (and other Chromium browsers like Edge, Brave, Opera and Vivaldi) and in Safari on Mac, iPhone and iPad.

**[Get it on the Chrome Web Store](https://chromewebstore.google.com/detail/ngmngkemookoolemggmknjdkpaahbpfi)** (Chrome, Edge, Brave, Opera, Vivaldi, Arc)

It also has optional switches to hide comments and recommended videos. Every switch can be changed at any time from a small settings popup, and changes apply instantly to any YouTube tab you have open.

---

## Contents

1. [What it does](#what-it-does)
2. [Which browsers it works in](#which-browsers-it-works-in)
3. [Download](#step-1-download)
4. [Install in Chrome](#install-in-chrome)
5. [Install in Edge, Brave, Opera or Vivaldi](#install-in-edge-brave-opera-or-vivaldi)
6. [Install in Safari on a Mac](#install-in-safari-on-a-mac)
7. [Install in Safari on iPhone or iPad](#install-in-safari-on-iphone-or-ipad)
8. [Using it: the settings popup](#using-it-the-settings-popup)
9. [What each switch hides](#what-each-switch-hides)
10. [Updating to a newer version](#updating-to-a-newer-version)
11. [Uninstalling](#uninstalling)
12. [Troubleshooting](#troubleshooting)
13. [FAQ](#faq)
14. [Privacy](#privacy)
15. [How it works (for developers)](#how-it-works-for-developers)
16. [Contributing and fixing things YouTube breaks](#contributing-and-fixing-things-youtube-breaks)
17. [Releases and publishing](#releases-and-publishing)
18. [Licence](#licence)

---

## What it does

With the default settings, No Shorts:

- Removes **Shorts shelves** ("rows" of Shorts) from the home page, search results, subscriptions, channel pages and under videos.
- Removes **single Shorts** that are mixed in with normal videos.
- Removes the **Shorts button** from the sidebar (desktop) and the bottom bar (phone).
- Removes the **Shorts tab** on channel pages and the **"Shorts" filter chip** in search.
- Opens any **Shorts link as a normal video**, so you get the regular player with a seek bar and no endless swiping. Visiting the Shorts feed sends you to the home page, and a channel's Shorts tab sends you to its Videos tab.
- Removes **community posts** (text posts, images, polls) from your feeds. They are still shown if you deliberately open a channel's Posts tab or a single post.

Optionally, it can also:

- Hide **comments** under videos.
- Hide **recommendations**: the related videos beside or under a video and the grid of videos at the end.

It works on both **www.youtube.com** (the desktop site) and **m.youtube.com** (the phone site), and it keeps working as YouTube loads more videos while you scroll or move between pages.

---

## Which browsers it works in

| Browser | Works? | How to install |
| --- | --- | --- |
| Google Chrome (Windows, Mac, Linux, ChromeOS) | Yes | [Chrome Web Store](https://chromewebstore.google.com/detail/ngmngkemookoolemggmknjdkpaahbpfi), one click |
| Microsoft Edge | Yes | [Load unpacked](#install-in-edge-brave-opera-or-vivaldi) |
| Brave | Yes | [Load unpacked](#install-in-edge-brave-opera-or-vivaldi) |
| Opera, Vivaldi, Arc and other Chromium browsers | Yes | [Load unpacked](#install-in-edge-brave-opera-or-vivaldi) |
| Safari on Mac | Yes | [Build with Xcode](#install-in-safari-on-a-mac), needs a Mac with Xcode |
| Safari on iPhone and iPad | Yes | [Build with Xcode](#install-in-safari-on-iphone-or-ipad), needs a Mac with Xcode |
| Chrome on Android or iPhone | No | Mobile Chrome does not support extensions at all |
| Firefox | Not supported | Not tested; it may need small changes |
| The YouTube app (iPhone, Android, TV) | No | Extensions can only change websites, not apps |

**Minimum versions:** Chrome 105 or newer. Safari 15.4 or newer (macOS 12.3+, iOS 15.4+). Any up-to-date browser is fine.

> **Tip for iPhone users:** No Shorts only works on YouTube in **Safari**. If you normally watch in the YouTube app, use youtube.com in Safari instead (you can add it to your Home Screen from the Share menu so it feels like an app).

---

## Step 1: Download

There are separate downloads for Chrome and for Safari. Get them from the [Releases page](https://github.com/ykapf/no-shorts/releases):

| You want | Download | What is inside |
| --- | --- | --- |
| **Chrome**, Edge, Brave, Opera, Vivaldi, Arc | The newest release named **Chrome**, file `no-shorts-chrome-<version>.zip` | The ready-to-load extension |
| **Safari** on Mac, iPhone or iPad | The newest release named **Safari**, file `no-shorts-safari-<version>.zip` | The Xcode project plus the extension code, ready to build |

Then:

1. Click the `.zip` file under **Assets** in the right release to download it.
2. Find it (usually in your Downloads folder) and **double-click it to unzip it**. You get a folder with the same name, for example `no-shorts-chrome-2.0.0`.
3. **Move that folder somewhere permanent**, such as your Documents folder.

> **Important for Chrome:** do not delete or move this folder after installing. Chrome loads the extension from this folder every time it starts. If the folder disappears, the extension stops working.

> **Why is there no ready-made Safari app to download?** Apple only lets a Mac open apps from other people if they are signed with a paid Developer ID and checked by Apple, and on iPhone and iPad apps can only come from the App Store or your own Xcode. So for now Safari users build the app themselves from the Safari download. It takes about 10 minutes the first time and the steps are below.

**Alternatively, the whole code:** on the [main page](https://github.com/ykapf/no-shorts), click the green **Code** button, then **Download ZIP** (you get a folder called `no-shorts-main`), or use git:

```sh
git clone https://github.com/ykapf/no-shorts.git
```

The full code has this layout:

```
no-shorts/
  extension/     <- the extension itself (this is what you load into Chrome)
  safari/        <- the Xcode project for Safari on Mac, iPhone and iPad
  scripts/       <- packaging helpers
  README.md      <- this file
  LICENSE        <- MIT licence
```

---

## Install in Chrome

### Easiest: from the Chrome Web Store

1. Open **[No Shorts on the Chrome Web Store](https://chromewebstore.google.com/detail/ngmngkemookoolemggmknjdkpaahbpfi)**.
2. Click **Add to Chrome**, then **Add extension**.
3. Pin it: click the **puzzle piece** next to the address bar and click the **pin** next to No Shorts.
4. Reload any open YouTube tabs. Done. Chrome keeps it up to date for you.

This also works in **Edge, Brave, Opera, Vivaldi and Arc**. In Edge, click **Allow extensions from other stores** when the banner asks; in Opera, install **Install Chrome Extensions** first if prompted.

### Manual: load it yourself

Use this to run the latest code from GitHub before it reaches the store, or to change the code. It takes about two minutes.

1. Open Chrome.
2. In the address bar, type `chrome://extensions` and press **Enter**.
   (Or click the three-dot menu at the top right, then **Extensions**, then **Manage Extensions**.)
3. In the **top right** corner of the page, turn on **Developer mode**.
4. Three new buttons appear at the top left. Click **Load unpacked**.
5. A folder picker opens. Select the folder you unzipped:
   - from the **Chrome release**: select the `no-shorts-chrome-<version>` folder itself (it has `manifest.json` directly inside);
   - from the **full code**: go into `no-shorts-main` and select the **`extension`** folder inside it.

   Then click **Select** (Windows: **Select Folder**).
6. **No Shorts** now appears in your list of extensions with its icon (a phone with a red line through it). Make sure its switch is on (blue).
7. **Pin it to your toolbar** so the settings are one click away:
   1. Click the **puzzle piece** icon to the right of the address bar.
   2. Find **No Shorts** and click the **pin** next to it.
8. Open [youtube.com](https://www.youtube.com) (or reload any YouTube tab that was already open). Shorts are gone.

> **"Disable developer mode extensions" warning:** Chrome sometimes shows a pop-up on startup about extensions loaded in developer mode. This is normal for any extension that is not from the Chrome Web Store. Click the **X** or **Cancel** to dismiss it, not **Disable**.

> **Wrong folder?** If Chrome says **"Manifest file is missing or unreadable"**, you picked the wrong folder. Pick the folder that directly contains `manifest.json`: the unzipped Chrome release folder, or the `extension` folder in the full code.

---

## Install in Edge, Brave, Opera or Vivaldi

These browsers are built on Chromium, so the steps are almost the same as Chrome. Only the address of the extensions page and the position of the Developer mode switch change:

| Browser | Extensions page | Developer mode switch |
| --- | --- | --- |
| Microsoft Edge | `edge://extensions` | Left sidebar, near the bottom |
| Brave | `brave://extensions` | Top right |
| Opera | `opera://extensions` | Top right |
| Vivaldi | `vivaldi://extensions` | Top right |
| Arc | `arc://extensions` | Top right |

Then:

1. Open the extensions page from the table.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped Chrome release folder (or the **`extension`** folder in the full code).
4. Reload YouTube.

---

## Install in Safari on a Mac

Safari extensions have to be wrapped in a small Mac app. Apple only lets you run apps that are signed, so you build it yourself with Xcode, Apple's free developer tool. You do **not** need to pay for an Apple Developer account. A free Apple ID is enough.

### What you need

- A Mac running macOS 12.3 or newer.
- **Xcode**, free from the [Mac App Store](https://apps.apple.com/app/xcode/id497799835). It is large (several GB), so start the download first.
- An **Apple ID** (the same one you use for the App Store or iCloud works).

### 1. Open the project

1. Install Xcode and open it once so it can finish installing its components. Accept the licence if asked.
2. [Download the Safari release](#step-1-download) and unzip it.
3. In Finder, open the `no-shorts-safari-<version>` folder, then `safari`, then `No Shorts`, and **double-click `No Shorts.xcodeproj`**. Xcode opens the project. (From the full code, the path is `no-shorts-main/safari/No Shorts/`.)

   Keep the `extension` folder next to the `safari` folder: the Xcode project reads the extension's files from there.

### 2. Sign it with your own Apple ID

The project is set up for the author's developer account. You need to point it at yours. This is a one-time step.

1. In Xcode, open **Xcode > Settings > Accounts** (on older Xcode: **Preferences > Accounts**). Click **+**, choose **Apple ID**, and sign in. Close the window.
2. In the left sidebar of the project, click the blue **No Shorts** project icon at the very top.
3. In the middle pane, under **TARGETS**, you will see four targets:
   - `No Shorts (iOS)`
   - `No Shorts Extension (iOS)`
   - `No Shorts (macOS)`
   - `No Shorts Extension (macOS)`
4. For **each of the two macOS targets** (and the iOS ones too if you also want iPhone):
   1. Click the target.
   2. Open the **Signing & Capabilities** tab.
   3. Make sure **Automatically manage signing** is ticked.
   4. In **Team**, choose your name (it shows as "Your Name (Personal Team)" for a free account).
   5. Change **Bundle Identifier** to something unique to you. Replace `com.ykapf` with your own reverse-domain or name, for example:
      - app targets: `com.yourname.noshorts`
      - extension targets: `com.yourname.noshorts.extension`

      The extension's ID **must** start with the app's ID followed by a dot.
5. Open `Shared (App)/ViewController.swift` in the left sidebar and change this line to match your extension's bundle identifier:

   ```swift
   let extensionBundleIdentifier = "com.yourname.noshorts.extension"
   ```

### 3. Build and run

1. At the top of the Xcode window, click the **scheme** menu (next to the play and stop buttons) and choose **No Shorts (macOS)**. Next to it, the destination should say **My Mac**.
2. Press the **Play** button (or **Cmd + R**).
3. A small **No Shorts** window opens. That means it worked. You can click **Quit and Open Safari Settings**, or just close it.

> **Tip:** to keep the app permanently, use **Product > Archive**, or, after building, right-click **No Shorts.app** under **Products** in the sidebar, choose **Show in Finder**, and drag it into your **Applications** folder. Safari keeps the extension as long as the app exists.

### 4. Turn it on in Safari

1. Open **Safari**.
2. Open **Safari > Settings** (or press **Cmd + ,**).
3. Click the **Extensions** tab.
4. Tick the box next to **No Shorts**.
5. Safari asks for permission on websites. Choose **Always Allow on Every Website**, or open YouTube, click the **No Shorts** button in the toolbar and choose **Always Allow on This Website**. It only ever runs on youtube.com.
6. Reload YouTube.

**No Shorts not in the Extensions list?** See [Troubleshooting: Safari on Mac](#safari-on-mac).

---

## Install in Safari on iPhone or iPad

Just like on Mac, you build the app with Xcode on a Mac and install it onto your phone with a cable (or over Wi-Fi once paired).

### What you need

- A **Mac with Xcode** (see [the Mac section](#what-you-need)).
- An **iPhone or iPad** on iOS/iPadOS 15.4 or newer, and its USB cable.
- An **Apple ID**.

> **Free Apple ID limit:** apps installed with a free Apple ID **stop opening after 7 days**. When that happens, plug the phone in and press Play in Xcode again to refresh it. Your settings are kept. A paid Apple Developer account ($99 a year) raises this to a year.

### 1. Prepare the project

Follow [Open the project](#1-open-the-project) and [Sign it with your own Apple ID](#2-sign-it-with-your-own-apple-id) above, making sure you set the Team and Bundle Identifier on the two **iOS** targets.

### 2. Turn on Developer Mode on the phone

Only needed once per device (iOS 16 and newer).

1. Plug the phone into the Mac and tap **Trust** on the phone if asked.
2. In Xcode, pick the scheme **No Shorts (iOS)** and pick your phone as the destination.
3. Press **Play**. The first time, Xcode may say the device needs Developer Mode.
4. On the phone, open **Settings > Privacy & Security > Developer Mode**, turn it on, and restart the phone when asked. After the restart, confirm **Turn On**.

### 3. Install

1. Press **Play** in Xcode again. The No Shorts app installs and opens on your phone.
2. If the phone says **"Untrusted Developer"**: open **Settings > General > VPN & Device Management**, tap your Apple ID under **Developer App**, and tap **Trust**. Then open the app again.

### 4. Turn it on in Safari

1. Open the **Settings** app on the phone.
2. Go to **Apps > Safari > Extensions** (on iOS 17 and older: **Safari > Extensions**).
3. Tap **No Shorts**.
4. Turn on **Allow Extension**.
5. Under **Permissions**, set both **m.youtube.com** and **youtube.com** to **Allow**.
   (If they are not listed yet, visit YouTube in Safari once, then come back. Or, in Safari, tap the extensions button in the address bar, tap **No Shorts**, and choose **Always Allow on This Website**.)
6. Optional: turn on **Allow in Private Browsing** if you use private tabs.
7. Open **m.youtube.com** in Safari. Shorts are gone, including the Shorts button in the bottom bar.

---

## Using it: the settings popup

**Chrome and other Chromium browsers:** click the **No Shorts** icon in the toolbar. If you cannot see it, click the puzzle piece and pin it.

**Safari on Mac:** click the **No Shorts** button in the Safari toolbar (left of the address bar). If you do not see it, right-click the toolbar, choose **Customize Toolbar**, and drag it in.

**Safari on iPhone and iPad:** on a YouTube page, tap the **extensions button** in the address bar (it looks like a puzzle piece, or tap the page menu if your address bar is at the top), then tap **No Shorts**. You can also find the same settings in **Settings > Apps > Safari > Extensions > No Shorts > Settings**.

The popup looks like this:

```
 No Shorts                               [ ON  ]   <- master switch
 -------------------------------------------------
 Hide Shorts                             [ ON  ]
 Open Shorts as normal videos            [ ON  ]
 Hide posts                              [ ON  ]
 Hide comments                           [ OFF ]
 Hide recommendations                    [ OFF ]
 -------------------------------------------------
 Changes apply to open YouTube tabs straight away.
```

- Flip any switch and every open YouTube tab updates immediately. No reload needed.
- The **master switch** at the top turns the whole extension off and on without losing your other choices.
- Your settings are saved and kept when you close the browser. They are stored separately in each browser: Chrome and Safari each have their own.

---

## What each switch hides

| Switch | Default | What it hides or changes | Where |
| --- | --- | --- | --- |
| **Master switch** | On | Turns all of the below on or off at once | Everywhere |
| **Hide Shorts** | On | Shorts shelves and rows; single Shorts among normal videos; the Shorts button in the sidebar and phone bottom bar; the Shorts tab on channels; the "Shorts" filter chip in search | Home, search, subscriptions, channels, under videos |
| **Open Shorts as normal videos** | On | A Short opens in the normal video player instead of the swipe player. The Shorts feed redirects to the home page. A channel's Shorts tab redirects to its Videos tab. Shorts links in comments and descriptions also open as normal videos | Any `/shorts/` address |
| **Hide posts** | On | Community posts (text, image, poll and video posts from channels) in your feeds. Posts stay visible on a channel's **Posts** tab and when you open a single post on purpose | Home, subscriptions, search, under videos |
| **Hide comments** | Off | The comments section under a video, and the comments preview on the phone site | Watch page |
| **Hide recommendations** | Off | Related videos beside the player (desktop) or under it (phone), the grid of suggested videos at the end of a video, and end-screen cards | Watch page |

**Tip:** turning off **Hide Shorts** but leaving **Open Shorts as normal videos** on is a good middle ground. You can still see Shorts from channels you like, but you watch them one at a time in the normal player instead of getting pulled into the endless feed.

---

## Updating to a newer version

**Chrome and Chromium browsers:**

1. Download the newest **Chrome** release ([Step 1](#step-1-download)) and unzip it.
2. Copy its contents over your old extension folder, replacing the files. (With git, run `git pull` instead.)
3. Open `chrome://extensions` and click the **reload** (circular arrow) icon on the No Shorts card.
4. Reload any open YouTube tabs.

If you would rather keep the new version in a new folder, remove the old No Shorts from `chrome://extensions` first, then **Load unpacked** again with the new folder. Your settings reset to the defaults in that case.

**Safari (Mac, iPhone, iPad):** download the newest **Safari** release, open the project, set your Team and Bundle Identifier again (use the same identifiers as before so it updates in place), and press **Play** in Xcode. The new version replaces the old one and keeps your settings.

**Getting told about new versions:** on the [GitHub page](https://github.com/ykapf/no-shorts), click **Watch > Custom > Releases**.

---

## Uninstalling

**Chrome and Chromium browsers:** open the extensions page (for example `chrome://extensions`), find No Shorts and click **Remove**. You can then delete the folder.

**Safari on Mac:** quit Safari, then drag **No Shorts.app** to the Bin (from Applications, or wherever you put it). The extension is removed with it.

**iPhone and iPad:** press and hold the **No Shorts** app icon on the Home Screen, then tap **Remove App > Delete App**.

---

## Troubleshooting

### Shorts still show up

1. **Reload the page.** Tabs that were already open before installing need one reload.
2. **Check the extension is on:** open the popup and make sure the master switch and **Hide Shorts** are on.
3. **Safari: check website access.** On Mac, Safari > Settings > Extensions > No Shorts must be ticked and allowed on youtube.com. On iPhone, Settings > Apps > Safari > Extensions > No Shorts must have **Allow Extension** on and youtube.com and m.youtube.com set to **Allow**, not **Ask**.
4. **YouTube changed something.** YouTube regularly renames parts of its pages, which can let a new kind of Shorts shelf slip through. Update to the latest version of No Shorts. If it is still there, please [open an issue](https://github.com/ykapf/no-shorts/issues) with a screenshot and the address of the page.

### Chrome: "Manifest file is missing or unreadable"

You selected the wrong folder. Select the folder that directly contains `manifest.json`: the unzipped Chrome release folder, or the `extension` folder in the full code.

### Chrome: the extension disappeared or says the files are missing

The folder you loaded was moved, renamed or deleted. Put it back, or remove the extension and **Load unpacked** again from the new location.

### Chrome: pop-up saying "Disable developer mode extensions"

This is Chrome's standard warning for extensions not installed from the Chrome Web Store. Dismiss it. Do not click **Disable**.

### Safari on Mac

- **No Shorts is not in Safari's Extensions list:** open the No Shorts app once (from Xcode or Applications), then quit and reopen Safari.
- **It shows but is greyed out or will not stay ticked:** the app was not signed. Go back to [Sign it with your own Apple ID](#2-sign-it-with-your-own-apple-id) and make sure a Team is set on both macOS targets, then build again. As a temporary workaround, you can allow unsigned extensions: Safari > Settings > Advanced > tick **Show features for web developers**, then Safari > Settings > **Developer** > tick **Allow unsigned extensions**. Safari turns this off again every time it quits.
- **Xcode error "Failed to register bundle identifier" or "No profiles for ... were found":** the bundle identifier is already taken by someone else. Change it to something unique to you, as described in [step 2](#2-sign-it-with-your-own-apple-id).

### iPhone and iPad

- **App will not open after a week:** apps signed with a free Apple ID expire after 7 days. Connect the phone and press Play in Xcode again.
- **"Untrusted Developer":** Settings > General > VPN & Device Management > your Apple ID > Trust.
- **Xcode says Developer Mode is off:** Settings > Privacy & Security > Developer Mode, turn it on, restart.
- **No Shorts not listed in Safari's extensions:** open the No Shorts app once, then look again in Settings > Apps > Safari > Extensions.
- **It works in Safari but not in the YouTube app:** that is expected. Extensions only work on websites in Safari.

### Something else hidden that should not be

Turn off the switches one by one in the popup to find which one causes it, then [open an issue](https://github.com/ykapf/no-shorts/issues) with a screenshot and the page address.

---

## FAQ

**Is it free?**
Yes, completely.

**Does it block ads?**
No. It only hides Shorts, posts and, if you choose, comments and recommendations.

**Will YouTube know I am using it?**
No. It only hides parts of the page in your browser. It does not change your account, send anything anywhere, or interact with YouTube's servers.

**Does it work when I am signed in to YouTube?**
Yes, signed in or signed out.

**Does it work in the YouTube app on my phone?**
No. Apps cannot run browser extensions. Use m.youtube.com in Safari on iPhone or iPad instead.

**Does it work on Android?**
Not at the moment. Chrome for Android does not support extensions.

**Can I still watch a Short if someone sends me a link?**
Yes. With **Open Shorts as normal videos** on, it plays in the normal player. With it off, it opens in the usual Shorts player.

**Is it on the Chrome Web Store or App Store?**
It is on the [Chrome Web Store](https://chromewebstore.google.com/detail/ngmngkemookoolemggmknjdkpaahbpfi). It is not on the App Store yet, so Safari users build it with Xcode as described above.

**Can I share it or change it?**
Yes. It is MIT licensed: use it, change it and share it, as long as the licence notice stays with the code.

---

## Privacy

No Shorts:

- runs **only** on `youtube.com`, `www.youtube.com` and `m.youtube.com`;
- asks for **one** permission, `storage`, to remember your switches;
- collects **no data**, has **no analytics**, and makes **no network requests** of its own.

It keeps a copy of your switches in YouTube's local storage (under the key `no-shorts-settings`) so the page is cleaned up before it is drawn, without a flash of Shorts. That copy never leaves your browser.

All of the code is in the `extension` folder and is short enough to read in a few minutes.

---

## How it works (for developers)

```
extension/
  manifest.json        Manifest V3. One content script on YouTube, a popup, the storage permission.
  settings.js          Default settings and helpers for reading and saving them (storage.local).
  content.js           Runs on every YouTube page at document_start.
  content.css          All the hiding rules.
  popup.html/.css/.js  The settings popup, also used as the options page.
  icons/               Toolbar and store icons.
safari/No Shorts/      Xcode project generated by xcrun safari-web-extension-converter.
scripts/package-chrome.sh  Builds the Chrome Web Store zip.
```

- **Hiding is plain CSS.** `content.css` is injected before the page draws, so elements are hidden however late YouTube adds them, with no flicker and no need to watch the page. Each group of rules is switched on by an attribute on `<html>`, for example `html[data-ns-shorts] ytm-reel-shelf-renderer { display: none !important; }`.
- **`content.js` sets those attributes** (`data-ns-shorts`, `data-ns-redirect`, `data-ns-posts`, `data-ns-comments`, `data-ns-recs`) from the saved settings, and updates them live when settings change.
- **Redirects:** YouTube changes pages without reloading, so `content.js` listens for YouTube's navigation events (with a 250 ms timer as a backup) and swaps any `/shorts/` address for the normal one with `location.replace`. It also catches clicks on Shorts links.
- **The "Shorts" filter chip** looks the same as the other chips apart from its text, so `content.js` marks it with a `data-no-shorts` attribute that the CSS hides.
- **Posts pages:** on a channel's Posts tab and on a single post, `data-ns-postspage` is set and posts stay visible.
- **One code base for both browsers.** The Xcode project references the files in `extension/` directly rather than copying them, so editing `extension/` updates Chrome and Safari together.

### Developing

- **Chrome:** load `extension/` unpacked, then after editing click the reload icon on `chrome://extensions` and reload YouTube.
- **Safari:** press Play in Xcode after editing. For quick checks, the iOS Simulator's Safari works too (enable the extension in the Simulator's Settings app the same way as on a phone).
- **Adding a file** to `extension/` that the manifest uses: also add it to the extension targets in Xcode (drag it into the project, untick "Copy items if needed", tick both extension targets).

---

## Contributing and fixing things YouTube breaks

YouTube renames its page elements every so often. When something slips through:

1. Open the page in a desktop browser (use the phone site at m.youtube.com, or the device toolbar in Chrome DevTools, to test the phone layout).
2. Right-click the thing that should be hidden and choose **Inspect**.
3. Find the outermost element for that item (YouTube's elements have names like `ytd-rich-shelf-renderer` on desktop and `ytm-reel-shelf-renderer` on the phone site).
4. Add a rule to the right section of `extension/content.css`, gated by the right switch, for example:

   ```css
   html[data-ns-shorts] new-shorts-shelf-element { display: none !important; }
   ```

5. Keep **one selector per rule**. If a browser does not understand a selector, it drops the whole rule, so one bad selector in a list would undo all the others.
6. Test with the switch on and off, then open a pull request.

Bug reports are welcome as [issues](https://github.com/ykapf/no-shorts/issues). Please include the page address, a screenshot, your browser, and whether it is the desktop or phone site.

---

## Releases and publishing

For maintainers.

Chrome and Safari are released separately, each with its own tag, so one can be updated without the other:

| Release | Tag | Asset | Built by |
| --- | --- | --- | --- |
| Chrome | `chrome-v<version>` | `no-shorts-chrome-<version>.zip` (extension files at the top level, also the Chrome Web Store upload) | `scripts/package-chrome.sh` |
| Safari | `safari-v<version>` | `no-shorts-safari-<version>.zip` (`extension/`, `safari/`, README, LICENSE) | `scripts/package-safari.sh` |

To cut a release:

1. Bump `version` in `extension/manifest.json`. For Safari, also set **MARKETING_VERSION** to match and bump **CURRENT_PROJECT_VERSION** in the Xcode project. Commit.
2. Build the zip:

   ```sh
   scripts/package-chrome.sh    # or scripts/package-safari.sh
   ```

3. Publish it:

   ```sh
   gh release create chrome-v2.0.1 dist/no-shorts-chrome-2.0.1.zip --title "Chrome v2.0.1" --notes "What changed"
   gh release create safari-v2.0.1 dist/no-shorts-safari-2.0.1.zip --title "Safari (Mac, iPhone, iPad) v2.0.1" --notes "What changed"
   ```

**Chrome Web Store:** upload the same `no-shorts-chrome-<version>.zip` in the [developer dashboard](https://chrome.google.com/webstore/devconsole).

**App Store (Mac, iPhone, iPad):** needs a paid Apple Developer account. In Xcode use **Product > Archive** for each platform and upload through the Organizer to App Store Connect.

---

## Licence

[MIT](LICENSE). Free to use, change and share.
