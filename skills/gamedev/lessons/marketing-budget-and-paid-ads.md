# Marketing budget and paid ads

Also called: cost per wishlist, break-even, marketing budget, paid ads, Reddit ads, UTM tracking, click-through rate, attribution.

Work out what a wishlist is worth to you before you buy the first one. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/marketing-budget-and-paid-ads/

## Symptoms

- are paid ads worth it for my indie game
- how much should I spend on marketing
- Reddit ads get clicks but no wishlists
- what is a good cost per wishlist
- I spent money on ads and nothing sold
- the ad dashboard and Steam show different numbers

## Use it when

When you have money to spend on being seen and must choose where. Consider ads if the store page already works and your break-even is above what others paid, which is easier at $30 than at $15. A grant that has to be spent on marketing is another fair reason. Leave ads out if the budget is your living money, the page is unfinished, or you count on them to rescue a game that people see and pass by.

## Not when

Do not predict sales from a bought audience or present one developer's cost as a benchmark. Do not suggest buying wishlists from sellers, bots, or keys and money in exchange for reviews. Do not add tracking code to the game for an ad campaign without the person's decision and a privacy check. Do not spend, publish or sign up for anything.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- price: how much each buyer can repay
- store page: how many visits become wishlists
- ad picture and line: who clicks, and whether they knew what they clicked
- audience: how close the targeted communities are to the game
- country: cost per click against local price and language
- device: phones bring most visits and are harder to credit
- daily budget and duration: whether the platform and you learn anything
- season: holiday weeks are full of bigger advertisers
- what else the money could buy: cover art, trailer, translation or a festival place

## Targets and checks

Recompute cost per wishlist from the platform's invoice and the store's UTM report, not from the ad dashboard. Open every UTM link and confirm that the store's link test accepts it. Compare daily wishlists with the baseline of the two weeks before, excluding festival and sale days. State the total spent, tracked wishlists, estimated wishlists, break-even cost, and whether a stop rule was reached.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Help plan and judge a marketing budget; the person approves every payment and runs every campaign. First check that the store page, cover art and trailer are finished, because ads only send people there. Compute the break-even cost per wishlist from price, average discount, the share left after store cut, tax and refunds, and a low, middle and high buying rate. Label each input as measured, taken from a source or assumed. Write a test plan with a fixed total, an end date, two or three audiences of closely related games, one UTM link per ad and stop rules decided in advance. Record the baseline of daily wishlists before the start and mark festivals, sales and streams in the same table. Report tracked wishlists, the estimate including untracked ones and the assumption behind that estimate as separate numbers. After release, compare how bought wishlists convert against the others if the store's cohort data allows it. Never create an ad account, launch or change a campaign, or spend money.

- **Unity:** Capture ad pictures and short clips from a build with Unity Recorder at a fixed size, with debug UI off. Export 4:5 or square crops as well as 16:9.
- **Unreal:** Render ad clips with Movie Render Queue, or take high-resolution screenshots, with on-screen debug messages disabled (DisableAllScreenMessages).
- **Godot:** Record clean footage with Movie Maker mode (--write-movie) at a fixed resolution. Hide debug overlays with a command-line flag.

## Traps

Judging ads by clicks or views. Aiming at every gamer instead of the communities of similar games. Sending one link for all ads, so that no result can be traced. Spending everything in launch week, before you know which picture works. Changing the ad daily, which keeps the platform from settling. Counting the wishlists of a festival week as the work of the ads. Cutting phones because the game is for PC: in two of these cases about 90% of the visits came from phones.

## In VR

Show the player's hands acting in the first second and use a smoothed capture. Name the headset in the ad, since a click from somebody without one is wasted.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Danchi Days: 3600 wishlists through Reddit Ads... was it worth the money??](https://buttondown.com/melodicambient/archive/danchi-days-3600-wishlists-through-reddit-ads-was) (Melos Han-Tani, 2026). The most detailed account here: $7,000 month by month, a payback formula, and a later note that the bought wishlists converted badly.
- [How solo dev spent $4,365 on paid ads to reach Popular Upcoming on Steam with his life sim This Grand Life 2](https://gameworldobserver.com/2024/05/31/paid-ads-steam-wishlists-this-grand-life-2-case-study) (Evgeny Obedkov, Game World Observer, 2024). A campaign for a tycoon game: cost per ad group, the communities that worked and a rule for stopping an ad. Written before release, so it has no sales.
- [How I Spend 1000$ On Reddit Ads](https://ernesernesto.github.io/writes/howispend1000onredditads/) (ernesernesto, 2025). A small campaign in the holiday season, day by day, with the mistakes left in: about 600 tracked wishlists for $925.
- [UTM Analytics (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/utm_analytics) (Valve). What Steam can and cannot credit to an ad: signed-in visits, a window of 72 hours, and why phones and app browsers lose people.
- [What should you spend money on if you have a small marketing budget](https://howtomarketagame.com/2022/03/08/what-should-you-spend-money-on-if-you-have-a-small-marketing-budget/) (Chris Zukowski, How To Market A Game, 2022). An order of spending with prices, which starts with cover art and trailer and doubts the return on ads.
- [Can paid ads for PC & console games give you positive ROI?](https://www.gamedeveloper.com/business/can-paid-ads-for-pc-console-games-give-you-positive-roi-2) (Simon Carless, with Tim Bender of Hooded Horse, 2021). A publisher on targeting Reddit against Facebook, and why a $30 game has far more room than a $15 one.
- [How To Market A Game: Steam Wishlists Now Convert to Sales Half as Well](https://gamedevreports.substack.com/p/how-to-market-a-game-steam-wishlists) (Dmitriy Byshonkov, GameDev Reports, on data by Chris Zukowski, 2026). First-month sales per launch wishlist for 160 games sent in by readers: 0.45 for 2020 to 2022 and 0.22 for 2023 to 2025.
- [GameDiscoverCo: The State of Steam Wishlist Conversions (2024–2025)](https://gamedevreports.substack.com/p/gamediscoverco-the-state-of-steam) (Dmitriy Byshonkov, GameDev Reports, on data by GameDiscoverCo, 2025). A second set, for bigger games: a median of 0.15 first-week sales per wishlist, 0.10 above $10, with differences of ten times between games.
