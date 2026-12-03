---
name: dashversary-wrapped
description: Build a Spotify-Wrapped-style story site for a Dashdoc colleague's work anniversary ("Dashversary") or farewell, on Ship (<first>-wrapped.ship.dashdoc.com). Use when the user asks for "un wrapped pour X", "Dashdoc Wrapped", "Dashversaire", a birthday or anniversary page for a colleague, or "fais comme pour Myriam". Works for any role (dev, product, support, CS, sales, ops) by picking the data sources and story that fit the person, and makes each one look and sound different.
---

# Dashversary Wrapped

A full-screen, story-style site (like Spotify Wrapped) that celebrates one colleague: ~25 tap-through slides of their own stats, chapter pages, team photos, messages from colleagues, a recap card and a party ending. It is hosted on Ship, so read the `create-ship-site` skill (in the dashdoc repo) for install, deploy and `ship.js` details.

**Reference builds** (next to this file; each is a single file with every reusable piece working, through many rounds of feedback):

- `reference/myriam-example.html`: Myriam Roué, Support N2 lead, 4 years, Dec 2026. Spotify Wrapped metaphor. Live at https://myriam-wrapped.ship.dashdoc.com (`ship fetch myriam-wrapped` gets it with its photos).
- `reference/thomas-example.html`: Thomas Loiret, Platform engineer, 7 years, Dec 2026. Video-game metaphor for a dev (GitHub/BigQuery stats, high scores, worlds, boss fights). Live at https://thomas-wrapped.ship.dashdoc.com (`ship fetch thomas-wrapped`). Extra pieces worth reusing: a pixel-art avatar of the person drawn as an SVG sprite (`sprite()` rows of coloured cells, with props: gun, sword, shield, hang-glider) used as a running thread on almost every slide (corner buddy with emoji bubble, `hopper()` that climbs a Top 10 / jumps across year bars with sparkles, `glide()` hang-glider from the title onto the Next button with a "Pfiou !", `slideDown()` drawn slide from Thursday to Sunday, a dasher crossing the screen on the speed slide), GitHub avatars in rankings, a radar chart for skills, an AI-companion slide (Claude Code share over time, animated Clawd), per-slide `data-dur` for shorter photo slides, portrait (`.tall`) and panoramic (`.wide`) polaroids, the ✉️ header button, and two more music genres (reggae, lo-fi).

**Copy the engine, not the content.** The point of each new Wrapped is that it feels made for that person. Never ship Myriam's or Thomas's story with the names swapped.

## 1. Brief (ask once, in one AskUserQuestion)

- Who: full name, role/team, start date (or the occasion: 1st/4th Dashversary, farewell, promotion).
- Vibe: what they're known for, internal nicknames, running jokes, pet emoji. Ask the user and also search Slack (`from:@person`, mentions in #random, custom emoji named after them).
- Deadline, and whether colleagues should leave messages (guestbook) before it's shown.

Then work out the rest yourself.

## 2. Pick the data sources for the role

Pick 3–5 sources that this person actually used. Don't force a tool they don't use: no Intercom for a backend dev, no GitHub for a CSM.

| Source | How | Good for |
|---|---|---|
| Linear | Linear MCP `list_issues` (creator / assignee = person, paginate), or BQ `linear.issues` | Tickets created or closed, top labels/teams = "genres", per year, hour/weekday habits, record day, first/last ticket, shortest title, top words in titles |
| GitHub | BQ `github.pull_requests`, `github.commits`, `github.pull_request_comments` (run `ship bq schema` first) | PRs merged, lines +/-, reviews given, top reviewers/co-authors = "featuring", repos/areas, late-night/weekend commits, fastest merge, biggest PR, first PR, PRs that reference their tickets |
| Slack | Slack MCP search (BQ `slack` has channels/users, **no messages**) | Messages in incident channels, top channels, emoji they're famous for, quotes (short, harmless) |
| Intercom | BQ `intercom.conversations` (dedupe: `QUALIFY ROW_NUMBER() OVER (PARTITION BY id ORDER BY updated_at DESC)=1`; find the admin id via first close date; some int columns come typed as TIMESTAMP, so cast with `UNIX_SECONDS`/`CAST AS STRING`) | Conversations closed, rating, top customers ("fans"), spike days (incidents) |
| Harvestr | BQ `harvestr` | Feedback pushed to Product (support/CS/product) |
| Notion | Notion MCP (authenticate if needed): pages/specs authored, edited | Product people: specs, PRDs, docs written |
| HubSpot / Planhat | BQ `hubspot`, `planhat` (watch bytes billed: hubspot.contacts > 10 GB, so aggregate narrowly) | Sales/CS: deals, accounts, renewals |
| incident.io | Slack feed of the incident bot + `inc-*` channels (web login needs SSO) | Incidents they handled |
| Google Drive | user's Chrome (shared drive photos folder) | Photos only |

