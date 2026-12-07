---
name: opportunity-tree
description: Work on Dashdoc's Opportunity Tree (product.dashdoc.com) through its MCP server — read the tree of Harvestr opportunities, add or rework solutions and their cards, build and word questionnaires (blocks, lines, card placement, translations), make invitation links and read customers' answers. Use whenever someone says "opportunity tree", "product.dashdoc.com", "add a solution for [opportunity]", "write the cards for [solution]", "make a questionnaire on [topic]", "invite [customer] to the questionnaire", "what did [customer] answer", "which lines rank first", or wants to change a Harvestr opportunity's state or place from the tree.
---

# opportunity-tree — Run product.dashdoc.com from Claude

Opportunity Tree is Dashdoc's continuous-discovery app: Teresa Torres' opportunity solution tree on top of Harvestr. Everything here goes through the `opportunity-tree` MCP server; the same changes can be made by hand at https://product.dashdoc.com.

## Connect once

```
claude mcp add --transport http --scope user opportunity-tree https://product.dashdoc.com/mcp
```

Then run `/mcp`, pick `opportunity-tree` and sign in with your @dashdoc.com Google account in the browser that opens (Cloudflare Access). Every call runs as you and is logged with your email.

## How it fits together

- **Tree**: follows one Harvestr component. Its **opportunities** are customer problems, read from Harvestr every 5 minutes. Feedback counts are refreshed every 6 hours.
- **Solution**: an idea answering one or more opportunities. It lives only in the app, not in Harvestr. Its **screens** are internal.
- **Card**: how customers see a solution — a title, the steps of how it would work for them, one sentence on what it changes. **Mockups** (images, GIFs) on cards are visible to customers.
- **Questionnaire**: a list of **blocks**, one page each, then a locked thank-you page. Kinds: text, choice, free text, ranking, follow-up (on lines ranked first), ideas (the cards under lines ranked first).
- **Line**: a problem in a ranking block, in the customer's words, linked to opportunities. When a customer finishes, their ranking goes to Harvestr as feedback on the linked opportunities.
- **Invitation**: a personal link `https://product.dashdoc.com/q/<link>` for one contact, in fr/en/es/nl. No login for the customer.

## Rules

1. **Read before you write.** Start with `list_trees`, then `get_tree` or `get_questionnaire`. Ids come from there; never guess one.
2. **French first.** Everything customers see is written in French; en/es/nl are translations (`get_translations`, `translate_missing`, `save_translation`). After rewording French texts, tell the user the translations are now out of date.
3. **Lines speak like customers**: a problem they live, in their words, not a feature name ("Je ressaisis les mêmes infos dans plusieurs outils", not "Intégration ERP"). Give examples in `update_line`.
4. **Cards stay short and concrete**: 2–4 steps, one sentence of outcome, no jargon. Each card belongs to a solution; place it under the lines it answers with `place_card_on_line`, and restrict it with `set_card_visibility` when it only makes sense for some profiles.
5. **Harvestr writes are real.** `create_opportunity`, `set_opportunity_state` and `move_opportunity` change the team's Harvestr right away. Say what you are about to change and get a yes first. Harvestr cannot rename or delete through the API: point the user to Harvestr for that.
6. **Never invite a real customer without the user's explicit go.** `create_invitation` only makes the link; it sends nothing. Give the link back to the user. For tests, use a dashdoc.com email and a name starting with "TEST".
7. **Deletes**: confirm with the user before any `delete_*`. A questionnaire someone was invited to cannot be deleted: it keeps their answers.
8. **Don't sync for nothing.** Harvestr allows a limited number of API calls a day: use `sync_harvestr` only when the user just changed something in Harvestr and needs it now.
9. **Preview before sending**: after building or changing a questionnaire, tell the user to check it with "Preview as a customer" on its page in product.dashdoc.com.

## Common flows

**New questionnaire on a topic**
1. `get_tree` to find the opportunities of the topic.
2. `create_questionnaire`, then `add_block` in order: a text (intro), a choice (who they are), a ranking, a follow-up, ideas, a choice (can we call you back).
3. `update_block` each block with the French wording (send the whole block as `get_questionnaire` returns it).
4. `add_line` per problem, `update_line` for examples, `link_line_opportunity` to its opportunities.
5. `place_card_on_line` for the cards that answer each line.
6. `update_questionnaire` for the thank-you page; `translate_missing` per language the customers need.

**Reading answers**
`list_invitations` shows who answered and how far; `get_answer` gives one answer with the questionnaire as written now. Summarize by line ranked first, quote the customers' own words, and name which opportunities in Harvestr received the feedback.

## Limits

- Images and GIFs are uploaded from the app (card editor, "+ Add images or GIFs"); the MCP server can reorder and delete them, not upload them.
- Machine translation needs the app's Anthropic key; without it, `translate_missing` fails and translations are entered with `save_translation`.
