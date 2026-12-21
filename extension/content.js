// Runs on every YouTube page. Hiding is done in content.css, switched on by
// data-ns-* attributes on <html>; this script sets those attributes from the
// settings, sends Shorts addresses to the normal player and marks the
// "Shorts" filter chips.
(() => {
  "use strict";

  const root = document.documentElement;
  const CACHE_KEY = "no-shorts-settings";

  let settings = { ...NoShorts.DEFAULTS };

  // Extension storage is async, so start from the last settings seen on this
  // site to avoid a flash of Shorts (or of comments, if those are hidden).
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    if (cached) settings = { ...settings, ...cached };
  } catch {}

  function active(key) {
    return settings.enabled && settings[key];
  }

  function applySettings(next) {
    settings = next;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(next));
    } catch {}
    root.toggleAttribute("data-ns-shorts", active("shorts"));
    root.toggleAttribute("data-ns-redirect", active("redirect"));
    root.toggleAttribute("data-ns-posts", active("posts"));
    root.toggleAttribute("data-ns-comments", active("comments"));
    root.toggleAttribute("data-ns-recs", active("recommendations"));
    guard();
    markChips();
  }

  // Where a Shorts address should go instead, or null if it is not one.
  //   one Short        -> the same clip as a normal video, so nothing to swipe
  //   the Shorts feed  -> the home page
  //   a channel's tab  -> that channel's normal videos
  function escapeFor(pathname) {
    const single = pathname.match(/^\/shorts\/([\w-]{6,})/);
    if (single) return "/watch?v=" + single[1];
    if (/^\/shorts\/?$/.test(pathname)) return "/";
    if (/^\/feed\/shorts\/?$/.test(pathname)) return "/";
    const channel = pathname.match(/^(\/(?:@[^/]+|(?:channel|c|user)\/[^/]+))\/shorts\/?$/);
    return channel ? channel[1] + "/videos" : null;
  }

  // Pages opened on purpose to read posts: a channel's Posts tab, or one post.
  // Posts stay visible there.
  const POSTS_PAGE = /^\/(?:post\/|.+\/(?:posts|community)\/?$)/;

  let leaving = null;

  function guard() {
    root.toggleAttribute("data-ns-postspage", POSTS_PAGE.test(location.pathname));
    const target = active("redirect") ? escapeFor(location.pathname) : null;
    if (!target) {
      leaving = null;
      return;
    }
    // Silence it while the page changes over.
    for (const video of document.querySelectorAll("video")) video.pause();
    if (leaving === location.pathname) return;
    leaving = location.pathname;
    location.replace(target);
  }

  // YouTube swaps pages without reloading. Its own events are the quick way to
  // notice; the timer is the backstop if YouTube ever renames them.
  for (const name of ["state-navigatestart", "state-navigateend", "yt-navigate-start", "yt-navigate-finish", "video-data-change", "popstate"]) {
    window.addEventListener(name, guard, true);
  }
  setInterval(guard, 250);

  // Coming back with the swipe gesture can restore a frozen page.
  window.addEventListener("pageshow", () => {
    leaving = null;
    guard();
  });

  // Any Shorts link still tappable (comments, descriptions) opens as a normal video.
  window.addEventListener("click", (event) => {
    if (!active("redirect")) return;
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (!/(^|\.)youtube\.com$/.test(url.hostname)) return;
    const target = escapeFor(url.pathname);
    if (!target) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    location.assign(target);
  }, true);

  // Filter chips that just say "Shorts" only differ by their text, so CSS
  // cannot find them. Mark them here; content.css hides marked ones.
  const CHIPS = "ytm-chip-cloud-chip-renderer, chip-view-model, yt-chip-cloud-chip-renderer, chip-shape";
  let queued = false;
  function markChips() {
    queued = false;
    for (const chip of document.querySelectorAll(CHIPS)) {
      // YouTube reuses these elements, so clear the mark when the text changes.
      chip.toggleAttribute("data-no-shorts", chip.textContent.trim() === "Shorts");
    }
  }
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    setTimeout(markChips, 200);
  }).observe(document, { childList: true, subtree: true });

  // Last, so everything above is defined before the first run.
  applySettings(settings);
  NoShorts.load().then(applySettings);
  NoShorts.onChange(applySettings);
})();
