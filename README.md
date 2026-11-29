# Personal Website
https://nickyu.ca/

## Editing the site
- **Shared content lives in `js/data.js`**: name, contact info, home page cards and logos, case study headers and "At a glance" summaries, the resume, and the About page photo galleries. Change it there and every page updates.
- **`js/main.js`** builds the shared pieces: the top bar with the light/dark toggle, the footer, home page cards, the resume and the About galleries.
- **`js/case-study.js`** builds each case study's header, the "On this page" menu, the MUDD spotlight and the Next/Previous project cards.
- **Case study text** lives in each case study's own `.html` file.
- **Images:** desktop uses the full-quality files in `images/`, and phones use the lighter copies in `images/mobile/` (same file names). When you add or replace an image, put a smaller copy with the same name in `images/mobile/` too.
- **Search engines, AI and recruiter tools:** many of these don't run JavaScript, so the text that JavaScript builds is also baked into each `.html` page. After editing `js/data.js`, refresh the baked copy: run `python3 -m http.server 8000` in this folder, then `node tools/prerender.js 8000` in a second terminal (needs Node and Playwright). Visitors always see the latest `data.js` either way. Also update `llms.txt` (a plain-text summary for AI tools) when the resume changes.
- **Line breaks:** `js/main.js` keeps the last few words of each paragraph together so lines don't end with a lonely word, and checks that this doesn't leave a short line above it (it re-checks when the window is resized). To keep specific words together yourself, join them with `&nbsp;` in `js/data.js`, like the case study titles. The resume uses a fixed version of this rule so its PDF layout never shifts.
- **Equations and tables:** Arup equations are centred. The sample-office equation table stacks into one column on phones.
- **Clean addresses:** links leave off ".html" (`about`, `resume`, `./` for home). GitHub Pages serves `nickyu.ca/about` from `about.html` automatically, and old ".html" addresses keep working. The preview copy sets `window.__linkExt = ".html"` for hosts that need full file names.
- **Old links:** `underage-drinking.html` redirects to the MUDD spotlight inside `lcbodesk.html`, so old links keep working.
