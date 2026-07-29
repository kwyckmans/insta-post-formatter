// Renders the "raadsvragen" post to a 1080x1350 canvas and exports it as PNG.

const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1350;
const MARGIN = 90;

const COLOR_PRIMARY = "#1FB25A";
const COLOR_ACCENT = "#EE2E24";
const COLOR_TEXT = "#1A1A1A";
const COLOR_MUTED = "#7A7A7A";
const COLOR_BACKGROUND = "#FFFFFF";
const COLOR_PLACEHOLDER_BG = "#EFEFEF";

// Embedded (not loaded from assets/logo.png) so the canvas never gets
// tainted when this page is opened directly via file:// - Chromium treats
// each file:// document as its own opaque origin, so an <img> loaded from
// a sibling file is considered cross-origin and blocks canvas.toBlob().
// To swap the logo: `base64 -i newlogo.png | tr -d '\n'` and replace the
// string below (keep the "data:image/png;base64," prefix, or swap it for
// "data:image/svg+xml;base64," if the new logo is an SVG).
const LOGO_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAM4AAABNCAMAAADZ5auAAAAAP1BMVEXvLiTvLiTvLiTvLiQes1oes1rvLiTVRCzvLiToNCYes1oftFv///8ApjoLrUqg3rhszpTB69FGwXbe9ebz+/fHQmdOAAAAC3RSTlP+33KLte1aAbIoeg1siCwAAAfqSURBVGje7VmLtqMqDC3aQ6EWfP7/t16RAAkPRZ1Zp+uuoT0zFjFks8mD+HhVN8kbIRhjj/WPCdFy6W/xhvPoT8qSmNYJWUXENzOCtr8Gng1dDZZv+rfvoxZLu6oQNwazvNJb5m4rc2LoIEHHZAWZZoc1uAs9JnKdO2BEfhKWiIuUjeTkxhFAJUEPnsJpwmPtGTiyOEl7pAUjcvJrz3gFnAw7jxQOq4DDizvgGA7Gw4uDmmtwmivslLUIAtnxkJfckcMvwXlcYCeDJjgFfshOoCfqzml7Fk5zmp1oTY17li+5Oe2cFkIaL0rcl4xnNKNWCbLN+AwviEluRLk/noXjl6qpZYcsF/W8q9NN2GlTTnm8LExmXIwsCKKtKezkWnZkOUSYuzK2HZFO3MTkyFyYETHNVXDYSdsR5RiSHRYGReyw1OzpaskrcBw9TR07sg5Nbo8woqfMRyK0XM2VzebUr2SHF7Q4ZkfSZW9zsZxMIM6wI0QpW6jca+3uOEcFEwWAImc5hER2Co6kj1Wyw0paHGw25LN4TuvMkzEcSJHt16XP3iGHgc0JdjJatOvRwH9EGyu19bIkDWKlVW/pgon9tCHAofTUxR2ZcQQs5ymLwVyUBcVw+J6ghJ3wIK9mRz52PBbWrpAq+zArizbYXGSH0nOWnQM4Yj+x3IHDr7Ej0VB+hx1RDyccZMqb7TI7hJ5KdtiR7Yh925GJoPaa7fCUHUzPdc8m1iVgsStghcxf7Ah65QISdtS4ZTYbpqcyo85EP7m2sOPTzFFKLnbOMexVF0b3kxwaPB+yYVXstAUT5vuJcLtz+pa727k2BaWJoOBnczaqRhFOW9hbTcEXNBHwSjgsWu3awhTLq8FLttPGyyCT1Hw3i6rNqGW+/HB03mnzJwR+dOpixVMzkdPGR9RTm42e2KtqBfnT6CGcxHPyXD2JJ7ld7WaT2XrKca2AZ2sFR7aDtgFP45VIqX+8Xhc2W4aeo8KUiOrOpuDdsoLtsDTQiEzVgQkiBDFGU3OUujd5OK+T7OyWBHcqFk19CQ0/dpCaJ5stoee4qCtOwGnTLK05lhO0q4SDwgY7yc4unnI9KZsfHaG5AKc5y85e0b1oO/Exs+BXYyd2Hs7rNDtGjjjLTvaIk3klIvjrHpzmNDvwDjBmJrxPFFsmzYjqzPWx8us3Jni6r1nu6+FsP/ErITRRNTvu5WhrCx6tefcpcXUXGi35ZjpBjPG++OVq+lDc6O3SM2fgUBmvb2yP1/+q/YPzD85vw3l+W3vfgCN/um9rN+C8vw/NDTgejf5dBNr9o+/AeWNJGJLePvGl+aXdrJo+inrMKLV+dKKzjtZNk89ddt4gVCnzRSwhddR2qRTcsz/tELgyAnSQ0NmraVoHK7xCIEkHHpRSOnz0TThPmGcYTZvC1Ap61DrnaNugLFg3FB7aurXutx/zpDbAQz8vn7XNYz95PtQEkjwN2vVA6/UtOE+n/Gjm/liF7US969HTBxqsqLuhhu2q3wDY4Yv9Mc2f0IJQGASPWIBu1AZ+mdUNOJuD1miiKcBRGTi9KsFRwwLXOvyI4ejO9c9uV6nuQ9qorruCd5dRnvYsRuuwguv0CRxDiAJF5w1NpKJfI4CPJwpL5XBeZuf98xPDgZk16dHTgumBNSbswF79dGjfffphmoZhRHBGykLYbPOwtb4fLsMhwbPEzoews9JjpluANj3AEAdgsltldt1aYb9m5cx9AO6pHtdxxk0qddWzvUmUqbMdy0TKzrQgA3cW4lTzzl/1y6b5ghYOZI8qDuQn4TxpMN6zHbuC8+ytJ4IzWAVXnTSG0xNqjCuf7ehtyy0Q0SicAOkcnGeU0xyzM1t3ZVxXDKcHN6CoicxrxFFI4ABTDGgqIHZU0C6FUflM8iXMjs56Njtkgc2GbGcOXi9yYMtiEJH1mTU4vl4hdpbVC2xtuuAKZJr+FdmZvO102qkRsRMHS61HHEkAZkChZhSTkZshUurhvLsinKxnA+8zbT3LopwNUDho+yuCZ4Ft5feYN7ng2dJFqYbz/gl2o9MoU/Rsk+qw5Qc4c5S42IQPh8aNh9EbSRfwqyiMno47+bNaRVYwQXhZNnaC7SzgCkjCt+ocEJkbziNv4XLxa+fCKJjOODnjrYYTecSDrACx44zY6okdNTgDcrgxiPrAm88+SQxzGQd4Nq0uxJ1n7iR4GHfMPgCd5jiMgg3Nih7WFLjsVW+tlwSOGZ6JO6c9W2a/IXZ0mrP5q44YrYejemo+DhZK6oZP2gLzt+AYgnQ2K5jgaKh1mrMNGm+ZBW827babPbsNfaft7hljXsfZtNEnRS5n0/dKH0BQnLPN63HSfGefVhLPhumhGfWEThCme+xNgjyGzBR8nM1K3fBOqz/CTpIYxJbq4GDbUWRcyAqwpZu8LZbVY+Bb2QTSN8MrwNE6StrOHxB24eiEHQuny7LTue1mcrpIllEV1J9UtBmUY0fH3vb88Q0TpMZ4ReO4s1iv53RdyGk0xMO1n8haemOHEG8VPfqYwVN0504lx5fYjPmSNphaDOSEurNXEOFcsmhog7FEwqr+ajXzsra5HzYv52Thwop71P6v/0gVNBBkTVShRB0V0bY70UBfN/NeWfsU3xfs0EV0+rGjbZ2N1vdu1dnef6tCa9r12u7lKqh8dt/YbpTcf6W2/vdeiPwGQfqg+87rqpWgny9rlXD+A660uiqbVBZqAAAAAElFTkSuQmCC";
const LOGO_WIDTH = 150;
const LOGO_FALLBACK_HEIGHT = 150;

