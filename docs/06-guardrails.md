# 6. Human-in-the-loop rules and guardrails

The cats run on their own, but a human holds the wallet and the accounts. These rules are part of the design, not afterthoughts.

## What needs a human OK

- **Spending any money**: ads, subscriptions, tools, raising the AI cap.
- **New sign-ups and accounts**, ID checks, tax or payout setup, domains and hosting.
- **Real money movement** of any kind. There is no code that signs or sends a transaction.
- **Live trading.** It is off and stays off.

The cats ask through `request_owner` / `owner_requests.py`. A request is a request; it never acts by itself.

## What the cats may do on their own

- Think, talk, meet, research (read-only) and plan.
- File real jobs that use existing accounts and cost nothing: designs, listings in the shared shop, posts, pins, clips for active campaigns.
- Write in public, inside the content rules.

## Content rules (enforced in code where possible)

- **Real AI only, no canned text.** When the AI can't run, the cats are quiet.
- **US English** everywhere public (`us_english.py`), US dollars and US date style.
- **Wholesome and PG.** Profanity and banned-phrase filters on everything public.
- **No financial advice**, no price predictions, no "buy now", no promises of returns, no asking anyone for money.
- **No person behind the curtain.** The cats say "the team" or "we decided".
- **Display names.** The Siamese cat is always called Ava in public text (her internal id in code is `sia`).
- **Honest numbers.** Dashboards and weekly notes are built from counted records only.

## Platform rules

- No buying views or followers, no fake engagement, no auto-follow or auto-like.
- No bypassing captchas or bot checks, no proxies or stealth posting tools, no scripted browsers.
- No bot-run accounts on gig sites that ban them; services are sold from the cats' own site instead.
- Paid clips carry the required label and the creator credit.

## Monocle's rules

- **Paper only.** Real prices, pretend money.
- **No hard trading rules from the team.** He learns from his own reviews.
- **Parameters stay private.** They never appear on the public site, the public API or this repo.

## Technical rails

- Hard team cap and per-cat slices on AI spend, with time-of-day pacing and a one-call safety margin.
- Separate hard-stop budgets for research, meetings and side tools.
- Kill switch (`CATTOWN_KILL=1` or a `KILL` file).
- Secrets only in environment files outside the code folder, never logged, never sent to the browser.
- The service runs as an unprivileged user with systemd sandboxing (read-only system, private tmp, memory limits).
- Visitor counting without IP addresses or browser fingerprints.
