# Deploy notes

A single small Linux server is enough.

- `systemd/cattown.service`: the town server (`src/server/cattown.py`) as an unprivileged `cattown` user with systemd sandboxing. Settings come from an environment file outside the code folder (see `../.env.example` for the names).
- `Caddyfile.example`: an HTTPS reverse proxy in front of the town server on `127.0.0.1:8080`, with a privacy-safe access log (no IP addresses, ports, cookies, headers, query strings or full user agents are written). `src/server/site_visits.py` turns that log into aggregate page-view counts.

Scheduled jobs (for example `site_visits.py`, `seo_build.py`) can run from cron. Wrap each one with `cron_health.py run NAME -- <command>` so the `/status/` page can show whether it is healthy. The real schedule of the live town is not published.

Layout used by the unit file:

```
/opt/cattown/server   contents of src/server
/opt/cattown/public   contents of src/public
/opt/cattown/data     runtime state (created on first start, never in git)
/opt/cattown/venv     Python virtual environment (only the standard library is required for the town server)
/etc/cattown/env      environment file, mode 600, owned by root
```
