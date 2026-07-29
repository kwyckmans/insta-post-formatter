# Ideas

Small, in-scope improvements to consider later. Not commitments - just notes so the reasoning isn't lost by the time someone picks one up.

## 1. Autosave to localStorage

Persist heading/subtitle/questions as the user types and restore them on load. Right now a refreshed tab or closed browser loses everything mid-draft, which matters since this gets filled in right after a real meeting.

## 2. Remember the last post as a starting template

Prefill the form with the previous post's heading/subtitle on the next visit. The real workflow is "same format, new week" - saves retyping the same heading every time, just needing the date updated.

## 3. A "wissen" (clear/reset) button

One click to blank the form, instead of manually deleting each field to start over.

## Out of scope: direct-to-Instagram posting

Investigated and rejected - not a routine backlog item, only revisit if the tradeoff below becomes worthwhile.

Two paths exist:
- **Instagram Graph API (Content Publishing endpoint).** Requires a Professional account linked to a Facebook Page, a Meta Developer App, and Meta App Review approval (2-4 weeks per permission) for `instagram_content_publish`. Needs a server to hold the access token safely (can't live in client-side JS) and public image hosting (Meta's servers fetch the image by URL - a local file or embedded data URI won't work).
- **A "share to Instagram" button.** Doesn't exist for feed posts. Instagram only offers a mobile-OS-level "share to Stories" share sheet, which is Stories-only (not the feed/grid format this tool targets), phone-only, and still requires manually finishing the post inside the app.

Both paths mean trading this static, credential-free tool for a maintained backend service holding the party's Instagram account credentials - a fundamentally different project, not an incremental feature.
