# Market research

Also called: market research, boxleiter method, sales per review, steamdb, vg insights, gamalytic, median revenue, survivorship bias, hit rate.

Count the games that failed too, and treat every sales estimate as a range. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/market-research/

## Symptoms

- is this genre oversaturated
- how many copies did this game sell
- how much money will my game make
- is there a market for my idea
- which genre should I make
- are steam sales estimates accurate

## Use it when

Before you commit more than a few months, when you choose between two ideas, and before you promise a sales number to a partner or to yourself. A jam game or a small game made to learn does not need it. Do it again if the project runs longer than a year.

## Not when

Do not present an estimate as sales. Do not drop games with few or no reviews without saying so. Do not mix medians from sources that count different sets of games. Do not forecast the revenue of the project from the top of a genre. Do not scrape a site that forbids it. Do not recommend a genre from the hit rate alone.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- which games are in the set: the median and the hit rate
- tags used as the fence: whether you compare like with like
- time window: how long games had to collect reviews
- sales per review: every copy and revenue figure
- price, discounts and refunds: how much of the gross remains
- threshold for a hit: how good the odds look
- cost of the game: which result counts as enough
- quality and appeal: where in the range one game lands

## Shipping bar

What a shipped version does that a first working version leaves out: Every estimate comes with a low, middle and high value, the method, the games left out and a date, and is offered as more reliable for a group than for one game.

Signs of the first-try version, to look for in a render or a run:
- One exact sales number with no range
- An average with no median
- No count of the games that got few or no reviews
- Income shown as copies times full price

From [The Steam Revenue Report](https://weloveit.io/developers/steam-revenue-report/).

## Targets and checks

Recount one month of the set by hand and compare the totals. Test the multiplier on at least five games whose developers published copies and a date, using the review count from that date, and report the error of each. Recompute with 20, 35 and 60 and check whether the conclusion survives. Confirm that zero-review games are in the median. Give every number a date and a link.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Build a dated table that somebody else could repeat. Define the set first: store, release window, a combination of tags, paid or free, minimum age of 12 months. Include every release that matches, with zero-review games, and state how many you could not check. Hand-check at least 20 rows for wrong tags and report the error rate. For each game store the app id, release date, list price, total reviews in all languages, and the date read. Take review totals from Steam's IUserReviewsService/GetAppReviews: the old /appreviews address is marked deprecated (read December 2026). Set the language and purchase type explicitly, because the defaults are English and Steam purchases only. Cache results, back off on HTTP 429, and follow the terms of each third-party site. Report count, quartiles, median and hit rate at a stated threshold. Show the average only beside the median. Convert reviews to copies as low, middle and high, and carry the range through price, discounts, refunds, tax and store cut. Name the source and seller of every third-party estimate. Finish with what the data cannot show. The person decides whether to make the game.

- **Unity:** Keep the CSV and the script that built it outside the Assets folder, so the project does not import them. The engine plays no other part.
- **Unreal:** Store the CSV and script outside Content, so they are never cooked into a build. The engine plays no other part.
- **Godot:** Keep the CSV outside the project folder or in a folder with a .gdignore file, because Godot imports CSV files as translations by default.

## Traps

Studying hits only. Quoting an average. Treating the output of a tool as sales data. Multiplying copies by today's full price. Comparing a game from last month with one from five years ago. Counting reviews in one language. Reading "few games" as an open gap, when it can also mean that few people want it or that the games are hard to make. Copying what is on top now, although it takes you two years to ship.

## In VR

Count VR-only games apart from games with optional VR, and research each headset store by itself. A multiplier measured on Steam does not carry over to another store.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [What the hell happened in 2025?](https://howtomarketagame.com/2026/01/27/what-the-hell-happened-in-2025/) (Chris Zukowski, 2026). Hits against total releases for each genre in 2024 and 2025, with the author's own warnings about tags. The numbers in the demo come from here.
- [The Steam Revenue Report](https://weloveit.io/developers/steam-revenue-report/) (Ichiro Lambe, Matt Martindale, Tim Ermilov, We Love It, 2026). A live estimate for every paid game with a multiplier you can move, and a clear list of what it cannot count.
- [The median revenue of games on Steam has been declining for 12 consecutive years](https://gameworldobserver.com/2026/09/01/the-median-revenue-of-games-on-steam-has-been-declining-for-12-consecutive-years) (Alexander Semenov, Game World Observer, 2026). The same report as it stood on September 1, 2026, with the $1,728 median for games of that year.
- [Analysts Report Drop in Game Revenue on Steam Despite Growing Number of Releases](https://80.lv/articles/analysts-report-drop-in-game-revenue-on-steam-despite-growing-number-of-releases) (Theodore McKenzie, 80 Level, 2025). Gamalytic's figures for games released by October 21, 2025: a median of $249 against an average of $358,900.
- [Steam: $16B+ in 2025, Nearly Half of 19,000 Games Got Under 10 Reviews](https://80.lv/articles/steam-earned-usd16b-in-2025-but-nearly-half-of-19-000-games-got-under-10-reviews) (Arti Sergeev, 80 Level, 2025). SteamDB's review counts for the releases of 2025, with about 2,200 games that had none.
- [How that game sold on Steam, using the 'NB number'](https://newsletter.gamediscover.co/p/how-that-game-sold-on-steam-using) (Simon Carless, GameDiscoverCo, 2020). A survey of 237 games by their developers: sales per review by launch year, and why copies times price is not income.
- [How to accurately estimate Steam game sales](https://gamalytic.com/blog/how-to-accurately-estimate-steam-sales) (Gamalytic, 2023). Tests several ways of estimating against about 120 games with public sales. Written by a seller of estimates.
- [What 'Steam review count' tells us about your game](https://newsletter.gamediscover.co/p/what-steam-review-count-tells-us) (Simon Carless, GameDiscoverCo, 2023). How age, discounts, play time and size change the number of sales behind each review.
- [From Fads to Classics -- Analyzing Video Game Trend Evolutions through Steam Tags](https://arxiv.org/abs/2506.08881) (Nicolas Grelier, Johannes Pfau, Nicolas Mathieu, Stéphane Kaufmann, 2025). Sorts Steam trends into fads, fashions and classics, and finds that the surge of a trend averages about four years.
- ['Good' isn't good enough - releasing an indie game in 2015](https://www.gamedeveloper.com/business/-good-isn-t-good-enough-releasing-an-indie-game-in-2015) (Daniel West, 2015). About 150 copies sold, and the regret of having read famous hard games as average examples instead of outliers.
- [IUserReviewsService (Steamworks Documentation)](https://partner.steamgames.com/doc/webapi/IUserReviewsService) (Valve). The public way to read review totals, which replaces the old /appreviews address.
