---
name: product-dashdoc
description: Work on Dashdoc Product (product.dashdoc.com), the opportunity solution tree on top of Harvestr, through its MCP server. Read the tree of Harvestr opportunities; add or rework solutions; make their demos (images, GIFs, videos, or HTML/CSS/JS mockups with mock data); write form cards; build customer forms (blocks, lines, card placement, translations); make invitation links and read customers' answers. Use whenever someone says "product.dashdoc.com", "Dashdoc Product", "opportunity tree", "add a solution for [opportunity]", "make a demo / mockup / maquette of [solution]", "write the cards for [solution]", "make a form on [topic]", "invite [customer] to the form", "what did [customer] answer", "which lines rank first", or wants to change a Harvestr opportunity's state or place from the tree.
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

- **Tree**: follows one Harvestr component. Its **opportunities** are customer problems, read from Harvestr every 5 minutes. Feedback counts are refreshed every 6 hours.
- **Solution**: an idea answering one or more opportunities. It lives only in the app, not in Harvestr. It has a name, a "what it is" summary and an audience (shipper, carrier). In the app it has its own page.
- **Demo**: what the team shows of a solution, internal only. It is an image or GIF, a video (MP4/WebM), or an **HTML mockup**: an `index.html` plus CSS, JS, JSON mock data, SVG, images and fonts, drawn in a frame (1280 × 800 by default).
- **Card**: how customers see a solution in a form: a title, the steps of how it would work for them, one sentence on what it changes. **Mockups** on cards (images, GIFs) are visible to customers.
- **Form** (`questionnaire` in the tools): a list of **blocks**, one page each, then a locked thank-you page. Kinds: text, choice, free text, ranking, follow-up (on lines ranked first), ideas (the cards under lines ranked first).
- **Line**: a problem in a ranking block, in the customer's words, linked to opportunities. When a customer finishes, their ranking goes to Harvestr as feedback on the linked opportunities.
- **Invitation**: a personal link `https://product.dashdoc.com/q/<link>` for one contact, in fr/en/es/nl. Customers don't log in.

## Rules

1. **Read before you write.** Start with `list_trees`, then `get_tree` (opportunities, solutions and their demos) or `get_questionnaire`. Ids come from there; never guess one.
2. **Admin texts in English, customer texts in French.** Solution names, summaries and demo captions are in English. Everything customers see (blocks, lines, cards) is written in French; en/es/nl are translations (`get_translations`, `translate_missing`, `save_translation`). After rewording French texts, tell the user the translations are now out of date.
3. **Lines speak like customers**: a problem they live, in their words, not a feature name ("Je ressaisis les mêmes infos dans plusieurs outils", not "Intégration ERP"). Give examples in `update_line`.
4. **Cards stay short and concrete**: 2–4 steps, one sentence of outcome, no jargon. Each card belongs to a solution. Place it under the lines it answers with `place_card_on_line`, and restrict it with `set_card_visibility` when it only makes sense for some profiles.
5. **Harvestr writes are real.** `create_opportunity`, `set_opportunity_state` and `move_opportunity` change the team's Harvestr right away. Say what you are about to change and get a yes first. The Harvestr API cannot rename or delete: point the user to Harvestr for that.
6. **Never invite a real customer without the user's explicit go.** `create_invitation` only makes the link; it sends nothing. Give the link back to the user. For tests, use a dashdoc.com email and a name starting with "TEST".
7. **Deletes**: confirm with the user before any `delete_*`. A form someone was invited to cannot be deleted: it keeps their answers.
8. **Don't sync for nothing.** Harvestr allows a limited number of API calls a day: use `sync_harvestr` only when the user just changed something in Harvestr and needs it now.
9. **Preview before sending**: after building or changing a form, tell the user to check it with "Preview as a customer" on its page in product.dashdoc.com.

## Making demos

An HTML mockup is the quickest way to show an idea: a realistic screen with fake data, no Figma needed.

1. `get_tree` to find the solution and read its summary, audience and linked opportunities.
2. Write the mockup as plain files: `index.html`, `style.css`, `app.js`, `data/*.json`. No build step, no CDN: everything the page loads must be among its files, with relative paths (`fetch("data/loads.json")` works). Make the mock data look real (carrier names, plates, cities, dates), in the language of the screen being imagined. Follow Dashdoc's look: Inter-like sans-serif, white cards on a light grey background, violet accent `#5b3fd6`.
3. `create_demo` with `kind: "html"`, a short English caption ("What a carrier sees on a load"), the files as `{ path, text }`, and `width`/`height` when the screen isn't 1280 × 800 (390 × 844 for a phone).
4. Fetch the returned `url` to check the page loads. It is public by unguessable id, no sign-in needed. Then give the user the link to the solution's page in product.dashdoc.com.
5. To iterate, use `read_demo_files` to see the current files and `write_demo_files` to replace some and remove others. Untouched files stay. Never recreate a demo to change it.

The page runs sandboxed: scripts work, but there are no cookies, no storage and no access to the app. For an image, GIF or video, send one file in `base64` with `kind: "image"` or `"video"`. Big videos are better uploaded from the solution page ("+ Add a demo"). Order demos with `reorder_demos`: the first one shows first in the tree.

## Common flows

**New form on a topic**
1. `get_tree` to find the opportunities of the topic.
2. `create_questionnaire`, then `add_block` in order: a text (intro), a choice (who they are), a ranking, a follow-up, ideas, a choice (can we call you back).
3. `update_block` each block with the French wording (send the whole block as `get_questionnaire` returns it).
4. `add_line` per problem, `update_line` for examples, `link_line_opportunity` to its opportunities.
5. `place_card_on_line` for the cards that answer each line.
6. `update_questionnaire` for the thank-you page; `translate_missing` per language the customers need.

**Reading answers**
`list_invitations` shows who answered and how far; `get_answer` gives one answer with the form as written now. Summarize by line ranked first, quote the customers' own words, and name which opportunities in Harvestr received the feedback.

## Limits

- Card mockups (what customers see) are uploaded from the card editor in the app. The MCP server can reorder and delete them, not upload them.
- Machine translation needs the app's Anthropic key; without it, `translate_missing` fails and translations are entered with `save_translation`.