const FONT_NAME = "Open Sans";
const HEADING_SIZE = 62;
const HEADING_WEIGHT = 700;
const SUBTITLE_SIZE = 32;
const SUBTITLE_WEIGHT = 600;
const QUESTION_SIZE = 38;
const QUESTION_WEIGHT = 400;
const LINE_HEIGHT_RATIO = 1.32;

// Fixed small-print footer - size stays constant (not affected by autofit)
// so it stays legible and pinned to the bottom regardless of content length.
// A small rule above it echoes the header's accent rule.
const FOOTER_TEXT = "groenlinksaf.nl";
const FOOTER_SIZE = 26;
const FOOTER_WEIGHT = 600;
const FOOTER_GAP_ABOVE = 34;
const FOOTER_RULE_WIDTH = 60;
const FOOTER_RULE_HEIGHT = 4;
const FOOTER_RULE_GAP = 16;
const FOOTER_LINE_HEIGHT = FOOTER_SIZE * LINE_HEIGHT_RATIO;
const FOOTER_BASELINE_Y = CANVAS_HEIGHT - MARGIN;
const FOOTER_TEXT_TOP_Y = FOOTER_BASELINE_Y - FOOTER_LINE_HEIGHT;
const FOOTER_RULE_TOP_Y = FOOTER_TEXT_TOP_Y - FOOTER_RULE_GAP - FOOTER_RULE_HEIGHT;
const CONTENT_BOTTOM_LIMIT = FOOTER_RULE_TOP_Y - FOOTER_GAP_ABOVE;

