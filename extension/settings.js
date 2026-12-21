// Shared by the content script and the popup. Settings live in extension
// storage (storage.local, which Chrome and Safari both support).
var NoShorts = (() => {
  "use strict";

  const api = globalThis.browser ?? globalThis.chrome;

  const DEFAULTS = Object.freeze({
    enabled: true, // master switch
    shorts: true, // shelves, the Shorts tab, Shorts in search and subscriptions
    redirect: true, // /shorts/ links open in the normal player
    posts: true, // community posts in feeds
    comments: false,
    recommendations: false, // related videos next to and after a video
  });

  async function load() {
    try {
      const stored = await api.storage.local.get(Object.keys(DEFAULTS));
      return { ...DEFAULTS, ...stored };
    } catch {
      return { ...DEFAULTS };
    }
  }

  function save(changes) {
    return api.storage.local.set(changes);
  }

  function onChange(callback) {
    api.storage.onChanged.addListener((changes, area) => {
      if (area === "local") load().then(callback);
    });
  }

  return { DEFAULTS, load, save, onChange };
})();