Role cheat-sheet (start here, then adapt):
- **Dev**: GitHub first (PRs, reviews, lines, co-authors, repos), Linear tickets closed, incidents/rollbacks, deploy-day habits, "commits at 1 am".
- **Product / PM / design**: Notion specs, Linear projects/issues created, Harvestr feedback processed, releases shipped (changelog), Figma if available.
- **Support / CS**: Intercom, Linear bugs filed, Harvestr, incidents, top customers.
- **Sales / Ops**: HubSpot/Planhat, Slack, travel/events.

Write every query to the scratchpad and keep the numbers in one notes file, with the source next to each figure, so wording can be checked later. Verify every surprising number before it goes on a slide.

## 3. Design the story (different every time)

Before writing HTML, write a short plan and decide each of these explicitly. Do **not** reuse Myriam's choices.

- **Metaphor**: Spotify Wrapped (tracks/artists/genres) is the default. Alternatives that fit other roles: video game (levels, XP, boss fights, achievements: great for devs), movie (box office, cast, credits, sequels: product), sports season (stats sheet, MVP, trophies: sales), road trip/Strava (km, elevation, transport theme: ops). Rename every label to match the metaphor.
- **Palette and type**: Dashdoc blue `#3B64F4` / navy `#0C2141` stay as the base. Pick a new accent set and a new display font (Google Fonts) per person.
- **Chapters**: 3–5 chapters, each opening with a no-data intro slide (kicker "Track N" / "Level N"..., big emoji with a bounce, 2-line title, one sentence). Myriam's were Firefighter / the devs / the customers / the family. Invent ones from their real job.
- **Music**: one genre per chapter, switching with a crash on chapter change. The engine (`const music = (() => {…})()` in the reference) is Web Audio synthesis with genres pop, techno, rock, funk, chip (8-bit) and epic (festival EDM anthem: build, then a supersaw drop). For a new person, write at least one new genre (e.g. lo-fi hip-hop, drum'n'bass, reggaeton, synthwave, salsa, metal, trap) and new melodies/progressions for the reused ones. Use 2 sections A/B every 8 bars plus fills so it isn't repetitive. **Never put real songs in**: the page is shared and downloadable (copyright). Original synth tracks only.
- **Signature slides** (2–3 unique to them): their #1 word in titles ("Your #1 song: «Can't»"), a record day, a night-owl stat, a funny test account, the incident they saved, a "1 in 5 of all X" share.

Target ~25 slides: intro → 4–6 stats slides → chapters (2–3 slides each) → photos → summary card → messages → leave-a-word → end.

## 4. Feedback the user already gave (apply by default)

