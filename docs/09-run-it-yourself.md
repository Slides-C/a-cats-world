# 9. Run your own town

## Locally

```bash
git clone <this repo>
cd a-cats-world/src/server
CATTOWN_DATA=/tmp/cattown-data CATTOWN_PORT=8080 python3 cattown.py
```

Open `http://localhost:8080`. Python 3.10 or newer is enough; the town server needs no packages.

Without an API key the cats follow their routines but stay quiet. To give them brains, set one provider key and a small cap, for example:

```bash
export CATTOWN_GEMINI_API_KEY=...        # or XAI_API_KEY=...
export CATTOWN_ALL_GEMINI=1              # every cat on Gemini
export CATTOWN_DAILY_CAP_USD=2           # hard daily stop
```

All settings are listed by name in `.env.example`. Start with a low cap: every decision is a real API call.

## Useful switches

- `CATTOWN_RATE`: world minutes per real second (higher = faster days).
- `CATTOWN_CAT_BRAINS`, `CATTOWN_CAT_MODELS`, `CATTOWN_SIDE_BRAINS`: per-cat and per-job model routing.
- `CATTOWN_CAT_CAPS_USD`: per-cat budget slices.
- `CATTOWN_KILL=1` or a `KILL` file in the data folder: stop all AI calls.
- `CATTOWN_RESEARCH=0`: turn off web research.

## On a server

See [deploy/README.md](../deploy/README.md): one systemd unit, an environment file outside the code folder, and an HTTPS reverse proxy.

## Extending it

- Give Monocle a practice desk: implement the interface in `src/server/paper_desk.py` and attach it with `world.desk = YourDesk()` in `cattown.py` ([details](10-paper-desk-plugin.md)).
- Add a real-job helper, a posting helper or a team layer the same way: the engine looks for `world.realjobs`, `world.marketer` and `world.team` and skips those features when they are not set.
- Keep the guardrails: a human approves money, accounts and sign-ups.
