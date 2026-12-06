"""Monocle's paper-trading desk: the plug-in interface.

The production town runs Monocle's private paper-trading desk behind this interface. It is not part of the
public repo: his market data, strategies, sizing, review statistics and parameters are his own "edge" and stay private.

What the desk does in production (plain English, no numbers or rules):
  * reads real public market prices,
  * lets Monocle place PRACTICE trades with pretend money, with realistic fees and slippage,
  * closes them and keeps a paper book,
  * computes the stats of each batch of closed trades in code, so Monocle's own AI can write a real review and lesson,
  * shows only plain-English decisions, results and reviews on the public site.
Live trading is not part of the project and is off.

This default desk does nothing, so the town runs normally and Monocle simply studies, chats and reviews pitches.
To add your own desk, subclass PaperDesk and set `world.desk = YourDesk(...)` in cattown.py.
"""


class PaperDesk:
    """No-op desk. Every hook is optional; the world calls them only when a desk is attached."""

    def options(self, world, cid):
        """Extra valid actions for this cat, as {action_key: description}."""
        return {}

    def handles(self, action):
        """True if `action` is one of the desk's own actions."""
        return False

    def setup(self, world, cid, cat, action, decision):
        """Start one of the desk's actions. Return None on success or a short error string."""
        return 'paper desk not installed'

    def tick(self, world):
        """Called every world tick (resolve practice trades, refresh prices)."""

    def apply_scan(self, world, cid, decision, err):
        """Result of a background market-scan decision."""

    def review(self, world, lesson, src):
        """Monocle finished a review action; `lesson` is his AI-written lesson, if any."""

    def observe(self, world, cid):
        """Extra observation fields for Monocle's next decision."""
        return {}

    def public(self, world):
        """Plain-English public view: decisions, results and reviews only."""
        return {'note': 'Monocle practices technical analysis with paper money and writes a review after each batch of trades.'}