- **Text**: short. One idea per slide, title ≤ 2 lines, one supporting line. "On comprend pas trop de texte" was the first complaint.
- **French line breaks**: non-breaking spaces (U+00A0) before `: ! ? ; »`, after `«`, and inside times/numbers (`15 h`, `0 h 41`, `1 302`); `.hl` highlights get `white-space:nowrap` so a highlighted value never splits across lines. Check big titles in FR for orphan words.
- **No "orders of magnitude" slide** (sheets of A4 vs Eiffel tower...): removed.
- **Rankings** = **Top 10** as animated horizontal bars (`.chart` rows with `data-w`, `compact` variant for 10 rows), never plain list cards. Exclude colleagues, bots, test accounts and prospecting senders from "fans" lists; ask when unsure.
- **Language**: FR by default + FR/EN toggle (`#lang`, `FR` dictionary keyed by English textContent, `T` for dynamic strings, `fr-FR` numbers with U+00A0, not U+202F). Every joke must work in French. Default English copy in markup, French via the dictionary.
- **Photos**: from the Drive shared folder (`https://drive.google.com/drive/folders/0AHbH82sgs8hxUk9PVA`) through the user's Chrome. Do **not** identify the person by face; open the relevant folders and let the user download. Ask colleagues for photos of the person. Two big polaroids per slide, no overlap, click/hover zooms. Captions always include the **year**. Frame them as "Ton/Ta famille Dashdoc 💙" (just the kicker, no big titles like "les gens que tu as débloqués"); don't imply they attended events they didn't.
- **Privacy**: no personal life (leave, kids, health), no private DMs quoted, customer names OK internally.
- **Summary card**: no buttons on it. Include top words, top artists, top fans, top devs/collaborators (3 each), 4 big numbers. It auto-advances.
- **Messages**: two slides. First the list of messages (styled thin gradient scrollbar), then "Leave a word" with the input. Sending jumps back to the list. Stored in `ship.db` `notes/<ts>_<rand>`. A small ✉️ round button in the header (next to the music pill, `aria-label="Leave a word"`) jumps straight to the "Leave a word" slide from anywhere and focuses the input.
- **End slide**: only "Joyeux DashBirthday <Prénom> !" (EN "Happy DashBirthday <Name>!"), their Slack avatar in a circle with pixel "deal with it" glasses that drop onto the eyes (check the position in a screenshot: eyes ≈ 47% from the top of the avatar crop), spinning rainbow, 💥🔥💯 explosions, rainbow flash, whole screen quaking, confetti bursts looping every 450 ms, epic music, then full-width stacked "Revoir" and "Télécharger" buttons. No explanatory text.
- **Download**: one self-contained HTML (photos inlined as data URLs, messages snapshotted into `window.__SAVED_NOTES`, the ship.js tag replaced, `'</scr' + 'ipt>'` split). Only on the end page.
- **Music UX**: starts on the first click/key anywhere (browsers block autoplay), "🔊 Musique" pill in the header (dark with lime text when on), no focus ring. All header controls (✉️, music, FR/EN, pause/play) share the same 30px height and font size.
- **Layout**: `.slide` padding `96px 28px 72px` + `justify-content: safe center` so tall slides never slide under the header. Photo slides get smaller titles. After building, run an overflow check over every slide in the browser (compare each child's rect with the header bottom and slide bottom).

## 5. Build, verify, deploy

1. Work in a scratch folder that won't be committed (in the dashdoc repo: `.local_shipp_app/<first>-wrapped/`, gitignored), copy the reference, then rewrite content, palette, metaphor, music. Remove unused photos.
2. Edits: small Python patch scripts in `$TMPDIR` that `assert s.count(old) == 1` before replacing, and keep the FR dictionary in sync (load the `const FR = {...}` JSON, update, dump with `</` escaped).
3. Images: `sips -Z 1400 -s format jpeg -s formatOptions 72`.
4. Deploy: `ship deploy . --name <first>-wrapped` (needs the sandbox disabled for TLS). Check `ship list` first so you don't take an existing name.
5. Verify in Chrome after each meaningful change: screenshot key slides, run the overflow check, check no JS errors, check FR and EN. Tell the user to hard-reload (Cmd+Shift+R) since Ship caches.
6. Each turn, say what is live and what you couldn't check (you can't hear the music: say so).

## 6. Messages from colleagues

Find 15–25 people who worked closely with them: Slack channels they're in, Linear/GitHub collaborators, their team, managers, and the people in the photos the user mentions. Draft one short DM each with `slack_send_message_draft` (channel_id = the user's Slack id) in English, linking the site and saying to leave a word on the last page. The user sends them; **never send yourself**. List the ones without a findable Slack account.

When done, offer a one-line Slack announcement (short: "🎉 Happy Dashversary @X! Ton Dashdoc Wrapped 👉 <url> 🔊").
