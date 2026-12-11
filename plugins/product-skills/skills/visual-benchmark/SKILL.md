---
name: visual-benchmark
description: Benchmark a competitor (or a group of similar players) and add or update it in one of Dashdoc's two visual benchmark FigJam boards — "Visual Benchmark – Community Competitors" (networks, freight exchanges, tenders, compliance) or the general "Visual Benchmark – Competitors" (TMS and ecosystem tools), asking which one when it is not obvious — research the site, product pages, help center, demo videos and internal Dashdoc material, capture real UI screenshots, reconstruct the key user journey, then build a section in the house layout (title, type, subtitle, description, clickable sources, captioned screenshot strip, colour-coded stickies) on the right board and page, check the render, and keep a local competitor note. Use whenever the user says "benchmark X", "add X to the visual benchmark", "do a benchmark of <url>", "put X on the FigJam benchmark", "update the X section", "look for screenshots / helpdesk / videos for X", or pastes a competitor URL or a Slack thread about a new player.
---

# visual-benchmark — competitors on the visual benchmark FigJam boards

Built from the sessions that produced the Community board (AGDS, France Benne & groupements, Transporeon, Highway, Transglobe, Dec 2026). Two standing corrections from the PM who owns the board:
- **"Screenshots are important."** A section with only marketing heroes is not done. Always go after the real UI (help center, demo videos, App Store, interactive demos) and a user journey.
- **Go beyond the homepage.** Every session that stopped at the homepage got the follow-up "look for screenshots, helpdesk, videos to build some user journey or at least get a glimpse of the UI". Do that in the first pass.

Mechanics of FigJam writes (section-relative coordinates, image import, stickies): read `../shared-references/figjam-mechanics.md` first. This skill only adds what is specific to these boards.

---

## 1. The boards — pick one first

| Board | File key | What goes there |
|---|---|---|
| **Community** — "Visual Benchmark – Community Competitors" | `okwEknGMFJ2ZzX61HxiqrP` — <https://www.figma.com/board/okwEknGMFJ2ZzX61HxiqrP/Visual-Benchmark--Community-Competitors> | How shippers and carriers find and work with each other: freight exchanges and load boards, tenders and freight marketplaces, carrier vetting/compliance/fraud, private networks and groupements |
| **General (TMS)** — "Visual Benchmark – Competitors" | `IFY07lmCkRhgRP8vjAteNV` — <https://www.figma.com/board/IFY07lmCkRhgRP8vjAteNV/Visual-Benchmark---Competitors> | TMS products and their modules (orders, planning, pricing, invoicing, driver app), shipper TMS, ecosystem tools (eCMR, telematics, slot booking, carbon), invoicing/accounting tools |

