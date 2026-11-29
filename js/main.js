// Shared components: nav, footer, project cards, resume, scroll reveal.
(function () {
  const S = window.SITE;
  // Clean addresses: GitHub Pages serves nickyu.ca/about from about.html, so links leave off ".html"
  // (the preview copy sets window.__linkExt = ".html" for hosts that need the full file name)
  const EXT = window.__linkExt || "";
  const pageKey = (p) => decodeURIComponent(p || "").replace(/\.html$/, "") || "index";
  const page = pageKey(location.pathname.split("/").pop());
  const url = (key, hash) => (key === "index" ? (EXT ? "index" + EXT : "./") : key + EXT) + (hash ? "#" + hash : "");
  window.__url = url;
  const $ = (sel) => document.querySelector(sel);

  // Desktop gets the full-quality image; phones get the lighter copy in images/mobile/
  const mob = (src) => "images/mobile/" + encodeURI(src.replace(/^images\//, ""));
  const pic = (src, rest) => `<picture><source media="(max-width: 760px)" srcset="${mob(src)}"><img src="${src}" ${rest}></picture>`;
  window.__pic = pic;

  function renderNav() {
    const el = $("#site-nav");
    if (!el) return;
    el.className = "nav";
    el.innerHTML = `
      <div class="wrap">
        <a href="${url("index")}" class="nav-name">${S.name}</a>
        <div class="nav-right">
        <button class="theme-toggle" type="button" aria-label="Switch to dark mode">
          <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
          <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
        </button>
        <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <div class="nav-links">
          ${S.nav.map((n) => `<a href="${url(n.page, n.hash)}"${n.page === page && !n.hash ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
          <div class="nav-icons">
            <a class="nav-icon" href="mailto:${S.email}" aria-label="Email ${S.name}"><img src="images/email icon.png" alt=""></a>
            <a class="nav-icon" href="${S.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><img src="images/linkedin icon.png" alt=""></a>
          </div>
        </div>
        </div>
      </div>`;
    // Dark mode toggle: remembered for this visitor, defaults to their device setting
    const tg = el.querySelector(".theme-toggle");
    const setLabel = () => tg.setAttribute("aria-label", document.documentElement.dataset.theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    setLabel();
    tg.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      // Backup for browsers/previews that block storage: window.name survives page changes in the same tab
      window.name = "theme:" + next;
      window.__themeChosen = next;
      setLabel();
    });
    const btn = el.querySelector(".menu-btn");
    const links = el.querySelector(".nav-links");
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    // Close the mobile menu after picking a link
    links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      links.classList.remove("open"); btn.setAttribute("aria-expanded", false);
    }));
    // "Nick Yu" always takes you to the top of the home page
    el.querySelector(".nav-name").addEventListener("click", (e) => {
      if (page !== "index") return; // other pages: normal link to the home page
      e.preventDefault();
      links.classList.remove("open");
      window.scrollTo({ top: 0, behavior: "smooth" });
      history.replaceState(null, "", location.pathname);
    });
  }

  function renderFooter() {
    const el = $("#site-footer");
    if (!el) return;
    el.className = "footer";
    el.innerHTML = `<div class="wrap"><span>made by nick yu</span>
      <span><a href="mailto:${S.email}">Email</a> &middot; <a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a> &middot; <a href="${url("resume")}">Resume</a></span></div>`;
  }

  function renderHero() {
    const el = $("#hero-copy");
    if (!el) return;
    const h = S.hero;
    el.innerHTML = `
      <h1>Hello, I'm Nick!<img src="images/wave.png" alt=""></h1>
      <p class="lead">${h.current.role} @ <a href="${h.current.url}" target="_blank" rel="noopener">${h.current.company}</a></p>
      <p class="lead">Previously @ ${h.previously.map((p, i) => (i === h.previously.length - 1 ? "and " : "") + `<a href="${p.url}" target="_blank" rel="noopener">${p.name}</a>`).join(", ")}</p>
      <div class="btn-row" style="margin-top:28px">
        <a class="btn btn-primary" href="#work">Discover my work below &darr;</a>
        <a class="btn btn-ghost" href="${url("resume")}">View resume</a>
      </div></div>`;
  }

  function card(p, featured) {
    return `<a class="card reveal${featured ? " featured" : ""}" href="${url(p.slug)}">
      <div class="card-img">${pic(p.card, `class="img-light" alt="${p.company} project" loading="lazy"`)}${pic(p.card.replace(".png", "-dark.png"), `class="img-dark" alt="${p.company} project" loading="lazy"`)}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <div class="card-role">${p.role} @ ${p.company}</div>
      </div></a>`;
  }

  function renderProjects() {
    const el = $("#projects");
    if (!el) return;
    el.innerHTML = S.projects.map((p) => card(p)).join("");
  }

  function renderLogos() {
    const el = $("#logos");
    if (!el) return;
    el.innerHTML = S.logos.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" aria-label="${l.name}">
      ${pic(l.image, `alt="${l.name} logo" style="width:${l.width}px"`)}</a>`).join("");
  }

  // Keeps the last words of a line together so no text ends with a 1 or 2 word line.
  // Text of 6+ words: last 3 words stay together. Shorter text: last 2 words stay together and CSS balances the lines.
  // ---- No 1-2 word last lines, without creating short lines ----
  // Gluing the last words of a paragraph together stops a lonely last word, but in a narrow box the
  // glued chunk can drop down as one piece and leave the line above it short. So for each block we try
  // gluing the last 3 words, then the last 2, then none, and keep the first option that doesn't leave
  // a noticeably short line. Re-checked when fonts finish loading and when the width changes.
  // The resume keeps the simple rule so its PDF stays exactly as approved.
  const ORPHAN_SEL = "h1,h2,h3,h4,p,li,.card-role,.r-item,.r-role,.cs-callout,dd,figcaption";
  const orphanEls = [];
  function glue(rec, keep) {
    rec.nodes.forEach((n, i) => { if (n.nodeValue !== rec.orig[i]) n.nodeValue = rec.orig[i]; });
    let started = false;
    for (let i = rec.nodes.length - 1; i >= 0 && keep > 0; i--) {
      let t = rec.nodes[i].nodeValue;
      for (let j = t.length - 1; j >= 0 && keep > 0; j--) {
        if (t[j] === "-") { t = t.slice(0, j) + "\u2011" + t.slice(j + 1); started = true; }
        else if (/\S/.test(t[j])) started = true;
        else if (started && t[j] === " ") { t = t.slice(0, j) + "\u00A0" + t.slice(j + 1); keep--; while (j > 0 && t[j - 1] === " ") j--; }
      }
      if (rec.nodes[i].nodeValue !== t) rec.nodes[i].nodeValue = t;
    }
  }
  function lineFills(el, base) {
    if (!base) {
      const cs = getComputedStyle(el), box = el.getBoundingClientRect();
      base = { left: box.left + parseFloat(cs.paddingLeft), width: box.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) };
    }
    if (base.width <= 0) return null;
    const r = document.createRange(); r.selectNodeContents(el);
    const lines = [];
    for (const x of r.getClientRects()) {
      if (!x.width) continue;
      const l = lines.find((l) => Math.abs(l.top - x.top) < 4);
      if (l) l.right = Math.max(l.right, x.right); else lines.push({ top: x.top, right: x.right });
    }
    if (!lines.length) return null;
    const fills = lines.sort((a, b) => a.top - b.top).map((l) => (l.right - base.left) / base.width);
    fills.base = base;
    return fills;
  }
  // true when a non-last line is clearly shorter than it would be with plain wrapping
  const SHORT = window.__shortLine || 0.6; // a non-last line under this share of the box width counts as a gap
  const tooShort = (glued, plain, balanced) => {
    if (!glued || !plain) return false;
    const lim = balanced ? 0.3 : SHORT;
    if (glued.some((f) => f > 1.01)) return true; // never let glued words spill past the box
    for (let i = 0; i < glued.length - 1; i++) if (glued[i] < lim && (plain[i] === undefined || glued[i] < plain[i] - 0.1)) return true;
    return false;
  };
  // Options tried in order for each block: glue the last 3 words (or 2 in short blocks), then the same with
  // the wrap width narrowed a little (spreads the last lines more evenly, invisible), then fewer glued words.
  const NARROW = window.__narrow || [0, 0.03, 0.06, 0.09, 0.12, 0.15, 0.18];
  function noOrphans() {
    if (!orphanEls.length) {
      document.querySelectorAll(ORPHAN_SEL).forEach((el) => {
        if (el.closest(".r-contact,.nav,.footer,.chips,.skill-tags") || el.closest(".cs-meta>div:not(.skills)")) return; // short labels wrap naturally
        if (el.textContent.includes("\u00A0")) return; // words already deliberately kept together
        const words = el.textContent.trim().split(/\s+/).length;
        if (words < 3) return;
        const nodes = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) nodes.push(w.currentNode);
        orphanEls.push({ el, nodes, orig: nodes.map((n) => n.nodeValue), max: words >= 6 ? 2 : 1, fixed: !!el.closest(".r-card"), pad: el.style.paddingRight, ls: el.style.letterSpacing });
      });
    }
    orphanEls.forEach((rec) => { rec.el.style.paddingRight = rec.pad; rec.el.style.letterSpacing = rec.ls; glue(rec, rec.fixed ? rec.max : 0); });
    const smart = orphanEls.filter((rec) => !rec.fixed);
    const plain = smart.map((rec) => lineFills(rec.el)); // one layout pass for all blocks
    const TIGHT = [0.1, 0.2, 0.3]; // px of letter-spacing removed, for very narrow boxes
    const options = (max) => { const o = []; for (let k = max; k >= 1; k--) { NARROW.forEach((n) => o.push({ keep: k, narrow: n, tight: 0 })); TIGHT.forEach((t) => o.push({ keep: k, narrow: 0, tight: t })); } o.push({ keep: 0, narrow: 0, tight: 0 }); return o; };
    let todo = smart.map((rec, i) => ({ rec, plain: plain[i], opts: options(rec.max), at: 0 })).filter((t) => t.plain);
    todo.forEach((t) => { const cs = getComputedStyle(t.rec.el); t.padPx = parseFloat(cs.paddingRight) || 0; t.ls = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing; t.balanced = /balance/.test(cs.textWrap || cs.textWrapStyle || "") || cs.textAlign === "center"; });
    const apply = (t) => {
      const o = t.opts[t.at]; glue(t.rec, o.keep);
      t.rec.el.style.paddingRight = o.narrow ? t.padPx + Math.min(36, Math.round(t.plain.base.width * o.narrow)) + "px" : t.rec.pad; // at most 36px narrower
      t.rec.el.style.letterSpacing = o.tight ? `calc(${t.ls} - ${o.tight}px)` : t.rec.ls;
    };
    while (todo.length) {
      todo.forEach(apply);
      todo = todo.filter((t) => t.at < t.opts.length - 1 && tooShort(lineFills(t.rec.el, t.plain.base), t.plain, t.balanced));
      todo.forEach((t) => t.at++);
    }
  }
  let orphanW = innerWidth, orphanTimer;
  addEventListener("resize", () => { if (innerWidth === orphanW) return; orphanW = innerWidth; clearTimeout(orphanTimer); orphanTimer = setTimeout(noOrphans, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => noOrphans());

  function renderGallery() {
    const el = $("#gallery");
    if (!el) return;
    el.innerHTML = S.about.map((g) => `<div class="gallery reveal"><h4>${g.heading}</h4><div class="gallery-grid">` +
      g.photos.map((p) => `<figure class="zoom">${pic(p.src, `${p.full ? `data-full="${p.full}"` : ""} alt="${p.alt}" loading="lazy"`)}<figcaption>${p.caption}</figcaption></figure>`).join("") +
      "</div></div>").join("");
  }

  // Tap any case study figure or gallery photo to see it full screen
  function lightbox() {
    const imgs = document.querySelectorAll(".cs-figure img, .zoom img");
    if (!imgs.length) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML = '<button aria-label="Close">&times;</button><img alt=""><p class="lb-cap"></p>';
    document.body.appendChild(lb);
    const close = () => lb.classList.remove("open");
    lb.addEventListener("click", close);
    addEventListener("keydown", (e) => e.key === "Escape" && close());
    imgs.forEach((img) => img.addEventListener("click", () => {
      lb.querySelector("img").src = img.dataset.full || img.currentSrc || img.src; lb.querySelector("img").alt = img.alt;
      const cap = img.closest("figure") && img.closest("figure").querySelector("figcaption");
      lb.querySelector(".lb-cap").textContent = cap ? cap.textContent : "";
      lb.classList.add("open");
    }));
  }

  // Two-column resume: space the companies (or sidebar sections) so the last line of the
  // left column lines up exactly with the last line of the sidebar. Skipped when stacked (phones).
  function alignResume() {
    const main = $(".r-main"), side = $(".r-side");
    if (!main || !side) return;
    const cos = [...main.querySelectorAll(".r-co")].slice(1), hs = [...side.querySelectorAll(".r-h")].slice(1);
    [...cos, ...hs].forEach((e) => (e.style.marginTop = ""));
    if (Math.abs(main.getBoundingClientRect().top - side.getBoundingClientRect().top) > 2) return;
    for (let pass = 0; pass < 3; pass++) {
      const lastMain = [...main.querySelectorAll("li")].pop(), lastSide = [...side.querySelectorAll(".r-item")].pop();
      const diff = lastSide.getBoundingClientRect().bottom - lastMain.getBoundingClientRect().bottom;
      if (Math.abs(diff) < 0.25) break;
      const targets = diff > 0 ? cos : hs;
      const add = Math.abs(diff) / targets.length;
      targets.forEach((t) => (t.style.marginTop = parseFloat(getComputedStyle(t).marginTop) + add + "px"));
    }
  }
  window.__alignResume = alignResume;

  function renderResume() {
    const el = $("#resume");
    if (!el) return;
    const R = S.resume;
    const tel = "tel:" + S.phone.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3"); // same as the original resume: tel:647-465-6622
    const sep = '<span class="sep">|</span>';
    const exp = R.experience.map((e) => {
      if (e.roles) {
        return `<div class="r-co"><a href="${e.url}" target="_blank" rel="noopener">${e.company}</a><span class="r-dates">${e.dates}</span></div>` +
          e.roles.map((r) => `<div class="r-rolerow"><span class="r-role">${r.title}</span><span class="r-dates">${r.dates}</span></div>
            <ul>${r.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`).join("");
      }
      return `<div class="r-co"><a href="${e.url}" target="_blank" rel="noopener">${e.company}</a><span class="r-role">${e.role}</span><span class="r-dates">${e.dates}</span></div>
        <ul>${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
    }).join("");
    const side = R.sidebar.map((s) => `<div class="r-h">${s.heading}</div>` +
      s.items.map((i) => `<div class="r-item"><b>${i.url ? `<a href="${i.url}" target="_blank" rel="noopener">${i.title}</a>` : i.title}</b>${i.sub ? `<span class="sub">${i.sub}</span>${i.text ? "<br>" : ""}` : ""}${i.text || ""}</div>`).join("")).join("");

    el.innerHTML = `
      <div class="r-head">
        <div class="r-id"><div class="r-name">${S.name}</div></div>
        <ul class="r-contact">
          <li><svg class="r-ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3z"/></svg><a href="${S.website}" target="_blank" rel="noopener">nickyu.ca</a></li>
          <li><svg class="r-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/></svg><a href="mailto:${S.email}">${S.email}</a></li>
          <li><svg class="r-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6V16"/></svg><a href="${S.linkedin}" target="_blank" rel="noopener">linkedin.com/in/nick-yu</a></li>
          <li><svg class="r-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-2 1.5a12 12 0 0 0 6.4 6.4l1.5-2 4 1.4v2.6a1.6 1.6 0 0 1-1.7 1.6A16.6 16.6 0 0 1 5 5.2 1.6 1.6 0 0 1 6.6 3.5z"/></svg><a href="${tel}">${S.phone}</a></li>
        </ul>
      </div>
      <div class="r-cols">
        <div class="r-main"><div class="r-h">Experience</div>${exp}</div>
        <div class="r-side">${side}</div>
      </div>`;
    document.querySelectorAll("[data-pdf]").forEach((a) => (a.href = S.resumePdf));
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(alignResume);
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(alignResume, 120); });
    addEventListener("beforeprint", alignResume); addEventListener("afterprint", alignResume);
    document.querySelectorAll("[data-mail]").forEach((a) => (a.href = "mailto:" + S.email));
  }

  function reveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    els.forEach((e) => io.observe(e));
  }

  function carryTheme() {
    // Arrived with "#theme-light" / "#work-theme-dark": remove it from the address bar, keep any section anchor
    if (/theme-(light|dark)$/.test(location.hash)) {
      const anchor = window.__themeAnchor;
      try { history.replaceState(null, "", location.pathname + (anchor ? "#" + anchor : "")); } catch (e) {}
      if (anchor) requestAnimationFrame(() => { const el = document.getElementById(anchor); if (el) el.scrollIntoView(); });
    }
    // All clicks on links to this site's own pages go through here:
    //  - same page + section (e.g. "Work" while on Home): scroll there ourselves
    //  - another page: if the visitor picked light/dark, carry it in the address
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || a.closest(".toc-list")) return;
      const m = /^(\.\/|[\w-]+(?:\.html)?)?(?:#([\w-]*))?$/.exec(a.getAttribute("href"));
      if (!m || (!m[1] && m[2] === undefined)) return;
      const file = m[1] ? (m[1] === "./" ? "index" : pageKey(m[1])) : page, hash = m[2] || "";
      if (file === page) {
        if (!hash) return; // e.g. "Nick Yu" on Home has its own scroll-to-top handler
        const el = document.getElementById(hash);
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        try { history.replaceState(null, "", "#" + hash); } catch (err) {}
        return;
      }
      const t = window.__themeChosen;
      if (!t) return;
      e.preventDefault();
      location.assign(url(file) + "#" + (hash ? hash + "-" : "") + "theme-" + t);
    }, true);
  }

  carryTheme();
  renderNav(); renderHero(); renderLogos(); renderGallery(); renderProjects(); renderResume(); renderFooter(); noOrphans(); lightbox(); reveal();
  // Colour animations stay off while the page opens (no light-to-dark fade), then come back on
  if (!document.documentElement.classList.contains("pv-wait"))
    requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("preload")));
})();
