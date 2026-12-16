---
name: product-dashdoc
description: Work on Dashdoc Product (product.dashdoc.com), the opportunity solution tree on top of Harvestr, through its MCP server. Read the tree of Harvestr opportunities; add or rework solutions; make their demos (images, GIFs, videos, or HTML/CSS/JS mockups with mock data); write form cards; build customer forms (blocks, lines, card placement, translations); invite contacts, read their answers and the results. Use whenever someone says "product.dashdoc.com", "Dashdoc Product", "opportunity tree", "add a solution for [opportunity]", "make a demo / mockup / maquette of [solution]", "give the mockup a goal", "let customers try the mockup", "watch the tries / replays", "write the cards for [solution]", "make a form on [topic]", "invite [customer] to the form", "what did [customer] answer", "which lines rank first", "results of the survey", "import these contacts", "who asked for [opportunity]", or wants to change a Harvestr opportunity's state or place from the tree.
---

# product-dashdoc: run product.dashdoc.com from Claude

Dashdoc Product is the team's continuous-discovery app: Teresa Torres' opportunity solution tree on top of Harvestr. Everything here goes through the `product-dashdoc` MCP server, which this plugin installs. The same changes can be made by hand at https://product.dashdoc.com.

## Connect once

Run `/mcp`, pick `product-dashdoc`, and sign in with your @dashdoc.com Google account in the browser that opens (Cloudflare Access). Every call runs as you and is logged with your email.

If the plugin's server doesn't show up, add it by hand:

```
claude mcp add --transport http --scope user product-dashdoc https://product.dashdoc.com/mcp
```

## How it fits together

- **Tree**: follows one Harvestr component. Its **opportunities** are customer problems, read from Harvestr every 5 minutes. Feedback is refreshed every 6 hours. An opportunity's `score` is the sum of its Harvestr feedback weights, its sub-opportunities' included.
- **Persona** (`askedBy` in `get_tree`): who asked, from the Harvestr segments named after the tree ("Community: Broker" for the Community tree). Each opportunity has its score per persona; `none` is feedback from people in none of them. Someone in two segments counts in both, so the figures can add up to more than the score.
- **Solution**: an idea answering one or more opportunities. It lives only in the app, not in Harvestr. It has a name, a "what it is" summary and a status: active, paused, or merge (to merge into another). In the app it has its own page, and the Journey tab lays solutions out along the customer's day, by persona. A solution has no persona of its own: who it is for comes from who asked for its opportunities.
- **Demo**: what the team shows of a solution, internal only. It is an image or GIF, a video (MP4/WebM), or an **HTML mockup**: an `index.html` plus CSS, JS, JSON mock data, SVG, images and fonts, drawn in a frame (1280 × 800 by default).
- **Card**: how customers see a solution in a form: a title, three steps of how it would work for them, one sentence on what it changes. **Mockups** on cards (images, GIFs) are visible to customers.
- **Form** (`questionnaire` in the tools): a list of **blocks**, one page each by default, then a locked thank-you page. Kinds: text, choice, free text, ranking, most / least (`best_worst`), follow-up (on lines ranked first), ideas (the cards under lines ranked first).
- **Line**: a problem in a ranking or most / least block, in the customer's words, linked to opportunities. When an invited customer finishes, the lines they ranked as priorities go to Harvestr as feedback on the linked opportunities.
- **Most / least block**: shows its lines four at a time; customers pick the one at each end. Easier than ranking when there are 12 lines or more. A second one asks another question about the same rounds ("how well do you handle it today?"). Its answers reach Harvestr in the message, but add **no feedback** to opportunities.
- **Invitation**: a personal link `https://product.dashdoc.com/q/<link>` for one contact, in fr/en/es/nl. Customers don't log in.
- **Shared link**: with `shareable: true` on the form (off by default), whoever finishes gets a link to pass on. Answers that come through it stay in the app, never in Harvestr: who they are is only what they typed.

## Rules

