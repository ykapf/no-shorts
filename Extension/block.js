// Stops the Shorts player from ever opening. Hiding Shorts is done in block.css.
(() => {
  "use strict";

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
  const POSTS_PAGE = /^\/(?:post\/|.+\/(?:posts|community)\/?$)/;

  let leaving = null;

  function guard() {
    document.documentElement?.toggleAttribute("data-ns-posts", POSTS_PAGE.test(location.pathname));
    const target = escapeFor(location.pathname);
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

  guard();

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

  // Filter buttons that just say "Shorts".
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
})();
