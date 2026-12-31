(() => {
  const splash = document.querySelector(".page-splash");
  try {
    if (sessionStorage.getItem("smart-ask-loaded") === "1") {
      splash?.remove();
      window.__SKIP_SPLASH__ = true;
    } else {
      sessionStorage.setItem("smart-ask-loaded", "1");
    }
  } catch (_) {}
})();