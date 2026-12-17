---
name: idea-proto
description: Turn a Community idea frame (FigJam, hypotheses H1–H8, rules, open questions) into ONE clickable HTML wireframe prototype to test with users — fixed layout (title, EN/FR/ES/NL switch, hideable staff panel with all questions, user-journey bar at the bottom), wireframe screens with test controls and hypothesis highlighting, official glossary terms, realistic fictional data per market. The same page runs two ways: in a moderated interview (staff panel, "Show on screen") and as an unmoderated, recorded customer try on product.dashdoc.com (goal set as a problem, milestones tagged with hypotheses, replay of every try next to the customer's answer). Use when the PM says "prototype this idea", "illustrate the idea", "idea-proto", "build a prototype for the idea frame", "wireframe for the interview", "let customers try the idea", "put the prototype on product.dashdoc.com", or after idea-frame when the idea needs to be shown to users. Shows the plan first; writes local files, and to product.dashdoc.com only after the PM's go; never writes to Figma, Notion or Harvestr.
---

# idea-proto — From an idea frame to a prototype to test with users

Starting point: `template.html` next to this file. **The layout and the engine never change per idea.** Only the marked `>>> IDEA-SPECIFIC <<<` blocks are filled in.

Goal of a prototype: test the **idea and its hypotheses**, not the interface. A comment about the position or colour of a button has no value. Everything below serves that.

Two ways to run the same page, decided in the plan:

| | Moderated interview | Customer try on product.dashdoc.com |
|---|---|---|
| Who drives | The facilitator, live | The customer alone, from their form link |
| What they read first | The intro card | The goal: a situation and a problem (set in the app) |
| Staff panel, banner, intro | Shown (hide the panel before they look) | Hidden: the page sees `?lang=` |
| Evidence | The facilitator's notes | Recording, replay, clicks, inputs, time, goal reached, milestones (each tagged with its hypothesis) |
| Scale | A few calls | Every customer the form is sent to |

They complement each other: moderated to hear *why*, unmoderated to see *what people do* without help, at scale.

## Step 1 — Read the idea

1. Read the FigJam idea frame (`get_figjam`, file key + node id from the PM or from the idea-frame output): idea, journey logigram, hypotheses (H-numbers), rules, open questions, backtest, evidence. Find the parent Harvestr discovery link (`list_harvestr_discoveries`) for the staff panel.
2. **Hypothesis numbers belong to the discovery, never invent one.** Questions about details of the prototype are tagged `Detail`; rules and open questions from the frame keep their `Rule` / `Open` tag.
3. Pick the user journey step where the idea lives and its **touchpoints** (for example: A = from a list, B = inside one item). The prototype must say where in the journey it sits. **If the idea involves two personas** (e.g. the person who posts a load and the carrier who receives it), write one journey per persona; each has its own steps and touchpoints, and its own screens.

## Step 2 — Plan, then confirm (always)

Show the PM, in one short table: the screens (max 3 to 4), the test controls, which hypothesis each element carries, the questions (one or two per hypothesis), the 2 to 3 scenarios to play with (rich / forgotten / thin data), and the list of **new terms under test**. For a customer try, add: the **goal** (in French, a situation and a problem), the **milestones** with their hypothesis tag, what counts as reaching the goal, and which form and line the card goes under. Wait for the go. Nothing is written before it.

## Step 3 — Terminology (existing terms = official; new terms = tested)

- Existing concepts use **the Dashdoc glossary** in every language (order, partner, tariff grid, subcontract, declined, navigation labels…). Only genuinely new terms are under test, and they are listed in the staff panel (`newTerms`).
- Fetch the glossary exactly as `shaping-terminology` Step 1 does (Prismy, token from `PRISMY_API_TOKEN`). **If the fetch is blocked** (a repo hook refuses commands that read the dotenv file, and the token may not be exported): do not work around the hook. Fall back to the product locale files (`frontends/packages/i18n/locales/*.ts` in the dashdoc repo, check the branch is not far behind `origin/dev`), say so to the PM, and ask them to run the fetch themselves or export the token.
- French→English traps: *donneur d'ordre* → shipper, *ordre de transport* → order.

## Step 4 — Build from the template

Copy `template.html` to a local `prototypes/<area>-<slug>.html` (any folder the PM prefers) and fill in only the marked blocks.

### Layout (fixed, identical for every prototype)
| Zone | What |
|---|---|
| Top banner | Title and subtitle, language switch (EN FR ES NL), "Staff panel" button. Nothing else: links are for staff. |
| Intro (before the prototype) | Cream card: Context, The idea we test, "Read this first" box (wireframe disclaimer), Start button. The "read first" is above the prototype, never at the bottom. |
| Staff panel (left) | Hideable, own scroll (the canvas does not scroll with it). Badge "STAFF ONLY · NOT THE PRODUCT", FigJam + Harvestr links, **all** questions listed (tag, question in the interviewee's language, hypothesis in English, "Show on screen" button), "New terms under test" fold-out. Hide it before the interviewee looks. Present on the intro too. |
| Screen (right) | The product, drawn as a wireframe (below). |
| Journey bar (bottom) | Fixed at the bottom, always visible, also on the intro. Steps of the journey, current step dark, touchpoints under the step where the idea lives with the current one outlined. It **moves with the clicks** (`journeyAt()`). With several personas (`UI[lang].personas`), a **Persona switch** sits in the bar: switching jumps to the start of that journey, the stage label names the persona, and a cream `tb()` test button jumps across personas at the moment the flow crosses (one load followed from one side to the other). A single persona hides the switch. Every question's `go` names its persona. |

### Visual convention (the one rule that matters)
- **Cream background + monospace + dashed border = prototype mechanics** (intro, staff panel, journey bar, test controls). **White + grayscale = the product screen.**
- The screen is a wireframe on purpose: grayscale only, one box style and one button style for every control, no brand colours, no icons beyond a crossed-box placeholder for logos, no polish. Say it in the intro.

### Screens and navigation
- Fake app frame (window bar, left nav with official labels in the market's language, current item outlined, main area).
- Pattern: **list → detail → outcome**. A breadcrumb link at the top of detail (`← Orders to subcontract`). The primary action leads to an outcome box that says the existing flow takes over (outside this test). Any existing screen not built (open a grid, show all) only toasts "Opens X (existing screen)".
- Provide **2 to 3 scenarios** to play with: rich history, a case that exercises the surprising hypothesis (the forgotten one), a thin-data case that exercises the rule. Switching scenario = opening another item from the list.
- Data: realistic but **fictional**, per market (plausible company names, local places, local goods, messages written the way the market writes them). Never "Carrier X". Say in the intro that figures are made up. Numbers are shared across languages; names, places and messages follow the market.

### Test controls and hypothesis highlighting
- A variant or option the interviewee can play with (3 / 6 / 12 months, hint on/off) is a **test control inside the screen**, built with `tc(tag,label,options,current,attr)`: cream + dashed + mono, and **tagged with its hypothesis**. Never in the staff panel when it makes sense on the screen.
- **Every screen element that carries a hypothesis gets `data-h="H1"`.** "Show on screen" in the panel navigates to the right state (`go`) and sets `go.hl`: all `[data-h]` elements of that tag get a dashed outline and a floating tag. The highlight exists **only while the staff panel is open**, so hiding the panel gives the interviewee a clean screen.
- A hypothesis with no screen (asked as a story, e.g. frequency of a past mistake) has `go:null`.

### Survey (questions)
- All questions visible at once in the panel, compact. One or two per hypothesis, in order of the journey.
- **Questions are in the interviewee's language** (less cognitive load); the hypothesis text stays in English as in the FigJam. Every question needs all four translations (the check fails on a missing one).
- Staff chrome (button labels, tags) stays in English.
- **No notes in the page.** A textarea is lost on refresh and a notes feature adds confusion. The facilitator takes notes in their own tool (the Notion interview page).

### Customer try (only if the plan has one)
- Fill `MILESTONES`: what the team wants to see people do, in order, each starting with its tag (`H2 · Ticked the SMS channel`). Customers never see them; the team reads them in the replay, with the moment each was reached.
- Call `mark(n)` where milestone n happens and `reach()` on the **outcome** that solves the problem, wherever it happens. Several paths may reach it; a wrong path simply does not. Do not put `reach()` on the one obvious button.
- Leave room to go wrong: credible alternatives (call the driver, open documents) that toast or lead nowhere. What people try first is evidence too.
- Inputs are welcome (typing a name, a phone number): they are counted, and masked in the recording.
- Test controls stay staff-only: in customer mode, fix them to the variant under test.

## Step 5 — Verify

```bash
node <skill folder>/check.js <prototype>.html            # staff page: every language, intro, every "Show on screen" state
node <skill folder>/check.js <prototype>.html "?lang=nl"  # customer try, as product.dashdoc.com opens it
```
Renders all languages, the intro and every "Show on screen" state headlessly; flags `undefined`, `NaN`, missing translations, milestones without a hypothesis tag, a `mark(n)` with no milestone and a page with no `reach()`. It is **not** a visual check: say honestly that the page has not been seen in a browser unless it has (the Browser pane cannot drive local files and a local web server may be refused; do not work around it). Ask the PM to open it and check: fixed journey bar, panel scroll, highlight, hide/show.

## Step 6 — Publish on product.dashdoc.com (after the PM's go)

Needs the `product-dashdoc` plugin (its MCP server; `/mcp` to sign in). Read its skill first: rules on Harvestr writes and invitations apply.

1. `list_trees`, `get_tree`: find the solution the idea answers (or `create_solution`, English name and summary, linked to its opportunities).
2. `create_demo` with `kind: "html"`, the prototype as `index.html` (`{ path, text }`), an English caption. The returned `url` is public by unguessable id: it is also the link to open in a moderated call (no local file, no server to run).
3. `set_demo_goal`: the **goal in French**, as a situation and a problem in the customer's words ("Julie, à la réception, vous a appelé trois fois ce matin pour savoir où en est sa livraison. Faites en sorte qu'elle n'ait plus à vous appeler."), never the path ("Cliquez sur Partager"). The **steps** are `MILESTONES`, same order. Translate the goal with `save_translation` (or `translate_missing`); steps are never translated.
4. A card for the solution (`create_card`, French), placed under the form line it answers (`place_card_on_line`): customers who rank that line first get "Try the mockup" on the card.
5. Check it as a customer: "Preview as a customer" on the form page, in each language. Iterate with `write_demo_files`, never recreate the demo.
6. Invitations only with the PM's explicit go (`create_invitation` makes the link, sends nothing).

Reading results: the form's **Answers** tab shows each contact's answer with the replay of their tries beside it (goal reached or not, milestones with their time). `list_demo_runs` gives every try of a demo; summarise per hypothesis: how many reached each of its milestones, and how many reached the goal.

## Step 7 — Hand-off

- Tell the PM what exists, what was not verified, which terms come from locale files rather than the glossary, and which FR/ES/NL wording of new terms is draft. For a customer try: the solution and form links on product.dashdoc.com, the goal and milestones as set, and the test invitation if one was made.
- One line in the weekly file work log (rewrite in place, never append).
- Nothing committed. Offer, never do on its own: the prototype link and questions on the Notion interview page (`itw-page-prep`, confirmed first), a `/sync-product-skills` run when this skill changes.

## Mistakes already made (do not repeat)
- No journey context: the prototype must say where in the journey it sits, and show it moving.
- One journey for an idea with two personas: the other side's screen was a touchpoint of a single journey instead of its own journey.
- Mixing facilitator notes and the screen in one visual language.
- Mock-up colours and polished buttons (the test then drifts to the visuals).
- Placeholder data ("Transports X").
- "Read this first" at the bottom, context hidden behind the prototype.
- English-only text, so no terminology test with the other markets.
- Invented terms for existing concepts (colaborador, orden, price grid) instead of the glossary.
- An invented hypothesis number (H9).
- A notes textarea that loses everything on refresh.
- Links and survey in the top banner, visible to the interviewee.
- A customer-try goal that gives the path ("Share the tracking with Julie by SMS, valid until delivery"): it tests reading, not the idea.
- `reach()` on one button whatever was filled in: a wrong try then counts as a success.
- A polished, coloured mockup for a customer try: product.dashdoc.com's generic demo look (Dashdoc blue accent) is for team demos; an idea test stays a wireframe.
