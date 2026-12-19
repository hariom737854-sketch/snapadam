(function () {
  const BTN = "buyer-sidebar-toggle";
  const BACKDROP = "buyer-sidebar-backdrop";

  function isMobile() {
    return window.matchMedia("(max-width: 767px)").matches;
  }

  function loggedInApp() {
    const app = document.querySelector(".buyer-app");
    if (!app || !app.querySelector(".buyer-sidebar")) return null;
    return app;
  }

  function open(el) {
    el.classList.add("sidebar-visible");
    document.body.classList.add("buyer-sidebar-active", "buyer-sidebar-open");
    if (isMobile() && !document.getElementById(BACKDROP)) {
      const bd = document.createElement("div");
      bd.id = BACKDROP;
      bd.className = "buyer-sidebar-backdrop";
      bd.onclick = () => close(el);
      document.body.appendChild(bd);
    }
  }

  function close(el) {
    el.classList.remove("sidebar-visible");
    document.body.classList.remove("buyer-sidebar-open");
    document.getElementById(BACKDROP)?.remove();
  }

  function toggle(el) {
    if (el.classList.contains("sidebar-visible")) close(el);
    else open(el);
  }

  function setup(el) {
    if (el.dataset.navReady) return;
    el.dataset.navReady = "1";
    document.body.classList.add("buyer-sidebar-active");

    let btn = document.getElementById(BTN);
    if (!btn) {
      btn = document.createElement("button");
      btn.id = BTN;
      btn.type = "button";
      btn.setAttribute("aria-label", "Menu");
      btn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
      btn.onclick = (e) => {
        e.stopPropagation();
        toggle(el);
      };
      document.body.appendChild(btn);
    }

    el.addEventListener("click", (e) => {
      if (e.target.closest(".buyer-sidebar nav button")) close(el);
    });
  }

  function teardown() {
    document.body.classList.remove("buyer-sidebar-active", "buyer-sidebar-open");
    document.getElementById(BTN)?.remove();
    document.getElementById(BACKDROP)?.remove();
    document.querySelector(".buyer-app")?.removeAttribute("data-nav-ready");
  }

  function scan() {
    const el = loggedInApp();
    if (el) setup(el);
    else teardown();
  }

  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();
