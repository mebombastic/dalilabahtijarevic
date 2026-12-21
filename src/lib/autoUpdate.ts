declare const __BUILD_ID__: string;

/**
 * Keeps every phone on the newest version of the site.
 * Phones that keep the site open (or Instagram's browser) can hold an old copy for days.
 * When the page comes back into view, and every 10 minutes, we ask for /version.json
 * without cache; if a newer build is live, the page reloads itself once.
 */
export function installAutoUpdate() {
  if (import.meta.env.DEV) return;
  const url = `${import.meta.env.BASE_URL}version.json`;
  let busy = false;
  const check = async () => {
    if (busy) return;
    busy = true;
    try {
      const r = await fetch(`${url}?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return;
      const { id } = await r.json();
      if (id && id !== __BUILD_ID__) {
        // avoid a reload loop if the CDN still serves an old file
        const key = "reloaded-for";
        if (sessionStorage.getItem(key) === id) return;
        sessionStorage.setItem(key, id);
        window.location.reload();
      }
    } catch { /* offline: try later */ } finally { busy = false; }
  };
  check();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
  window.addEventListener("focus", check);
  setInterval(check, 10 * 60 * 1000);
  // an old page asking for a file that no longer exists after a deploy: reload to the new one
  window.addEventListener("vite:preloadError", (e) => { e.preventDefault(); window.location.reload(); });
}
