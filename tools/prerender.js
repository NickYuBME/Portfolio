// Bakes the JavaScript-built content into each HTML page so search engines, AI crawlers and
// recruiter tools that don't run JavaScript can still read the full site.
// Visitors are unaffected: js/main.js rebuilds the same content from js/data.js on load.
//
// Run after editing js/data.js (needs Node and Playwright):
//   python3 -m http.server 8000      (from the site folder)
//   node tools/prerender.js 8000     (from the site folder, in a second terminal)
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const PORT = process.argv[2] || "8000";
const ROOT = path.resolve(__dirname, "..");
const PAGES = ["index", "about", "resume", "textkit", "lcbodesk", "helping-patients", "life-saving-speakers"];
const IDS = ["site-nav", "site-footer", "hero-copy", "logos", "projects", "gallery", "resume"];

(async () => {
  const b = await chromium.launch();
  for (const name of PAGES) {
    const file = path.join(ROOT, name + ".html");
    let src = fs.readFileSync(file, "utf8");
    const ctx = await b.newContext({ colorScheme: "light" });
    const p = await ctx.newPage();
    await p.goto(`http://localhost:${PORT}/${name}.html`, { waitUntil: "networkidle" });
    const parts = await p.evaluate((ids) => {
      const out = {};
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const c = el.cloneNode(true);
        c.querySelectorAll(".in").forEach((e) => e.classList.remove("in"));
        c.querySelectorAll("[style]").forEach((e) => { e.style.paddingRight = ""; e.style.letterSpacing = ""; if (!e.getAttribute("style")) e.removeAttribute("style"); }); // line-break tweaks are recalculated live
        out[id] = c.innerHTML.replace(/ /g, " ").replace(/‑/g, "-").replace(/&nbsp;/g, " ");
      }
      return out;
    }, IDS);
    for (const [id, inner] of Object.entries(parts)) {
      const marked = new RegExp(`(id="${id}"[^>]*>)<!--pre-->[\\s\\S]*?<!--/pre-->`);
      const empty = new RegExp(`(id="${id}"[^>]*>)(?=</)`);
      const fill = (_, open) => `${open}<!--pre-->${inner}<!--/pre-->`;
      if (marked.test(src)) src = src.replace(marked, fill);
      else if (empty.test(src)) src = src.replace(empty, fill);
    }
    fs.writeFileSync(file, src);
    console.log(name + ".html", "baked:", Object.keys(parts).join(", "));
    await ctx.close();
  }
  await b.close();
})();
