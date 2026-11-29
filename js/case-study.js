// Case study pages: header, table of contents, reading progress, image zoom,
// expandable spotlights, referral and next/previous project cards.
// Each case study page only needs <body data-project="slug"> and its sections.
(function () {
  const S = window.SITE;
  const slug = document.body.dataset.project;
  const i = S.projects.findIndex((p) => p.slug === slug);
  const P = S.projects[i];
  if (!P) return;
  const $ = (s) => document.querySelector(s);

  // ---- Header: banner, title, subtitle, Company / Role / Skills ----
  const hero = $("#cs-hero");
  if (hero) {
    const m = P.meta || {};
    hero.innerHTML = `
      <div class="cs-banner"><picture><source media="(max-width: 760px)" srcset="images/mobile/${encodeURI(P.banner.replace(/^images\//, ""))}"><img src="${P.banner}" alt="${P.pageTitle || P.title} banner"${P.bannerSize ? ` width="${P.bannerSize[0]}" height="${P.bannerSize[1]}"` : ""}></picture></div>
      <div class="cs-intro">
        <h1 class="cs-title">${P.pageTitle || P.title}</h1>
        ${P.subtitle ? `<h3 class="cs-subtitle">${P.subtitle}</h3>` : ""}
        <dl class="cs-meta">
          <div><dt>Company</dt><dd>${m.company || P.company}</dd></div>
          <div><dt>Role</dt><dd>${(m.roles || [P.role]).map((r) => `<span class="nowrap">${r}</span>`).join("<br>")}</dd></div>
          <div class="skills"><dt>Skills</dt><dd><span class="skill-tags">${(m.skills || []).map((s) => `<span class="tag">${s}</span>`).join("")}</span><span class="skill-text">${(m.skills || []).join(", ")}</span></dd></div>
        </dl>
        ${P.glance ? `<div class="cs-glance">
          <div><span class="g-label">The problem</span><p>${P.glance.problem}</p></div>
          <div><span class="g-label">What I did</span><p>${P.glance.did}</p></div>
          <div class="g-result"><span class="g-label">The result</span><p>${P.glance.result}</p></div>
        </div>` : ""}
      </div>`;
  }

  // ---- Table of contents (sidebar on desktop, dropdown on mobile) ----
  const sections = [...document.querySelectorAll("[data-toc]")];
  const toc = $("#cs-toc");
  if (toc && sections.length) {
    const items = sections.map((s) => `<a href="#${s.id}" data-id="${s.id}"${s.classList.contains("spotlight") ? ' class="sub spot"' : ""}>${s.classList.contains("spotlight") ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>' : ""}${s.dataset.toc}</a>`).join("");
    toc.innerHTML = `
      <button class="toc-toggle" aria-expanded="false"><span class="toc-label">On this page</span><span class="toc-current">${sections[0].dataset.toc}</span><span class="chev">&#9662;</span></button>
      <nav class="toc-list" aria-label="On this page">${items}</nav>`;
    const btn = toc.querySelector(".toc-toggle");
    btn.addEventListener("click", () => btn.setAttribute("aria-expanded", toc.classList.toggle("open")));
    toc.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { toc.classList.remove("open"); btn.setAttribute("aria-expanded", false); }));
    const cur = toc.querySelector(".toc-current");
    const links = [...toc.querySelectorAll("a")];
    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle("active", a.dataset.id === id));
      const s = sections.find((x) => x.id === id);
      if (s) cur.textContent = s.dataset.toc;
    };
    // The active section is the last one whose top has passed the line just under the sticky bars.
    let clicked = null; // a section picked from the menu stays highlighted until the reader scrolls by hand
    const compute = () => {
      if (clicked) return setActive(clicked);
      const bars = (document.getElementById("site-nav") || { offsetHeight: 68 }).offsetHeight + (innerWidth < 1280 ? toc.offsetHeight : 0);
      const line = bars + 40;
      let active = sections[0].id;
      for (const sec of sections) if (sec.getBoundingClientRect().top <= line) active = sec.id;
      const h = document.documentElement;
      if (h.scrollTop + innerHeight >= h.scrollHeight - 4) active = sections[sections.length - 1].id; // at the very bottom
      setActive(active);
    };
    let ticking = false;
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { compute(); ticking = false; }); } }, { passive: true });
    addEventListener("resize", compute);
    // Clicking a link highlights it straight away and holds it while the page scrolls there
    // Scroll so the section heading sits just under the sticky bar(s), then re-check once the
    // page settles (photos above can finish loading mid-scroll) and correct if it drifted.
    const offsetFor = () => (document.getElementById("site-nav") || { offsetHeight: 68 }).offsetHeight + (innerWidth < 1280 ? toc.offsetHeight : 0) + 16;
    const targetY = (el) => Math.min(el.getBoundingClientRect().top + scrollY - offsetFor(), document.documentElement.scrollHeight - innerHeight);
    // Each menu click starts a new "run". A newer click, or the reader scrolling by hand,
    // ends the old run so it can never pull the page back to an earlier target.
    let run = 0, moving = false;
    function goTo(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const me = ++run; moving = true;
      scrollTo({ top: targetY(el), behavior: "smooth" });
      let tries = 0, last = -1, still = 0;
      const check = () => {
        if (me !== run) return; // a newer click or a hand scroll took over
        const want = targetY(el);
        if (Math.abs(scrollY - last) < 1) still++; else still = 0;
        last = scrollY;
        if (still >= 3) { // scrolling has stopped
          if (Math.abs(scrollY - want) > 2 && tries < 4) { tries++; still = 0; scrollTo({ top: want, behavior: "auto" }); }
          else { moving = false; return; }
        }
        requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
      history.replaceState(null, "", "#" + id);
    }
    // The reader takes over: stop the menu's scroll exactly where it is
    const takeOver = () => { if (moving) { run++; moving = false; scrollTo({ top: scrollY, behavior: "instant" }); } };
    links.forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      clicked = a.dataset.id; setActive(clicked);
      openSpotlightFor(a.dataset.id);
      goTo(a.dataset.id);
    }));
    const release = () => { takeOver(); if (clicked) { clicked = null; compute(); } };
    ["wheel", "touchstart", "touchmove"].forEach((ev) => addEventListener(ev, release, { passive: true }));
    // dragging the scrollbar (a mouse press outside the page content) also counts as scrolling by hand
    addEventListener("mousedown", (e) => { if (e.clientX >= document.documentElement.clientWidth) release(); });
    addEventListener("keydown", (e) => { if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) release(); });
    requestAnimationFrame(compute); // after the top nav has been drawn
  }

  // ---- Expandable spotlight sections (e.g. MUDD inside LCBO) ----
  function openSpotlightFor(id) {
    const el = document.getElementById(id);
    const sp = el && (el.classList.contains("spotlight") ? el : el.closest(".spotlight"));
    if (sp && !sp.classList.contains("open")) sp.querySelector(".spotlight-toggle").click();
  }
  document.querySelectorAll(".spotlight-close").forEach((b) => b.addEventListener("click", () => b.closest(".spotlight").querySelector(".spotlight-toggle").click()));
  document.querySelectorAll(".spotlight").forEach((sp) => {
    const body = sp.querySelector(".spotlight-body");
    const t = sp.querySelector(".spotlight-toggle");
    const label = t.textContent;
    t.setAttribute("aria-expanded", "false");
    t.addEventListener("click", () => {
      const open = sp.classList.toggle("open");
      t.setAttribute("aria-expanded", open);
      t.textContent = open ? "Collapse spotlight" : label;
      body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
      if (open) setTimeout(() => (body.style.maxHeight = "none"), 600);
      else { body.style.maxHeight = body.scrollHeight + "px"; requestAnimationFrame(() => (body.style.maxHeight = "0px")); sp.scrollIntoView({ behavior: "smooth" }); }
    });
  });
  const startAnchor = window.__themeAnchor !== undefined ? window.__themeAnchor : location.hash.slice(1);
  if (startAnchor) openSpotlightFor(startAnchor);

  // ---- Reading progress bar ----
  const bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---- Next / previous project ----
  const nav = $("#cs-next");
  if (nav) {
    const n = S.projects.length;
    const prev = S.projects[(i - 1 + n) % n], next = S.projects[(i + 1) % n];
    const c = (p, label, cls) => `<a class="card cs-navcard ${cls}" href="${p.slug}${window.__linkExt || ""}">
      <div class="cs-navlabel">${label}</div>
      <div class="card-img"><picture><source media="(max-width: 760px)" srcset="images/mobile/${encodeURI(p.card.replace(/^images\//, ""))}"><img class="img-light" src="${p.card}" alt="${p.company} project" loading="lazy"></picture><picture><source media="(max-width: 760px)" srcset="images/mobile/${encodeURI(p.card.replace(/^images\//, "").replace(".png", "-dark.png"))}"><img class="img-dark" src="${p.card.replace(".png", "-dark.png")}" alt="${p.company} project" loading="lazy"></picture></div>
      <div class="card-body"><h3>${p.title}</h3><div class="card-role">${p.role} @ ${p.company}</div></div></a>`;
    nav.innerHTML = c(prev, "&#8249; Previous project", "prev") + c(next, "Next project &#8250;", "next");
  }
})();
