# W1 Star wishlists: design (Opus, Dec 19 2026) — waiting for Kenneth's OK

Kenneth asked (Dec 19): stars/superstars sometimes want specific teammates (Luka wanted Walker Kessler, LAL paid 2 firsts + 2 swaps).
Teams feel pressure to trade for them and may overpay a bit; the star gets a bit unhappy if ignored. Never extreme, not always granted.

## 0. What exists today (checked in code)
- No wishlists. Closest: friends/duos (`friendsOf`, used in FA + morale), star trade requests with preferred *teams* (G10 `p.sreq`),
  archetypes + superstar types (`archetypes`, `superArch`), team-specific player value (G9).

## 1. Who has one
- Stars 80+ OVR, age 22+, on a team. About half of 80-84 and ~70% of superstars (85+) have one. Re-rolled each summer after the draft.
- Wishlist = 1-3 archetypes + up to 3-5 named players who fit them.
  - Archetypes come from his type: e.g. Heliocentric engine -> 3pt sniper / Rim protector; Dominant big -> Stretch big / 3-and-D wing;
    Point god -> Lob threat / 3-and-D wing.
  - Named players: mostly good role players (OVR 65-82) of those archetypes, plus friends and former teammates. Rarely another superstar.
- **Realistic picks (Kenneth Dec 19):** a name only makes the list if his team could actually get him. Each candidate gets a
  "gettable" score and only the top ones are kept:
  - Not a star: no 80+ players, never a franchise icon or cornerstone (no Wemby / AD as "the lob threat").
  - Affordable: his trade value fits inside what the team can offer (its tradeable players + picks), and his salary can be matched
    under the cap rules (or fits cap space / an exception in FA).
  - Available-ish: his team would sell (rebuilding, on the block, expiring, or surplus at his spot); untouchables are skipped.
  - Fits: works with the coach's system and the team's needs (G9 fit), and doesn't block a player the team is building around.
  - Contract: no huge long deal the team can't carry; expiring or fair deals score higher.
  - If nobody passes, the list is just archetypes (no names), or no wishlist that year.
- **Friends (Kenneth Dec 19):** the game already has friendships (`L.fr`, `friendsOf`; free agents already lean toward a team with a friend).
  - A friend who passes the gettable check goes to the top of the list, even if he isn't one of the wished-for player types.
  - "Keep him" wishes: a friend already on his team with an ending contract becomes a re-sign wish (Luka wanting Reaves re-signed).
    His team values re-signing that friend a bit more (same +5% to +15% cap). Letting him walk counts as a clear miss (morale hit).
  - Friends of friends are not used (keeps it simple).
- Strength 1-3 (mild / wants / pushing), from his win drive and ego. Higher = bigger effects below.

## 2. Effects (all small, capped)
| Where | Effect |
|---|---|
| AI trades | His team values wishlist players +5% to +15% (strength x how important the star is). Max +15%, so no "give up everything". Star-chaser / win-now GMs act on it most, rebuilders mostly ignore it. Chance the team even tries: ~30-50% a season. |
| Free agency | Wishlist free agent: his team bids a bit more; the player also likes joining the star a bit (small pull). |
| Got his wish | Star morale +4 to +8, small chemistry boost with that player, more willing to extend. |
| Wish ignored | Only on clear misses: the player was available (on the block / FA) and went elsewhere, or his team traded a wishlist player away. One-time morale -3 to -6. Adds a little to the G10 unhappy score (max +0.3), so it can tip a trade request but never causes one alone. |
| Your team | Your star tells you his wishlist (player page + a short meeting line). Your choice; ignoring has the same mild effect. |
| News | "Star X reportedly wants Y", "TEAM trades for Y, a name on X's wishlist", trade grades mention it. |

## 3. UI
- Player page: "Wishlist" panel (archetypes + names, strength, wish granted / missed).
- Trade screen + player lists: tag "On X's wishlist".
- How it works: short section.

## 4. Tuning target (20-season test)
- League-wide: about 1-3 wishlist-driven trades or signings a season. Wish-related trade requests: rare (under 1 a season).
- Nobody gives up their whole future: check the biggest wishlist deals stay inside normal trade value + 15%.

## 5. Build plan
| # | Part | Model |
|---|---|---|
| W1.1 | Wishlist creation (who, archetypes, names, strength) + "gettable" filter (assets, salary match, availability, coach fit, contract) + save data | Sonnet (Opus review of the filter) |
| W1.2 | AI trade + FA value boost, "try for wish" chance by GM type | Sonnet (Opus review of the balance) |
| W1.3 | Morale: granted / missed events, small link to trade requests | Sonnet |
| W1.4 | UI: player page panel, tags, your-star meeting line | Sonnet |
| W1.5 | News lines + How it works text | Haiku |
| W1.6 | 20-season test + tune numbers | Sonnet run, Opus reads results |
| W1.7 | Review | Haiku |
