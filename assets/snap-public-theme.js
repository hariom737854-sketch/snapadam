(function () {
  function isPublic() {
    const path = (location.pathname || "/").replace(/\/+$/, "") || "/";
    return !/^\/(buyer|owner|admin|analytics)(\/|$)/i.test(path);
  }

  function lightsMarkup() {
    const width = Math.max(window.innerWidth || 360, 320);
    const count = Math.max(12, Math.round(width / 46));
    const waves = Math.max(2, width / 240);
    const samples = Math.max(80, count * 8);
    let d = "";
    for (let i = 0; i <= samples; i += 1) {
      const t = i / samples;
      const x = (t * 100).toFixed(2);
      const y = (30 + Math.sin(t * Math.PI * 2 * waves) * 18).toFixed(2);
      d += `${i === 0 ? "M" : "L"}${x} ${y} `;
    }
    let bulbs = "";
    for (let i = 0; i < count; i += 1) {
      const t = (i + 0.5) / count;
      const x = (t * 100).toFixed(2);
      const y = (30 + Math.sin(t * Math.PI * 2 * waves) * 18).toFixed(2);
      const delay = ((i % 8) * 0.16).toFixed(2);
      const dur = i % 2 === 0 ? "1.3s" : "1.85s";
      bulbs += `<img class="xmas-bulb" src="/assets/xmas/bulb-${i % 12}.png" alt="" style="left:${x}%;top:${y}%;animation-delay:${delay};animation-duration:${dur}">`;
    }
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#8a8a8a" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>${bulbs}`;
  }

  function lights() {
    let row = document.getElementById("xmas-lights");
    const pub = isPublic();
    if (!pub) {
      if (row) row.remove();
      return;
    }
    const bucket = String(Math.round((window.innerWidth || 360) / 80));
    if (row && row.dataset.v === "4" && row.dataset.w === bucket) return;
    if (row) row.remove();
    row = document.createElement("div");
    row.id = "xmas-lights";
    row.className = "xmas-lights";
    row.dataset.v = "4";
    row.dataset.w = bucket;
    row.setAttribute("aria-hidden", "true");
    row.innerHTML = lightsMarkup();
    document.body.appendChild(row);
  }

  function sync() {
    const pub = isPublic();
    document.documentElement.classList.toggle("snap-public", pub);
    if (pub) document.documentElement.classList.remove("buyer-theme");
    if (document.body) lights();
  }

  sync();
  window.addEventListener("popstate", sync);
  window.addEventListener("resize", sync);
  const wrap = (fn) =>
    function () {
      const out = fn.apply(this, arguments);
      sync();
      return out;
    };
  history.pushState = wrap(history.pushState);
  history.replaceState = wrap(history.replaceState);
  new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true });
})();