1. **Read before you write.** Start with `list_trees`, then `get_tree` (opportunities, solutions and their demos) or `get_questionnaire`. Ids come from there; never guess one.
2. **Admin texts in English, customer texts in French.** Solution names, summaries and demo captions are in English. Everything customers see (blocks, lines, cards) is written in French; en/es/nl are translations (`get_translations`, `translate_missing`, `save_translation`). After rewording French texts, tell the user the translations are now out of date.
3. **Lines speak like customers**: a problem they live, in their words, not a feature name ("Je ressaisis les mêmes infos dans plusieurs outils", not "Intégration ERP"). Give examples in `update_line`.
4. **Cards stay short and concrete**: exactly 3 steps (the app refuses any other number), one sentence of outcome, no jargon. Each card belongs to a solution. Place it under the lines it answers with `place_card_on_line`, and restrict it with `set_card_visibility` when it only makes sense for some profiles; `set_line_visibility` does the same for a line. The choice they depend on comes earlier in the form.
5. **Harvestr writes are real.** `create_opportunity`, `set_opportunity_state` and `move_opportunity` change the team's Harvestr right away. Say what you are about to change and get a yes first. The Harvestr API cannot rename or delete: point the user to Harvestr for that.
6. **Never invite a real customer without the user's explicit go.** `create_invitation` and `create_invitations` (a whole list) only make links; they send nothing. Give the links back to the user. For tests, use a dashdoc.com email and a name starting with "TEST".
7. **Deletes**: confirm with the user before any `delete_*`. A form someone was invited to cannot be deleted: it keeps their answers.
8. **Don't sync for nothing.** Harvestr allows a limited number of API calls a day: use `sync_harvestr` only when the user just changed something in Harvestr and needs it now.
9. **Preview before sending**: after building or changing a form, tell the user to check it with "Preview as a customer" on its page in product.dashdoc.com.

## Making demos

An HTML mockup is the quickest way to show an idea: a realistic screen with fake data, no Figma needed.

1. `get_tree` to find the solution and read its summary, its linked opportunities and who asked for them (`askedBy`).
2. Write the mockup as plain files: `index.html`, `style.css`, `app.js`, `data/*.json`. No build step, no CDN: everything the page loads must be among its files, with relative paths (`fetch("data/loads.json")` works). Make the mock data look real (carrier names, plates, cities, dates), in the language of the screen being imagined. Follow Dashdoc's look: Inter-like sans-serif, white cards on a light grey background, Dashdoc blue `#355EF4` as the accent (`#EDF1FF` for light backgrounds, `#223473` for dark), never violet.
3. `create_demo` with `kind: "html"`, a short English caption ("What a carrier sees on a load"), the files as `{ path, text }`, and `width`/`height` when the screen isn't 1280 × 800 (390 × 844 for a phone).
4. Fetch the returned `url` to check the page loads. It is public by unguessable id, no sign-in needed. Then give the user the link to the solution's page in product.dashdoc.com.
5. To iterate, use `read_demo_files` to see the current files and `write_demo_files` to replace some and remove others. Untouched files stay. Never recreate a demo to change it.

The page runs sandboxed: scripts work, but there are no cookies, no storage and no access to the app. For an image, GIF or video, send one file in `base64` with `kind: "image"` or `"video"`. Big videos are better uploaded from the solution page ("+ Add a demo"). Order demos with `reorder_demos`: the first one shows first in the tree.

## Goals and customer tries

An HTML mockup with a **goal** becomes a test: people press Start, and the try is recorded (replay), measured (clicks, scrolls, inputs, time) and marked as reaching the goal or not.

