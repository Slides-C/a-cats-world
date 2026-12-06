# 10. Monocle's paper desk plug-in

Monocle's job is to learn technical analysis with paper money and write honest reviews. In the live town that is handled by a private "paper desk": market data, practice orders, costs, reviews and the private notes he learns from. None of that is in this repository.

Instead, the town engine talks to a desk object through a small interface. The public edition ships `src/server/paper_desk.py`, a no-op desk, so the town runs without it and Monocle simply studies.

## The interface

`cattown.py` attaches the desk with `world.desk = PaperDesk()`. The world calls these methods:

| Method | Called when | Returns |
|---|---|---|
| `options(world, cid)` | building a cat's list of valid actions | extra actions for this cat (a dict of action name to description) |
| `handles(action)` | a cat picked an action | `True` if the desk owns this action |
| `setup(world, cid, cat, action, decision)` | starting a desk action | `None` to go ahead, or an error string |
| `tick(world)` | every simulation tick | nothing |
| `apply_scan(world, cid, decision, err)` | a background desk call to the AI came back | nothing |
| `review(world, lesson, src)` | Monocle finished a review; `lesson` is his AI-written lesson | nothing |
| `observe(world, cid)` | building what a cat can see | extra observation fields (a dict) |
| `public(world)` | `/api/monocle` and Monocle's card | plain-English notes only (a dict) |

## Rules any desk must follow

- **Paper only.** No exchange keys, no wallets, no real orders.
- **Monocle decides.** The desk supplies data and computes stats in code; Monocle's own AI makes the calls and writes the reviews.
- **Nothing private leaks.** `public()` returns plain-English notes. Sizes, entries, thresholds and rule names stay on the server.
- **Budgets apply.** Desk AI calls go through the same brain, so they count against Monocle's slice and the team cap.
