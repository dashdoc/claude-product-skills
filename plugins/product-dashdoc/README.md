# product-dashdoc

Run [product.dashdoc.com](https://product.dashdoc.com) (Dashdoc Product, the opportunity solution tree on top of Harvestr) from Claude.

| Skill | What it does |
|-------|--------------|
| `/product-dashdoc` | Reads the tree of Harvestr opportunities and works on solutions: their demos (images, GIFs, videos, or HTML/CSS/JS mockups with mock data, written by Claude), form cards, customer forms, translations, invitations (one or a whole list), answers and results. It can also change an opportunity's state or place in Harvestr, after you say yes. |

The plugin installs the `product-dashdoc` MCP server (`https://product.dashdoc.com/mcp`, 55 tools).

## Needs

- A @dashdoc.com Google account. After installing, run `/mcp`, pick `product-dashdoc` and sign in (Cloudflare Access). Every call runs as you and is logged with your email.
- Nothing else: no API key, no local setup.
