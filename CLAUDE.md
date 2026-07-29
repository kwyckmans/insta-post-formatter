# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A front-end-only Instagram post generator for a local political party (GroenLinksaf): a form (heading/subtitle/questions) on the left, a live `<canvas>` preview on the right, rendering a 1080x1350 branded image for download. No backend, no Instagram API integration - it only generates images.

## Project structure

Plain static site, no build step, no framework - the site itself needs nothing installed or compiled:
- `index.html` - markup
- `style.css` - layout/styling
- `app.js` - all rendering logic (canvas drawing, autofit, pagination, downloads)
- `assets/logo.png` - source logo file (kept for reference only, see gotcha below)

Open `index.html` directly in a browser (`file://`) or via the GitHub Pages deploy. The only dev-time tooling is ESLint (see below) - it doesn't touch how the site itself runs.

## Critical gotcha: the logo must stay embedded as a base64 data URI

`app.js` embeds the logo as a `data:image/png;base64,...` string (`LOGO_DATA_URL`) instead of loading `assets/logo.png` at runtime via `<img src="assets/logo.png">`. This is intentional: Chromium treats every `file://` document as its own opaque origin, so an image loaded from a sibling file is considered cross-origin and taints the canvas, breaking `canvas.toBlob()` (the PNG export) with "Tainted canvases may not be exported." Do not change the logo loading back to a file path - it will silently break downloads for anyone opening `index.html` directly instead of through a server.

To swap the logo image: base64-encode the new file (`base64 -i newlogo.png | tr -d '\n'`) and replace the string in `LOGO_DATA_URL`, keeping the `data:image/png;base64,` prefix (or `data:image/svg+xml;base64,` for an SVG).

## Language convention

UI copy and all generated post content (labels, buttons, validation messages, default text) are in **Dutch** - the end users are Dutch speakers. Source code (identifiers, comments) and commit messages stay in **English**.

## Linting and package manager

This project uses **bun**, not npm - `bun install`, `bun add`, `bunx`. `bun run lint` (or `bunx eslint .`) runs ESLint against `app.js` (flat config in `eslint.config.mjs`). ESLint is a dev-only tool: it doesn't add a build step to the site itself, which still runs as plain static files.

## No test suite

There is no automated test framework. Verification of visual/behavioral changes is manual: render the app in a real (headless) browser and check screenshots, since the core logic is canvas drawing that can't be meaningfully unit-tested. Use the `/preview` skill for this rather than reinventing a Playwright driver script each time.

## Hosting

Deployed via GitHub Pages (`https://kwyckmans.github.io/insta-post-formatter/`), auto-deploying on every push to `main` - there is no CI step. This is a temporary/demo host; the site is expected to move to different hosting later, so avoid hardcoding assumptions about the GitHub Pages URL or path.