- `set_demo_goal` sets the goal and optional **steps**. The goal is what customers read: write it in French as a situation and a problem ("Julie, à la réception, vous a appelé trois fois ce matin pour savoir où en est sa livraison. Faites en sorte qu'elle n'ait plus à vous appeler."), never the path to follow. Steps are milestones only the team sees, in the replay with the moment each was reached; tag each with the hypothesis it gives evidence on (`H2 · Ticked the SMS channel`).
- In the mockup, call `demo.step(N)` where milestone N happens and `demo.goal()` on the outcome that solves the problem, from the page's own script (or `data-step="N"` / `data-goal` on a clicked element, when one click is the outcome). Several paths may reach the goal; leave credible wrong ones.
- A customer's try opens the mockup with `?lang=fr|en|es|nl`: read it to show the mockup's own texts in their language. The goal and caption are translated like other form texts; steps are not.
- Customers try it from the card of its solution in a form ("Try the mockup", on cards whose solution has a mockup with a goal). Their tries are tied to their invitation.
- Results: the form's Answers tab shows each answer with the replay of the contact's tries beside it; `list_demo_runs` lists every try of a demo (runner, goal reached, actions, recording).

For a mockup that tests an idea and its hypotheses (wireframe, scenarios, glossary terms, four languages, moderated and unmoderated), use the `idea-proto` skill of the community-discovery plugin: it builds the page and publishes it here.

## Common flows

**New form on a topic**
1. `get_tree` to find the opportunities of the topic.
2. `create_questionnaire`, then `add_block` in order: a text (intro), a choice (who they are), a ranking, a follow-up, ideas, a choice (can we call you back).
3. `update_block` each block with the French wording (send the whole block as `get_questionnaire` returns it).
4. `add_line` per problem, `update_line` for examples, `link_line_opportunity` to its opportunities.
5. `place_card_on_line` for the cards that answer each line.
6. `update_questionnaire` for the thank-you page; `translate_missing` per language the customers need.

**New most / least survey** (compare many problems, find the ones that matter and are badly handled)
1. `create_questionnaire`, then `add_block`: a text (intro), a choice (the persona), a text, a `best_worst` (how much it matters), a text saying the question changes, a second `best_worst` (how badly it is handled today).
2. On the text before the first `best_worst`, `showsExample: true` shows customers how to answer it, step by step.
3. `add_line` on the **first** `best_worst` only: the second one asks about the same lines (`linesBlockId`). Then `link_line_opportunity` and, for lines only some personas live, `set_line_visibility`.
4. Word both questions so their "most" ends point the same way (matters most, handled worst): the results then bring out the problems high on both.
5. Follow-up and ideas blocks need a ranking; they don't work on a most / least block.

**Inviting a list**
1. Show the user the contacts, the language of each and how many there are; get an explicit go.
2. `create_invitations`, up to 1000 at a time. Only the email is required: send `""` for an unknown name or company, the form asks for it. Contacts already invited are skipped.
3. `list_invitations` gives each link. For a spreadsheet or an emailing tool, the Answers tab has "Export the links".

**Shorter forms**, with optional fields of `update_block`
- `samePage: true` puts a text, choice or free text under the block before it, on the same page: group quick questions.
- `visibleFor: {blockId, optionIds}` shows a block only to who gave one of these answers to an earlier choice: skip what doesn't concern them.
- `movesOn: true` on a single-answer choice goes to the next page once an answer is picked; `stacked: true` puts one option per line.

**Reading the results of a most / least survey**
`get_results` scores each line from -100 to 100 on both questions; `standsOut` marks the lines above zero on both, to solve first. Compare personas with `chose` (an option of the choice block), and our invitations with shared links with `cameFrom`. Always give the number of finished answers, and under 10 say the order can't be trusted yet.

**Reading answers**
`list_invitations` shows who answered and how far; `get_answer` gives one answer with the form as written now. For a ranking form, summarize by line ranked first; for a most / least one, start from `get_results`. Quote the customers' own words, and name which opportunities in Harvestr received the feedback (none for most / least blocks and shared links).

## Limits

- Card mockups (what customers see) are uploaded from the card editor in the app. The MCP server can reorder and delete them, not upload them; `set_card_mockup_language` says which language the text in one is.
- The order of the Journey tab's steps can't be changed from here.
- Machine translation needs the app's Anthropic key; without it, `translate_missing` fails and translations are entered with `save_translation`.
