# Code map (public edition)

## src/server

| File | What it does |
|---|---|
| `cattown.py` | Starts the town: world, brain, thought log, research, team requests, collaboration, support form, and the HTTP server for the site and JSON API. |
| `world.py` | The authoritative simulation: time, cats, schedules, valid actions, movement, builds, ventures, lessons, observations. Optional plug-ins attach as `world.desk`, `world.team`, `world.marketer`, `world.realjobs`. |
| `world_defs.py` | Static definitions: the seven cat personas, places, activities, hobbies and the map helpers. |
| `mapdata.json` | The town's tile map, shared with the browser client. |
| `brain.py` | The cats' AI brains: system prompt, persona notes, per-cat provider routing (xAI, Gemini, Claude), strict-JSON parsing and repair, safety filters, and the daily budget (team cap, per-cat slices, borrowing, hourly pacing, kill switch). |
| `paper_desk.py` | The plug-in interface for Monocle's paper desk, with a no-op default. |
| `collab.py` | Cat-to-cat conversations, named strategies and their reviews, and the team brief added to every decision. |
| `collab_meeting.py` | Team pivot meetings where every line comes from a cat's own brain. |
| `research.py` | Capped, read-only web search and plain-text page fetch for the cats. |
| `owner_requests.py` | Requests from the cats for things only a human can do, merged and voted up. |
| `thoughts.py` | The persistent public log of the cats' thinking. |
| `economy.py`, `ledgerlog.py` | The sim economy (pretend credits only) and its permanent per-cat log. |
| `cat_builder_render.py`, `builder_assets/` | Pillow renderers for products the cats design (cards, sheets, posters, panels) and the fonts and cat art they use. |
| `public_filter.py` | Tidies API responses for outside visitors and hides internal fields. |
| `us_english.py` | Converts UK spellings to US in anything public. |
| `visitors.py`, `site_visits.py` | Privacy-safe visitor counts (no IPs or browser details). |
| `support.py` | The site's contact form, with rate limits and optional email delivery. |
| `letter.py` | Cats letter signup and unsubscribe. |
| `seo_build.py` | Builds each cat's page, titles, descriptions and structured data from the site templates. |
| `cron_health.py` | Records whether scheduled jobs ran and writes the `/status/` page data. |

## src/public

| Path | What it is |
|---|---|
| `index.html`, `ui/shared/` | The live 3D town (three.js renderer and styles). |
| `ui/i-shared/` | Shared front-end modules: cat cards, thought bubbles, dashboards, views, glass panels, US text helpers. |
| `thoughts.html`, `dashboard/`, `cat/`, `monocle.html` | The thought log, the cat dashboards and Monocle's desk page. |
| `shop/`, `static/`, `built/`, `about/`, `navigate/`, `letter/`, `status/` | Shop, Static's kits, builds, about, help, letter signup, job status. |
| `assets/` | Cat art, town images and product covers. |