const MIN_SCALE = 0.62;
const SCALE_STEP = 0.02;

const canvas = document.getElementById("post-canvas");
const ctx = canvas.getContext("2d");

const headingInput = document.getElementById("heading");
const subtitleInput = document.getElementById("subtitle");
const questionsInput = document.getElementById("questions");
const validationEl = document.getElementById("validation-message");
const downloadBtn = document.getElementById("download-btn");
const carouselNavEl = document.getElementById("carousel-nav");
const carouselPrevBtn = document.getElementById("carousel-prev");
const carouselNextBtn = document.getElementById("carousel-next");
const carouselDotsEl = document.getElementById("carousel-dots");
const stepMarker1 = document.getElementById("step-marker-1");
const stepMarker2 = document.getElementById("step-marker-2");

const logoImage = new Image();
let logoLoaded = false;
let logoAspectRatio = 1;
logoImage.onload = () => {
  logoLoaded = true;
  logoAspectRatio = logoImage.naturalWidth / logoImage.naturalHeight || 1;
  render();
};
logoImage.src = LOGO_DATA_URL;

function font(weight, size) {
  return `${weight} ${size}px "${FONT_NAME}"`;
}

async function waitForFonts() {
  await Promise.all([
    document.fonts.load(font(QUESTION_WEIGHT, QUESTION_SIZE)),
    document.fonts.load(font(SUBTITLE_WEIGHT, SUBTITLE_SIZE)),
    document.fonts.load(font(HEADING_WEIGHT, HEADING_SIZE)),
  ]);
  await document.fonts.ready;
}

