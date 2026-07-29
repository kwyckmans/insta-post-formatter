---
name: preview
description: Renders this Instagram post generator (index.html) in a real headless browser with sample form data and captures a screenshot of the canvas output. Use this whenever a change to app.js, index.html, or style.css needs visual confirmation - after editing layout, typography, colors, bullets, autofit/pagination logic, or the download flow, or whenever the user asks if a change "looks right," wants the preview checked, wants to verify a fix, or wants to see the result before moving on. The core logic here is canvas drawing, which reading the code or running node --check / eslint cannot verify - only actually rendering it can.
---

# Visual preview for the Instagram post generator

This project has no dev server and no test suite - it's a static `index.html` opened via `file://`. The only reliable way to verify a change is to actually render it in a browser and look at the canvas output. Don't rely on reading the code to predict what it draws - canvas positioning math is easy to get subtly wrong (off-by-one baselines, wrong scale factors), and this skill exists because that already happened multiple times during development.

## Reuse the scratch environment - don't reinstall every time

This project uses **bun**, not npm - `bun` / `bunx` for everything. A scratch directory at `/tmp/insta-preview` holds the Playwright install; check for it before recreating anything, since reinstalling Playwright's package from scratch on every single preview is pure waste (Chromium itself is cached separately under `~/Library/Caches/ms-playwright` regardless):

```bash
if [ ! -d /tmp/insta-preview/node_modules/playwright ]; then
  mkdir -p /tmp/insta-preview && cd /tmp/insta-preview
  bun init -y >/dev/null 2>&1
  bun add playwright@1.62.0 >/dev/null 2>&1
  bunx playwright install chromium >/dev/null 2>&1
else
  cd /tmp/insta-preview
fi
```

## Drive it

Write a driver script as `drive.mjs` in `/tmp/insta-preview` and run it with `bun drive.mjs` (bun runs `.mjs` directly). Set `fileUrl` to the repo's `index.html` - if unsure of the absolute path, `git rev-parse --show-toplevel` from inside the repo gives the repo root.

```js
import { chromium } from 'playwright';
import path from 'path';

const fileUrl = 'file://' + path.resolve('<REPO_ROOT>/index.html');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 950 } });

const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));

await page.goto(fileUrl);
// Wait for the actual condition (webfont + logo loaded), not a guessed delay -
// app.js only calls its first render() after waitForFonts() resolves.
await page.waitForFunction(() => document.fonts.status === 'loaded');
await page.waitForTimeout(200); // small settle margin for the first canvas paint

await page.fill('#heading', 'Dit zijn de vragen die wij deze week stelden');
await page.fill('#subtitle', 'Raadsvergadering 24 juni 2026');
await page.fill('#questions', [
  'Wat gaat het college doen aan de wachtlijsten in de jeugdzorg?',
  'Waarom is er nog geen besluit genomen over de nieuwe fietsroute?',
  'Hoe zit het met de planning van de renovatie van het gemeentehuis?',
].join('\n'));
await page.waitForTimeout(400); // debounced re-render in app.js

await page.screenshot({ path: '/tmp/insta-preview/screenshot.png' });
console.log('console errors:', errors);

await browser.close();
```

Read the resulting PNG with the Read tool to actually look at it - a screenshot you don't view proves nothing. Adjust the form fill / actions below to whatever the current change actually needs to verify; the above is just a representative baseline.

## Things worth checking depending on the change

- **Layout/typography/color change**: fill the sample content above and inspect the canvas directly - check alignment, spacing, and contrast against the party's brand colors and the logo.
- **Autofit/overflow**: also try a long list of long questions (10+ verbose questions) to confirm the fit-check shrinks text correctly and the validation message appears when it should.
- **Pagination/carousel**: inspect the split via `page.evaluate(() => pageLayouts.map(l => l.questions.length))` to confirm the balance, then click `#carousel-next` / `#carousel-prev` and re-screenshot each page.
- **Download**: trigger `#download-btn`, capture the resulting `download` event, `saveAs()` it to a path of your choice, then verify its pixel dimensions:
  ```bash
  python3 -c "
  import struct
  with open('/path/you/saved/to.png','rb') as f:
      data = f.read(33)
  print(struct.unpack('>II', data[16:24]))
  "
  ```
  Expect `(1080, 1350)` for a single image (or per page, for a carousel export).
- Always check `errors` (console/pageerror) - a canvas can render its background fine while silently failing to draw the logo or throwing on export (this has happened before: loading the logo from a file instead of an embedded data URI taints the canvas under `file://`, see CLAUDE.md).

No need to clean up `/tmp/insta-preview` between runs - leaving it in place is what makes the next preview fast. Only remove it if you suspect it's stale or corrupted.
