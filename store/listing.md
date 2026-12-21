# Chrome Web Store listing

## Name
No Shorts

## Summary (132 chars max)
Hide YouTube Shorts and community posts. Open Shorts as normal videos. Optional switches for comments and recommendations.

## Description
YouTube, without the Shorts.

No Shorts removes YouTube Shorts and community posts so you can watch what you came for.

What it hides:
- Shorts shelves on the home page, search, subscriptions, channel pages and under videos
- Single Shorts mixed in with normal videos
- The Shorts button in the sidebar and the Shorts tab on channels
- The "Shorts" filter chip in search
- Community posts in your feeds (still shown on a channel's Posts tab)

Optional:
- Open any Shorts link in the normal video player, with a seek bar and no endless swiping (on by default)
- Hide comments
- Hide recommended videos beside and after a video

Everything is controlled from a small popup with a master on and off switch. Changes apply to open YouTube tabs instantly, no reload needed. Works on www.youtube.com and m.youtube.com, and keeps working as YouTube loads more videos.

Private by design: no data collection, no analytics, no network requests. It only runs on YouTube.

Free and open source (MIT): https://github.com/ykapf/no-shorts

## Category
Productivity (Tools)

## Language
English (UK)

## Single purpose
Hides distracting parts of YouTube (Shorts, community posts and, optionally, comments and recommendations) and opens Shorts links in the normal video player.

## Permission justifications
- storage: Saves the user's on and off choices from the settings popup so they are remembered between sessions.
- Host permission (youtube.com, www.youtube.com, m.youtube.com): The content script needs to run on YouTube pages to hide Shorts, posts, comments and recommendations, and to send Shorts links to the normal player. It runs on no other sites.

## Remote code
No, I am not using remote code. All JavaScript is packaged in the extension.

## Data usage
Collects none of the listed data types. Certify all three disclosures (no selling, no unrelated use, no creditworthiness use).

## Privacy policy URL
https://github.com/ykapf/no-shorts/blob/main/PRIVACY.md

## Homepage / support URL
https://github.com/ykapf/no-shorts
https://github.com/ykapf/no-shorts/issues

## Graphics (in store/)
- Store icon 128x128: extension/icons/icon-128.png
- Screenshots 1280x800: screenshot-1-before-after.png, screenshot-2-settings.png, screenshot-3-clean-search.png
- Small promo tile 440x280: promo-small-440x280.png
- Marquee promo tile 1400x560: promo-marquee-1400x560.png

## Package
dist/no-shorts-chrome-2.0.0.zip (scripts/package-chrome.sh)