function wrapText(text, maxWidth, weight, size) {
  ctx.font = font(weight, size);
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getQuestions() {
  return questionsInput.value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

// Computes the full layout for a given subset of questions at a given scale
// (a "page" may only hold some of the form's questions once paginated).
function computeLayout(scale, questions) {
  const heading = headingInput.value.trim();
  const subtitle = subtitleInput.value.trim();

  const contentWidth = CANVAS_WIDTH - MARGIN * 2;
  const logoHeight = logoLoaded ? LOGO_WIDTH / logoAspectRatio : LOGO_FALLBACK_HEIGHT;

  const headingSize = HEADING_SIZE * scale;
  const subtitleSize = SUBTITLE_SIZE * scale;
  const questionSize = QUESTION_SIZE * scale;
  const gapAfterLogo = 55 * scale;
  const gapAfterHeading = 22 * scale;
  const gapAfterRule = 30 * scale;
  const gapAfterSubtitle = 40 * scale;
  const questionGap = 26 * scale;
  const bulletHeight = 18 * scale;
  const bulletWidth = 26 * scale;
  const bulletTextGap = bulletWidth + 12 * scale;
  const ruleHeight = Math.max(4, Math.round(6 * scale));
  const ruleWidth = 110 * scale;

  let y = MARGIN + logoHeight + gapAfterLogo;

  const headingLines = wrapText(heading, contentWidth, HEADING_WEIGHT, headingSize);
  const headingLineHeight = headingSize * LINE_HEIGHT_RATIO;
  y += headingLines.length * headingLineHeight;
  y += gapAfterHeading + ruleHeight + gapAfterRule;

  let subtitleLines = [];
  const subtitleLineHeight = subtitleSize * LINE_HEIGHT_RATIO;
  if (subtitle) {
    subtitleLines = wrapText(subtitle, contentWidth, SUBTITLE_WEIGHT, subtitleSize);
    y += subtitleLines.length * subtitleLineHeight + gapAfterSubtitle;
  }

  const questionTextWidth = contentWidth - bulletTextGap;
  const questionLineHeight = questionSize * LINE_HEIGHT_RATIO;
  const questionBlocks = questions.map((q) => wrapText(q, questionTextWidth, QUESTION_WEIGHT, questionSize));

  questionBlocks.forEach((lines, i) => {
    y += lines.length * questionLineHeight;
    if (i < questionBlocks.length - 1) y += questionGap;
  });

  const fits = y <= CONTENT_BOTTOM_LIMIT;

  return {
    fits,
    scale,
    logoHeight,
    heading,
    headingLines,
    headingSize,
    headingLineHeight,
    subtitle,
    subtitleLines,
    subtitleSize,
    subtitleLineHeight,
    questions,
    questionBlocks,
    questionSize,
    questionLineHeight,
    contentWidth,
    questionTextWidth,
    gapAfterLogo,
    gapAfterHeading,
    gapAfterRule,
    gapAfterSubtitle,
    questionGap,
    bulletWidth,
    bulletHeight,
    bulletTextGap,
    ruleHeight,
    ruleWidth,
  };
}

function findBestLayoutForQuestions(questions) {
  let best = computeLayout(1, questions);
  if (best.fits) return best;

  for (let scale = 1 - SCALE_STEP; scale >= MIN_SCALE; scale -= SCALE_STEP) {
    const layout = computeLayout(scale, questions);
    best = layout;
    if (layout.fits) return layout;
  }
  return best; // still overflowing at MIN_SCALE
}

// Splits questions across the minimum number of images needed to fit at full
// size, then rebalances that count evenly (rather than greedily filling each
// image and dumping the remainder) so no page ends up looking sparse.
function paginateQuestions(allQuestions) {
  if (computeLayout(1, allQuestions).fits) {
    return [allQuestions];
  }

  let pageCount = 0;
  let i = 0;
  while (i < allQuestions.length) {
    let page = [];
    while (i < allQuestions.length) {
      const candidate = page.concat([allQuestions[i]]);
      // A page always accepts at least one question, even if it alone
      // doesn't fit at full scale - the per-page autofit fallback in
      // findBestLayoutForQuestions handles shrinking it afterwards.
      if (page.length === 0 || computeLayout(1, candidate).fits) {
        page = candidate;
        i++;
      } else {
        break;
      }
    }
    pageCount++;
  }

  const pageTotal = Math.max(pageCount, 1);
  const base = Math.floor(allQuestions.length / pageTotal);
  const remainder = allQuestions.length % pageTotal;

  const pages = [];
  let index = 0;
  for (let p = 0; p < pageTotal; p++) {
    const count = base + (p < remainder ? 1 : 0);
    pages.push(allQuestions.slice(index, index + count));
    index += count;
  }
  return pages;
}

function buildPageLayouts(allQuestions) {
  const pages = paginateQuestions(allQuestions);
  return pages.map((subset, pageIndex) => {
    const layout = findBestLayoutForQuestions(subset);
    layout.pageIndex = pageIndex;
    layout.totalPages = pages.length;
    return layout;
  });
}

// Blocky left-pointing pennant, matching the arrow shape in the party logo.
// (x, y) is the top-left of the bounding box; the point sits at the vertical
// center of the left edge.
function drawArrowBullet(x, y, width, height) {
  const notch = width * 0.42;
  ctx.beginPath();
  ctx.moveTo(x, y + height / 2);
  ctx.lineTo(x + notch, y);
  ctx.lineTo(x + width, y);
  ctx.lineTo(x + width, y + height);
  ctx.lineTo(x + notch, y + height);
  ctx.closePath();
  ctx.fill();
}

function drawLogo(layout) {
  const x = MARGIN;
  const y = MARGIN;
  if (logoLoaded) {
    ctx.drawImage(logoImage, x, y, LOGO_WIDTH, layout.logoHeight);
    return;
  }
  ctx.fillStyle = COLOR_PLACEHOLDER_BG;
  ctx.fillRect(x, y, LOGO_WIDTH, LOGO_FALLBACK_HEIGHT);
  ctx.fillStyle = COLOR_MUTED;
  ctx.font = font(600, 22);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("LOGO", x + LOGO_WIDTH / 2, y + LOGO_FALLBACK_HEIGHT / 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

function draw(layout) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = COLOR_BACKGROUND;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  drawLogo(layout);

  if (layout.totalPages > 1) {
    ctx.fillStyle = COLOR_MUTED;
    ctx.font = font(700, 28);
    ctx.textAlign = "right";
    ctx.fillText(`${layout.pageIndex + 1}/${layout.totalPages}`, CANVAS_WIDTH - MARGIN, MARGIN + 28);
    ctx.textAlign = "left";
  }

  let y = MARGIN + layout.logoHeight + layout.gapAfterLogo;

  ctx.fillStyle = COLOR_TEXT;
  ctx.font = font(HEADING_WEIGHT, layout.headingSize);
  ctx.textBaseline = "alphabetic";
  for (const line of layout.headingLines) {
    y += layout.headingLineHeight;
    ctx.fillText(line, MARGIN, y);
  }

  y += layout.gapAfterHeading;
  ctx.fillStyle = COLOR_ACCENT;
  ctx.fillRect(MARGIN, y, layout.ruleWidth, layout.ruleHeight);
  y += layout.ruleHeight + layout.gapAfterRule;

  if (layout.subtitle) {
    ctx.fillStyle = COLOR_MUTED;
    ctx.font = font(SUBTITLE_WEIGHT, layout.subtitleSize);
    for (const line of layout.subtitleLines) {
      y += layout.subtitleLineHeight;
      ctx.fillText(line, MARGIN, y);
    }
    y += layout.gapAfterSubtitle;
  }

  ctx.font = font(QUESTION_WEIGHT, layout.questionSize);
  layout.questionBlocks.forEach((lines, i) => {
    const firstLineBaseline = y + layout.questionLineHeight;
    const metrics = ctx.measureText(lines[0]);
    const ascent = metrics.actualBoundingBoxAscent || layout.questionSize * 0.72;
    const descent = metrics.actualBoundingBoxDescent || 0;
    const textCenterY = firstLineBaseline - (ascent - descent) / 2;

    ctx.fillStyle = COLOR_PRIMARY;
    const bulletY = textCenterY - layout.bulletHeight / 2;
    drawArrowBullet(MARGIN, bulletY, layout.bulletWidth, layout.bulletHeight);

    ctx.fillStyle = COLOR_TEXT;
    for (const line of lines) {
      y += layout.questionLineHeight;
      ctx.fillText(line, MARGIN + layout.bulletTextGap, y);
    }
    if (i < layout.questionBlocks.length - 1) y += layout.questionGap;
  });

  ctx.fillStyle = COLOR_ACCENT;
  ctx.fillRect(CANVAS_WIDTH / 2 - FOOTER_RULE_WIDTH / 2, FOOTER_RULE_TOP_Y, FOOTER_RULE_WIDTH, FOOTER_RULE_HEIGHT);

  ctx.fillStyle = COLOR_MUTED;
  ctx.font = font(FOOTER_WEIGHT, FOOTER_SIZE);
  ctx.textAlign = "center";
  ctx.fillText(FOOTER_TEXT, CANVAS_WIDTH / 2, FOOTER_BASELINE_Y);
  ctx.textAlign = "left";
}

let pageLayouts = [];
let currentPage = 0;

function updateDownloadLabel() {
  downloadBtn.textContent =
    pageLayouts.length > 1 ? `Download alle ${pageLayouts.length} afbeeldingen` : "Download afbeelding";
}

function updateValidation() {
  const activeLayout = pageLayouts[currentPage];
  const hasHeading = activeLayout.heading.length > 0;
  const totalQuestions = pageLayouts.reduce((sum, l) => sum + l.questions.length, 0);
  const hasQuestions = totalQuestions > 0;
  const contentReady = hasHeading && hasQuestions;

  validationEl.className = "validation-message";
  updateDownloadLabel();
  stepMarker1.classList.toggle("is-ready", contentReady);

  if (!contentReady) {
    validationEl.textContent = !hasHeading ? "Vul een titel in." : "Voeg minstens één vraag toe.";
    validationEl.classList.add("warning");
    downloadBtn.disabled = true;
    stepMarker2.classList.remove("is-ready");
    return;
  }

  const brokenPageIndex = pageLayouts.findIndex((l) => !l.fits);
  if (brokenPageIndex !== -1) {
    validationEl.textContent =
      pageLayouts.length > 1
        ? `Afbeelding ${brokenPageIndex + 1} van ${pageLayouts.length} past niet. Verkort een vraag of verwijder er één.`
        : "De tekst past niet op de afbeelding. Verkort de titel of een vraag, of verwijder een vraag.";
    validationEl.classList.add("error");
    downloadBtn.disabled = true;
    stepMarker2.classList.remove("is-ready");
    return;
  }

  if (pageLayouts.length > 1) {
    validationEl.textContent = `Wordt gesplitst over ${pageLayouts.length} afbeeldingen.`;
    validationEl.classList.add("warning");
  } else if (activeLayout.scale < 1) {
    validationEl.textContent = "Tekst is automatisch verkleind zodat alles past.";
    validationEl.classList.add("warning");
  } else {
    validationEl.textContent = "";
  }
  downloadBtn.disabled = false;
  stepMarker2.classList.add("is-ready");
}

function updateCarouselUI() {
  const totalPages = pageLayouts.length;
  carouselNavEl.hidden = totalPages <= 1;
  if (totalPages <= 1) return;

  carouselPrevBtn.disabled = currentPage === 0;
  carouselNextBtn.disabled = currentPage === totalPages - 1;

  carouselDotsEl.innerHTML = "";
  for (let i = 0; i < totalPages; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (i === currentPage ? " active" : "");
    dot.setAttribute("aria-label", `Ga naar afbeelding ${i + 1}`);
    dot.addEventListener("click", () => goToPage(i));
    carouselDotsEl.appendChild(dot);
  }
}

function goToPage(index) {
  if (index < 0 || index >= pageLayouts.length) return;
  currentPage = index;
  draw(pageLayouts[currentPage]);
  updateValidation();
  updateCarouselUI();
}

let renderTimer = null;
function render() {
  clearTimeout(renderTimer);
  renderTimer = setTimeout(() => {
    const allQuestions = getQuestions();
    pageLayouts = buildPageLayouts(allQuestions);
    currentPage = Math.min(currentPage, pageLayouts.length - 1);
    if (currentPage < 0) currentPage = 0;
    draw(pageLayouts[currentPage]);
    updateValidation();
    updateCarouselUI();
  }, 120);
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function downloadCanvasAsPng(filename) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      resolve();
    }, "image/png");
  });
}

async function downloadAll() {
  const subtitle = subtitleInput.value.trim();
  const namePart = slugify(subtitle) || todayISO();
  const total = pageLayouts.length;

  for (let i = 0; i < total; i++) {
    draw(pageLayouts[i]);
    const filename =
      total > 1 ? `raadsvragen-${namePart}-${i + 1}-van-${total}.png` : `raadsvragen-${namePart}.png`;
    await downloadCanvasAsPng(filename);
    if (i < total - 1) await sleep(350);
  }

  draw(pageLayouts[currentPage]);
}

[headingInput, subtitleInput, questionsInput].forEach((el) => {
  el.addEventListener("input", render);
});
downloadBtn.addEventListener("click", downloadAll);
carouselPrevBtn.addEventListener("click", () => goToPage(currentPage - 1));
carouselNextBtn.addEventListener("click", () => goToPage(currentPage + 1));

waitForFonts().then(render);
