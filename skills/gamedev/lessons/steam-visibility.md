# Steam visibility

Also called: steam algorithm, visibility, popular upcoming, personal calendar, new and trending, discovery queue, update visibility round, wishlists, traffic breakdown.

Learn what each part of the store reacts to, then feed that part. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/steam-visibility/

## Symptoms

- how many wishlists do I need to launch
- Steam is not showing my game to anyone
- traffic died a week after release
- should I delay until I have 7,000 wishlists
- when should I use an update visibility round

## Use it when

When you plan a launch, a big update or a sale on Steam, when traffic falls and you want to know why, and when somebody quotes a wishlist threshold at you. Other stores work differently, so read their own pages.

## Not when

Do not state a wishlist threshold as a fact, promise placement, or suggest bought wishlists, traded reviews or tags that do not describe the game. Do not advise a late date change without saying it removes the game from the calendar. Do not use one developer's chart as a forecast.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- sales and playtime: New & Trending, Top Sellers and the front page
- wishlists: lists of upcoming games, the calendar and the emails
- tags: which players the store tries the game on
- languages: how many players it can be shown to
- release date: exact and early, it opens the calendar; a late delay closes it
- review score: below 40% it holds the game back
- discount: 20% or more lets wishlisters be notified
- update rounds: reach owners and wishlisters again
- outside traffic: brings the first buyers, but adds no rank of its own

## Shipping bar

What a shipped version does that a first working version leaves out: A public page with an exact release date at least 60 days ahead, organic wishlists, and a date that does not slip by more than 24 hours in the last two weeks.

Signs of the first-try version, to look for in a render or a run:
- The page says "coming soon" with no exact date a month before release
- The plan depends on one wishlist number
- Nobody has opened the traffic report

From [Steam Personal Calendar](https://partner.steamgames.com/doc/marketing/visibility/personalcalendar).

## Targets and checks

Check that every claim in the plan has a source and a date, and that no estimate is written as a rule. Recalculate visits divided by impressions from the export. Confirm that the release date is public and exact, and that no update round overlaps a seasonal sale. Two weeks after a change, compare the same rows for the same number of days and report which moved. If several things changed at once, say the cause is unknown.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Open Valve's pages on visibility, the Personal Calendar, wishlists and update rounds, and note the date you read them. Ask for the exported traffic report and wishlist report instead of guessing. Build one table with a row for each place in the store: impressions, visits, visits divided by impressions, change since the last period. For each row name the signal that feeds it and label the claim as Valve says, estimated by someone (who, when), or unknown. Compare the tags, supported languages and release date on the page with the current build. Propose at most three changes, each tied to one signal and one row of the table. Draft the update post and the round's short description. Never set a release date, start an update round, change a price or publish: the person decides.

- **Unity:** List the languages that are really complete in the build and compare them with the store page. In a demo, open the full game's page with Steamworks.NET SteamFriends.ActivateGameOverlayToStore.
- **Unreal:** Compare the cultures packaged in Project Settings with the languages claimed on the page. In a demo, open the full game's page through SteamFriends()->ActivateGameOverlayToStore.
- **Godot:** Compare the translations in Project Settings with the languages claimed on the page. In a demo, open the full game with OS.shell_open("steam://store/APP_ID").

## Traps

Waiting for a wishlist number that Valve never published. Pushing clicks to the page and expecting rank. Adding popular tags that do not fit, which shows the game to people who will skip it. Moving the date in the last two weeks. Spending all five update rounds in early access and having none for 1.0. Starting a round just before a seasonal sale, when the days still count but the section is gone.

## In VR

Say on the page whether the game needs a headset, and which headsets and controls work. A wrong VR setting puts the game in front of people who cannot run it.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Visibility on Steam](https://partner.steamgames.com/doc/marketing/visibility) (Valve, Steamworks). The plain list of what counts and what does not: purchases, languages and tags do; page traffic and conversion rate do not; wishlists and review score mostly do not.
- [Steam Visibility: How Games Get Surfaced to Players](https://steamcdn-a.akamaihd.net/steamcommunity/public/images/steamworks_docs/english/SteamVisibility102023.pdf) (Erik Peterson, Valve, 2023, the slides). Names each front page list and its input, and says there is no one algorithm and no magic number.
- [Steam Personal Calendar](https://partner.steamgames.com/doc/marketing/visibility/personalcalendar) (Valve). How games are matched to players, the 60-day and three-week marks, and what a late delay costs.
- [Wishlists (Steamworks documentation)](https://partner.steamgames.com/doc/marketing/wishlist) (Valve). Which events send an email, the pause between emails, and why no formula turns wishlists into sales.
- [Update Visibility Rounds (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/visibility/update_rounds) (Valve). Five rounds shared by early access and 1.0, who sees them, and why seasonal sales waste them.
- [Store and Platform Traffic Reporting (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/traffic_reporting) (Valve). What an impression, a visit and a click-through rate mean in the report you will read.
- [How the Steam Personal Calendar affects your launch](https://howtomarketagame.com/2026/06/25/how-the-steam-personal-calendar-affects-your-launch/) (Chris Zukowski, 2026). Real traffic tables from two games, and estimated thresholds next to a list that partly contradicts them.
- [How Steam's personal calendar is supercharging pre-launch discovery...](https://newsletter.gamediscover.co/p/how-steams-personal-calendar-is-supercharging) (Simon Carless, GameDiscoverCo, 2026). Several developers' wishlist jumps in June 2026, with a warning that novelty helped and that many of these wishlists may convert poorly.
