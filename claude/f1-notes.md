# F1 notes for Kenneth (review before F2)

## What changed
- **GM types.** Every computer GM is one of: Rebuilder, Win-now, Wheeler-dealer, Star chaser, Balanced. The type changes what the team aims for, who it trades for, what it pays free agents and which coach it hires. Wheeler-dealers never tank. GMs switch type now and then.
- **Grudges.** If a trade looks bad for a GM a season later, or a player they tried to keep signs elsewhere, they hold it against that team (you too). They ask up to ~15% more and call less. Some GMs hold grudges for years, some forgive fast.
- **Contract year.** About 1 in 4 players in the last year of a deal play above their ratings. Win-now GMs and star chasers may overpay for that big year.
- **Where to see it.** Standings > Front offices (sortable). Team page > Front office tab. GM page. A red "Grudge vs you" tag. A "Contract year" tag on player pages.
- **Players and coaches.** Players already had personalities, grudges and revenge games, so F1 only added the contract-year boost. GM type now picks the coach style. Coach trust with you stays in G4; agents remembering you stays in G2.
- **Roadmap.** New item H1: Hidden ratings mode (not built).

## Test results
10 seasons, 2 different random leagues: about the same number of trades (2-4% fewer), same payrolls, tanking still capped at 20%, 0-7 grudges a season. Season sim speed is unchanged.

## Things you can adjust (tell me a number)
| Setting | Now | Effect |
|---|---|---|
| How often each GM type appears | Rebuilder 30%, Balanced 28%, Wheeler 17%, Win-now 12%, Star chaser 13% | More wheelers = more trades |
| Wheeler-dealer trade activity | 1.6x | How busy they are |
| Grudge price | up to 15% | How much a grudge hurts trades |
| Contract-year chance / size | ~27%, +1 to +3.5 | How many players get it, how big |
| Star chaser overpay for stars | +8% in free agency, +15% in trades | How aggressive they are |

## Decided (Kenneth, Dec 17)
1. GM type: you see your staff's *read* (no read until a full season or 2 trades with you, then 55% -> 95% accurate). Commissioner sees the real type. Built.
2. Grudges stay trade-only.
3. Agents don't remember contract-year overpays (for now).
- Contract-year pay raise: decide in the economy items (G7).
- Coach input on AI buy / sell plans: G4.
- Blurry ratings: roadmap H1.

- Grudge-holder GMs (grudge trait 65+) whose grudge against you reaches 60 refuse all trades with you for the rest of that season ("Won't trade with you" tag, news line). Built.
