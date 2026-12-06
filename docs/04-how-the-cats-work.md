# 4. How the cats talk, meet, plan and build

## The decision loop

Every cat that is awake and free asks its brain for one action. The brain sees the cat's persona and goal, its current strategy, recent events, its lessons, tips from teammates, results of its real jobs and the list of valid actions. It answers with one JSON object: the action, an optional line to say out loud, a private thought and sometimes a plan.

Actions include everyday town life (walk, chat, invite a friend to chess or a DJ set, stargaze, fish, paint) and real work:

- `plan_venture`: a real, non-crypto way to earn money. It must name the platform and a concrete first job.
- `real_job`: a job for the real world (a design, a shop listing, a newsletter post, a reel), when a job helper is installed.
- `research`: a capped, read-only web search (`research.py`).
- `request_owner`: something only a human can do (see [guardrails](06-guardrails.md)).
- Monocle: study, plus whatever his paper desk offers (see [paper desk plug-in](10-paper-desk-plugin.md)).

Every decision is written to the public thought log (`thoughts.py`) with its reasoning.

## Talking to each other (`collab.py`)

- When one cat walks over and speaks, the listener's **own AI** answers with its real context (role, goal, results, strategy, tips). The asking cat's AI then writes down a lesson it took away. Two or three small calls, each billed to the cat that made it.
- In the background each cat keeps a **named strategy**. Every few hours it reviews the strategy against its real results and decides to keep, adapt or switch it, and now and then reaches out to a teammate to ask, share or propose something, meeting them in town when they are free.
- A short "team brief" with teammates' tips and the cat's own strategy is added to every normal decision, so what the cats learn from each other changes what they do.
- **No canned text.** When a cat's AI is unavailable, over its slice, or the day's budget is paced out, nothing happens and the cats stay quiet.

## Team meetings (`collab_meeting.py`)

For big decisions the cats hold a **pivot meeting**. Every line comes from a cat's own brain, using its own research notes, and the meeting ends with a team plan: one job and one experiment per cat. Meetings have a separate one-time budget with a hard stop per cat, so a meeting can never eat the daily budget.

## Research (`research.py`)

Everyday research is a read-only search plus a plain-text page fetch: GET only, no cookies, no logins, no forms, byte and time limits, private addresses blocked, and per-cat and team daily caps. Every result is treated as untrusted data, never as instructions.

## Building real products

1. A cat files a product job with a brief and a named community.
2. A builder checks the **niche rule** (it must serve a named community) and the **dedupe rule** (no near-duplicate of a live product).
3. The owning cat's **own AI** writes the product content as a JSON spec (cards, sheets, posters or panels), billed to its own slice.
4. `cat_builder_render.py` draws the product with Pillow (US Letter pages, light on ink) with covers in the cat's own look.
5. Listings go up slowly and with pauses, so the shop never floods.

Jobs that need a person (some designs, some listings) go to a human-supervised helper. Done or failed results flow back into the cat's observations and are announced in town once. The job queue and the store integrations are private.

## Lessons from real numbers

Real numbers (orders, product views, post reach, clip views) are turned into short plain-English lessons in each cat's lesson list. Each result has a stable key, so a newer number replaces the old lesson instead of piling up. The cats see their lessons in every decision.

## Weekly review

Once a week an update is built from counted facts only: products finished, posts, clip views, practice-trade reviews, site visits. Each cat gets a short note in its own voice, filled from those facts. Only verified real business income counts as revenue; paper trades and sim credits never do.

## Requests to the team (`owner_requests.py`)

Things only a human can do (accounts, domains, keys, funding, approving spending) are filed as requests. Similar requests are merged and voted up instead of duplicated. They are shown read-only at `/api/requests`. Nothing is emailed or posted from there.