**Choosing the board:**
- The user named a board, linked one, or the request comes from a Community discovery context → that board.
- The player is clearly one kind (a load board → Community; a carrier TMS benchmarked for its planning screen → General) → that board, stated in the plan.
- **Both fit** (a TMS with a network or subcontracting feature, like Qargo or OptiFret; a freight marketplace with a full TMS) or nothing tells you → **ask once** with `AskUserQuestion` before building: "Which benchmark board: Community, General (TMS), or both?", recommendation first. "Both" means a full section on the board that matches the main angle and a short pointer section (title, 3 lines, link to the other board's section) on the other one.

### 1a. Community board

- One **page per competitor model**, one **SECTION per competitor** on its page. Always re-list pages and sections at start (the board gets reorganised); this was the layout on 2026-12-11:

| Page (id) | What goes there | Sections at the time |
|---|---|---|
| `--Community--` (0:1) | Cover only | Cover frame |
| Load boards (1:61) | Open or closed freight exchanges, TMS with a built-in exchange | Trans.eu, B2PWeb (+ Offres / Recherches), Timocom, WTransnet (ES), Teleroute, Qargo |
| Transporeon (149:507) | Deep dive of one big player: product map + one section per journey | Product map, Journeys 1–7 |
| Tenders (145:506) | Tendering / quoting / managed procurement, freight marketplaces with quotes | Upply, AGDS, Transglobe |
| Compliance (145:504) | Carrier vetting, identity, documents, fraud | Gedtrans, Highway |
| Private Networks (145:505) | Groupements, co-ops, member networks, partner directories | France Benne, France Plateaux, Astre, Unions (FNTR/OTRE), Partner profile comparison, DAT One |

**Placement rule (Community):** pick the page from what the player *sells*, not what it calls itself (Transglobe is a consultancy → Tenders; Highway is identity/fraud → Compliance). If two pages fit, say which you pick and why in the plan, and ask only if it is genuinely ambiguous. A player big enough for several journeys gets its own page (like Transporeon) — propose it, don't just do it.

### 1b. General (TMS) board

- One **page per competitor**, grouped under divider pages whose names start and end with `-`. Re-list pages at start; on 2026-12-11 the order was:
  - `- Carrier TMS -` — French carrier TMSs (Akanea, Andsoft, Cofisoft (ACS), GPI, ITEM, LIS, OMP, Roadmanager, Systrans, Wintrans…)
  - `- Homemade TMS -` — customers' in-house tools (DIVA, TOL, Phoenix)
  - `- Saas TMS - International -` — page name ends with the country flag (Alvys 🇺🇸, Impargo 🇩🇪, NovaTrans 🇪🇸, Qargo 🇬🇧, Roserocket 🇨🇦…)
  - `- Shipper TMS -` — Shippeo, Shiptify, Transporeon, Transwide…
  - `- Ecosystem -` — eCMR, slot booking, telematics, carbon, freight forwarders (Transfollow, Ubiwan, Samsara…)
  - `- Invoicing + Taxation -` — accounting/invoicing tools
- **New competitor:** create a page named like its neighbours (add the flag for non-French players) and insert it **after the last page of its category**: `const pg = figma.createPage(); pg.name = '…'; figma.root.insertChild(indexAfterLastPageOfCategory, pg)`. Ask if the category is unclear.
- **Existing page:** add sections to it, never a second page. Older pages are loose screenshots with a big title text above each; newer ones (NovaTrans, Qargo, PortPro, Groupe Robert) use **one white SECTION per module or journey** ("Order", "Planning", "Pricing", "Invoicing", "Driver app") plus a small **"Source"** section (links, Dashdoc company link if they are a customer, interview link). Use the newer style for anything you add.
- The section anatomy below still applies inside each module section (captions above screenshots, stickies, sources), without the left identity column except on a first "Overview" section.

## 2. Section anatomy (copy exactly)

Read one existing section on the target page first (`use_figma` dump of children with font, size, fills) and mirror it. The canonical layout (Upply, Trans.eu, AGDS):

| Element | Position (section-relative) | Style |
|---|---|---|
| Section | width ≈ 3312, height to fit; placed below/next to siblings with ≥ 200 px gap | pastel SOLID fill, a different tint from neighbours (e.g. `{r:.97,g:.96,b:1}`, `{r:.92,g:1,b:.93}`, `{r:1,g:.98,b:.94}`) |
| Title | x 64, y 64, w 520 | **Figma Hand Regular 40** — competitor name |
| Type label | x 64, y 127 | **Inter Bold 20** — model in 2–4 words ("Freight marketplace", "TMS + closed freight exchange") |
| Subtitle | x 64, y 163, w 520 | **Inter Medium 24** — product name(s) |
| Description | x 64, y 208, w 520 | **Inter Medium 16** — 3–5 sentences: who, for whom, how it works, how it makes money, scale |
| Sources | below description +16, w 520 | Inter 16: first line "Sources" **Bold**, then one line per source, **Medium + UNDERLINE + hyperlink** (`setRangeHyperlink`) with a short label, not a raw URL. Add the capture date. |
| Stickies | left column under sources, or a row under the screenshots | 240×240, `authorVisible=false`, prefix the text with its kind |
| Screenshots | start x **648**, gap 48 between images, rows ~430 px apart | RECTANGLE sized to the image aspect ratio (height 300 for a strip, up to 520 for a big screen), image fill `FIT`; name it `<slug>_<n>` |
| Caption | above each screenshot (y − 31), same width as the image | Inter Medium 16, "Screen: what it shows / why it matters" |
| Sub-block heading | above a group of screenshots | Inter Bold 24 (e.g. "Screens shared by a customer during an interview (date)") |

Text colour `{r:.118,g:.118,b:.118}`. Keep the left column ≤ 584 px wide so it never overlaps the strip (Journey 7 needed a fix for this).

**Sticky colours (prefix the text with the kind):**
| Kind | Fill | Use |
|---|---|---|
| `Highlight:` | yellow `{r:1,g:.886,b:.6}` | pattern worth stealing |
| `Gap:` | pink `{r:1,g:.659,b:.859}` | what they don't do (vs. others on the board) |
| `?` | salmon `{r:1,g:.62,b:.55}` | open question / unverified claim, with who could answer it |
| `Weak point:` | red `{r:1,g:.78,b:.76}` | friction seen in the UI or journey |
| `Takeaway for Community:` / `Takeaway for Dashdoc:` | green `{r:.78,g:.93,b:.78}` | implication for Dashdoc Community (Community board) or the Dashdoc TMS (General board) |

4–7 stickies per section. One idea per sticky, ≤ 35 words. Point a sticky at a screenshot with a connector only when it comments a specific detail (Timocom/Trans.eu style).

**Journey strip** (when a flow is reconstructed): numbered stickies left→right joined by connectors, coloured by actor — yellow = shipper/broker, blue `{r:.7,g:.85,b:1}` = carrier/driver, green `{r:.72,g:.95,b:.75}` = automated by the platform — under a Bold 32 heading "<Flow> journey" and a Medium 16 line with sources + colour legend.

## 3. Workflow

### Step 0 — Setup (parallel)
- **Pick the board (§1)** — ask now if both fit; don't start building on a guess.
- `ToolSearch` the Figma tools (`create_session`, `use_figma`, `get_screenshot`, `upload_assets`, `get_figma_skill`), then `create_session` with the chosen board's file key. Read `skill://figma/figma-use/SKILL.md` once per session.
- `use_figma` read-only: list pages + sections (id, name, x, y, w, h). Dump one sibling section on the likely target page for styles.
- Find the competitor notes folder (`$NOTES` below): `find . -type d -path '*research/competitors' -not -path '*/node_modules/*'` from the workspace root; if there is none, ask once where notes should live.
- Check what we already know: `grep -ril <name> $NOTES` (and any `intelligence/` folder), and look for the player on **both** boards (page or section names) — update rather than duplicate, and cross-link if it already lives on the other board.

### Step 1 — Research (go wide in the first pass)
Public, in this order — stop when you have enough for a description, 5–10 UI screens and one journey:
1. **Homepage + product/solution pages + pricing + "how it works"** (`get_page_text` in the Browser pane). Decline non-essential cookies.
2. **Help center / knowledge base** — the richest UI source (Highway's Intercom help, Transporeon's public Atlassian KB). Look for "getting started", user guides, carrier SOP, release notes ("what's new in the interface").
3. **Videos** — demo mp4s linked on the site, YouTube, Vimeo, LinkedIn. Download with curl when direct; extract frames with ffmpeg (§4).
4. **Interactive demos** (Storylane, Navattic, Arcade — check `/demo` pages): contain full-res captures of the real app and the step tooltips = a ready-made journey.
5. **App Store / Google Play** listings (mobile screenshots), shipper-published carrier guides (PDF), press, LinkedIn posts with screenshots.
6. **Public directories / member pages** when the "product" is a network: scrape the profile fields with `javascript_tool` (fetch + DOMParser over all profile URLs) and count what is published — label counts as "my parse of public pages, approximate".

Internal, when the player is known at Dashdoc (spawn a background `general-purpose` agent for this, in parallel with the web part): Slack (`#benchmarking`, deal channels), Notion battlecards and interview DB, Drive (decks, trainings), Harvestr, Gmail. Read Slack threads fully, replies included (a colleague's reply changed the AGDS conclusion).

For a big player (Transporeon-size), run two background agents — internal sweep and web sweep — each saving curated images + an `INDEX.md` (source + date per image, journeys step by step, gaps) under `$NOTES/<slug>-assets/{internal,web}/`.

Answer explicitly in the research: what the product looks like, the main user journey(s) and who does what, how offers/modules fit together, business model, scale/proof, and what is closest to Community (network, carrier selection, tenders, trust).

### Step 2 — Plan (short, in chat)
State: target page + why, section name, the screens you will use (one line each), the stickies, and the open points. **Build straight away** when the user asked to add it to the board and the page is clear; **ask first** only when the page is ambiguous, when you would modify or move someone else's section, or when you'd create a new page.

### Step 3 — Capture screenshots
- **Resolution matters** — 800×600 captures were blurry every time. Before capturing in the Browser pane: `resize_window` to 1440×900 (reset to `desktop` at the end), and prefer downloading the site's own image assets (CDN png/webp/jpg, `srcset` largest) with curl over a pane screenshot. List them with `javascript_tool`: `[...document.images].map(i=>i.currentSrc+' '+i.naturalWidth)`.
- Pane screenshots are saved as `~/.claude/projects/<project-dir>/<session-id>/tool-results/mcp-Claude_Browser-blob-*.jpg` — `ls -t` that folder right after each capture and copy the file to a named file in the scratchpad (`NN-<what>.jpg`) so the mapping to captions is not lost.
- Scroll the element into view with `scrollIntoView` + a 1–1.5 s wait before capturing (animated cards render late).
- Crop chrome and cookie banners with ffmpeg/sips; check dimensions with `sips -g pixelWidth -g pixelHeight`.
- Look at every image before uploading (Read it). Drop loading screens and duplicates. Keep sample-data screens but say so in the caption.

### Step 4 — Video frames
```bash
ffprobe -v error -show_entries format=duration:stream=width,height -of csv=p=0 v.mp4
# contact sheet: 1 frame / N s, 20 per sheet, to pick timestamps (no drawtext filter on this ffmpeg)
ffmpeg -v error -i v.mp4 -vf "fps=1/5,scale=480:-1,tile=4x5" -fps_mode vfr sheet_%02d.png
# then one full-res frame per chosen timestamp
ffmpeg -v error -y -ss 37 -i v.mp4 -frames:v 1 -q:v 2 07-quote-form.jpg
```
Use `-fps_mode`, not `-vsync`. A Drive video too big for the connector: give the user the link and a `drop/` folder to put it in, don't fight sign-ins.

### Step 5 — Build the section (`use_figma`)
1. Load fonts: Figma Hand Regular, Inter Medium, Inter Bold, Inter Regular.
2. Create the section on the target page, positioned in free space (compute the bottom/right of existing sections; ≥ 200 px gap), fill = pastel tint.
3. Add left column texts, sources with hyperlinks, captions, empty image RECTANGLEs (aspect-ratio sized, light grey fill) and stickies. Return all created ids, with the rect ids **in upload order**.
4. On error mid-build: delete the partial section (find by name) before retrying — never leave half-built sections.
5. Resize the section to its content + 64 px margin.
6. **Check overlap with every other section on the page**, not only the one above: pages have several columns (on Load boards, WTransnet starts at x 2320, so a 4040-wide section at x −1664 collides). Compute the bounding box against all `SECTION` children and shrink the images (or move) until no section intersects.

### Step 6 — Upload images
- `upload_assets` with `nodeIds` = the rect ids (same order as the files), `scaleMode: "FIT"`, `currentPageId` = target page. Max 60 per call.
- POST each file right away (URLs are single-use, expire in 10 min), multipart so the filename becomes the layer name:
  ```bash
  up(){ curl -s -w " %{http_code}\n" -X POST -F "file=@$2;type=image/jpeg" "$1"; }
  up "<submitUrl1>" 01-hero.jpg
  ```
  Check every response is `"success":true`; re-request a URL for any failure.

### Step 7 — Check the render
`get_screenshot` of the section (`maxDimension` 1600–2400), download and **look at it**. Fix: text clipped, title overlapping images, captions mismatched, empty grey rects, stickies overflowing the section. Re-check after fixing.

### Step 8 — Keep the record
- Write/update `$NOTES/<slug>.md`: date, conclusions first (threat level for Community, what to steal, gaps), how it works, journey, business model, sources with dates, caveats. Keep the curated images in `<slug>-assets/` only for big benchmarks; otherwise the scratchpad is fine (say so).
- Work log: if the workspace has a work-log convention (a hook or a weekly file), add one line linking the section (`?node-id=<id with ->`).
- Slack: only if asked. Draft (never send) starting with `[Automated agent message]`, with a direct link to the section and 3 takeaways.

## 4. Final message

- Board and page it is on, with a link to the section: `https://www.figma.com/board/<fileKey>/<board-slug>?node-id=<id with ->` (Community: `okwEknGMFJ2ZzX61HxiqrP/Visual-Benchmark--Community-Competitors`, General: `IFY07lmCkRhgRP8vjAteNV/Visual-Benchmark---Competitors`).
- What is in it: screens (one line each), journey, stickies by kind.
- Conclusions for Community (or the TMS, on the General board) in 3–5 bullets (what's closest to our vision, what to steal, what they lack).
- Caveats, explicitly: what was not covered (subpages, gated areas), low-res screens, sample data, unverified claims (third-party prices, marketing vs. terms contradictions), counts from your own parsing, personal contact details visible on a screenshot.

## 5. Gotchas seen on this board

- STICKY has no `resize()` — use `isWideWidth = true` for wide ones.
- FigJam TABLE has no `columnWidths` — use `table.resizeColumn(i, w)`.
- Use `await figma.getNodeByIdAsync()` (sync `getNodeById` may fail) and `await figma.setCurrentPageAsync(page)`.
- Connectors routed through cards get tangled: leave ≥ 120 px gaps and set magnets explicitly, or skip connectors.
- macOS `sed -i` needs `''`; edit files with python or the Edit tool.
- The Notion connector's file download can fail repeatedly ("service unavailable"): after 2 tries, ask the user to export the page into a `drop/` folder.
- Browser pane may render maps blank (tiles); read the DOM instead (`document.querySelectorAll('a')`, markers).
