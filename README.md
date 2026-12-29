# Willem G. Berry

I build software for private markets and study the history of investment banking. I studied at UC Berkeley and worked in London and New York.

[**MandateOS**](https://github.com/willemberry/MandateOS) · A workspace for comparing fund terms with institutional investors’ mandates. The [scoring engine](https://github.com/willemberry/MandateOS/blob/main/src/lib/fitEngine.js) breaks a match into strategy, sector, check size and geography.

**Research** · *Prestige, Pedigree, and Capital*, my Berkeley history thesis, examines the social origins of the white-shoe investment bank between 1912 and 1953.

[Personal website](https://willemberry.github.io/willemberry-ui.github.io/) · [Interactive example](https://willemberry.github.io/willemberry-ui.github.io/match.html)

## Running this portfolio

Run **python3 -m http.server 8000** in the repository and open [localhost:8000](http://localhost:8000). No build, database or keys are required. The [interactive example](match.html) uses a snapshot of the MandateOS scoring function in [score.js](score.js). The starting score is 73. Select health and move the upper limit to $8M to get 100.

The site uses relative paths so it can run at the root of a domain or in a project directory.
