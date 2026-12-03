# birthdays

Celebrate a colleague's Dashversary (work anniversary) or farewell with a story site in the style of Spotify Wrapped.

| Skill | What it does |
|-------|--------------|
| `/dashversary-wrapped` | Builds `<first>-wrapped.ship.dashdoc.com`: ~25 tap-through slides with the person's own stats (Linear, GitHub, Slack, Intercom, Notion… depending on their role), chapter pages, team photos, messages from colleagues, a recap card, original synth music per chapter, FR/EN, and a downloadable copy. Each Wrapped gets its own metaphor, palette and music. |

The reference build is `skills/dashversary-wrapped/reference/myriam-example.html` (Myriam Roué's 4th Dashversary, live at https://myriam-wrapped.ship.dashdoc.com).

## Needs

- The `ship` CLI and the `create-ship-site` skill from the dashdoc repo (`ship login` once).
- Connectors as the person's role requires: Linear, Slack, Notion. BigQuery through `ship bq` covers GitHub, Intercom, Harvestr, HubSpot and Planhat.
- Claude in Chrome for photos in the Drive shared folder and for checking the slides.
- Slack DMs to colleagues are created as drafts only: you send them.
