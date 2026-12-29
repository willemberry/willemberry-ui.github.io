# Willem Berry

[Live site](https://willemberry.github.io/willemberry-ui.github.io/) · [Ranking demo](https://willemberry.github.io/willemberry-ui.github.io/#work) · [Single match](https://willemberry.github.io/willemberry-ui.github.io/match.html)

A static portfolio built with HTML, CSS and JavaScript modules. No build step, database or keys required.

## How the ranking works

[Three fictional investors](investors.js) are scored against a European fund using [a snapshot](score.js) of the [MandateOS scoring function](https://github.com/willemberry/MandateOS/blob/2403f5a3f7d53dd8efc99b2e38d1ffc9c759e69a/src/lib/fitEngine.js). Each score combines strategy (30), sector coverage (30), check size (25) and geography (15).

For a buyout fund covering software and health, the endowment overtakes the family office when the maximum rises from $11M to $12M. The difference comes from the share of the endowment’s $8–16M check range covered by the fund.

| Fund maximum | Family office | Endowment | Foundation |
| --- | ---: | ---: | ---: |
| $8M | 85 | 75 | 55 |
| $11M | 85 | 84 | 63 |
| $12M | 85 | 88 | 65 |

## Run locally

Run **python3 -m http.server 8000** in this directory and open [localhost:8000](http://localhost:8000). Run **node --test investors.test.js** with Node 22 or newer. The [tests](investors.test.js) check the transition, a shared endpoint, score bounds and descending order across all 34 settings.
