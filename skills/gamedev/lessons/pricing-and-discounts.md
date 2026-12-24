# Pricing and discounts

Also called: base price, regional pricing, launch discount, seasonal sale, discount cooldown, wishlist email, price increase, comparable games.

Pick a price you can defend, then plan the year of sales around the store’s waiting rules. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/pricing-and-discounts/

## Symptoms

- what should my game cost
- how much should I discount my game at launch
- Steam will not let me add a discount
- can I join the summer sale if I just released
- I raised the price and lost my launch discount
- wishlists are not converting during sales

## Use it when

Before you announce a price, before you pick a release date, and every time a sale or a price change is on the table. Check again at the end of early access, when a price increase and a launch discount can block each other. The dates and limits here are Steam's; other stores have their own.

## Not when

Do not invent sales figures, price elasticity or a revenue forecast from comparable games. Do not advise a high base price made only to be discounted. Do not assume that seasonal sales ignore the wait after a release or a price increase. Do not submit, schedule or change prices.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- base price: who considers the game, and what they expect from it
- regional prices: whether the game is affordable, or for sale at all, in a country
- discount percent: units sold, money per copy and whether an email goes out at 20%
- timing: which waits a sale starts and which it collides with
- release date: whether the next seasonal sale is reachable
- reason for the sale: an update or a festival gives people news as well as a price
- store page and reviews: whether the price looks fair before any discount
- bundles: a second discount that stacks on the first

## Shipping bar

What a shipped version does that a first working version leaves out: The year of discounts is planned ahead: each date passes the store's waiting rules, the percent grows in steps over a year or more, and the bigger sales arrive together with an update.

Signs of the first-try version, to look for in a render or a run:
- The release date sits less than 30 days before a seasonal sale the team counts on
- A price increase planned for the same week as a launch discount
- 50% off within weeks of launch
- Editions and DLC go on sale in different weeks

From [Discounting (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/discounts).

## Targets and checks

Run the calendar check and list every rule each sale passes or fails, with the date the rules were read. Confirm that every supported currency has a price above the store's minimum. Confirm that the launch discount is planned before release and that no price increase falls within 30 days before a planned sale. After a sale, compare revenue and units per day with the same number of days before it, and report both.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Help prepare a price and a discount plan; the person decides both and enters them. Open the store's pricing and discount pages, note the date you read them, and use those rules instead of remembered ones. Build a table of 6 to 10 comparable games with current price, content length and review score, and mark which values you read and which you estimated. Propose two or three prices, each with its reason and what would show it is wrong. For other currencies, list each converted value and flag any that is missing or far from what comparable games charge there. Write the discount calendar as data (start, end, percent, kind) and check it with a small script: 30 days after release, after any price increase and after a non-seasonal discount; seasonal sales exempt only from the last; length and percent limits; no price change while a discount is active or scheduled. Mark which sales reach the wishlist email threshold. Compute the extra copies each discount needs to match full-price revenue. Never submit a price or a discount.

- **Unity:** Keep prices out of the build: link to the store page instead of showing a number. Editions and DLC are separate store packages, so check ownership through the platform SDK.
- **Unreal:** Do not write a price or a percent in a UMG widget. A demo's end screen should open the store page through the Steam overlay, which shows the current local price.
- **Godot:** In a demo, open the store page with the Steam overlay or OS.shell_open and let the store show the price. Never store a price in a scene or translation file.

## Traps

Releasing less than 30 days before a seasonal sale and finding out that you cannot join it. Raising the price for 1.0 and losing the launch discount, because the increase starts its own 30 days. Forgetting to set the launch discount before release; it cannot be added after. Running 15% sales and wondering why no wishlist email went out. Accepting converted prices without looking at them, or leaving a currency empty. Reaching 50% off in the first weeks, which punishes the people who paid full price.

## In VR

Compare with games on the same headset store, since its prices and sale rules can differ from Steam's. Check each store's own discount page.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Discounting (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/discounts) (Valve). Every rule in the demo: the three 30-day waits, the seasonal exception, limits of length and percent, and worked examples. Read in December 2026.
- [Pricing (Steamworks Documentation)](https://partner.steamgames.com/doc/store/pricing) (Valve). How to think about a first price, the three conversion methods, minimum prices, and what a price increase does to a 1.0 launch.
- [Wishlists (Steamworks documentation)](https://partner.steamgames.com/doc/marketing/wishlist) (Valve). When a discount notifies the people who wishlisted a game, and the one to two weeks between emails.
- [Upcoming Steam Events (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/upcoming_events) (Valve). The dates of the next seasonal sales, and the note that Black Friday week is not exempt from the usual wait.
- [About Regional Pricing](https://partner.steamgames.com/pricing/explorer) (Valve, 2026). A public tool that shows what each conversion method suggests in every currency for a chosen dollar price.
- [Case study: making Core Defense a solo dev success](https://www.gamedeveloper.com/business/case-study-making-core-defense-a-solo-dev-success-2) (Mario Kaiser, for GameDiscoverCo, 2020). One developer on choosing $9.99 for a game that looks simpler than it is, with first-week numbers.
- [20 Minutes Till Dawn's half-million-dollar week](https://howtomarketagame.com/2022/06/14/20-minutes-till-dawn/) (Chris Zukowski, How To Market A Game, 2022). The opposite choice: $2.99 to match a rival, with no launch discount, and the gross after four days.
- [How much should I discount my game?](https://www.gamedeveloper.com/business/how-much-should-i-discount-my-game-) (The developer of Academia: School Simulator, 2021). Units sold at 20%, 25% and 30% off across two years of sales, with an honest word on how few data points there are.
- [Running a Steam sales promotion: real numbers & data](https://www.gamedeveloper.com/game-platforms/running-a-steam-sales-promotion-real-numbers-data) (The developer of Abandon Ship, for GameDiscoverCo, 2022). The same festival at 30% and at 60% off: more copies, less gross revenue.
- [Are Steam game prices dropping, and..?](https://newsletter.gamediscover.co/p/are-steam-game-prices-dropping-and) (Simon Carless, GameDiscoverCo, 2025). Median and average prices of the top 50 new paid games each month from February 2023 to October 2025. Launch discounts are not taken out.
- [Steam Discounts Are Becoming More Dynamic For Each User](https://insider-gaming.com/steam-discounts-are-becoming-more-dynamic-for-each-user/) (Insider Gaming, 2026). Reports Valve’s announcement that the curated calendar of deals ends in early 2027.
