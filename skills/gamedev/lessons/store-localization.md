# Translating the store page and the game

Also called: store page localization, Simplified Chinese, cost per word, regional wishlists, machine translation, localization QA, language support, reviews by language.

Translate the page first, watch who answers, then pay for the game. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/store-localization/

## Symptoms

- which languages should I translate my game into
- is it worth translating only the store page
- how much does it cost to localize a game
- bad reviews from Chinese players about the translation
- can I use machine translation for my Steam page
- we get many visits from Brazil but no sales

## Use it when

As soon as the English page is stable, and before a festival or launch, when the most new people see it. Translate the game when a language shows real demand, or when few players of your genre in that market read English. Wait if the text still changes every week, or if you cannot keep the language up to date after release.

## Not when

Do not ship machine-translated text that no fluent speaker has read. Do not tick a store language the build does not have. Do not rank languages by the population of a country or promise a sales increase. Do not send unreleased text to an outside translation service without the person's agreement.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- order of languages: how many people each payment reaches
- comfort in English: how many would have bought anyway
- page or whole game: cost, and what players may expect
- word count: the bill for every language
- translator and context: whether jokes, tone and hints survive
- second reader: mistakes found before players find them
- local price: whether interest can become a sale
- fonts and layout: whether the text can be read at all
- timing: a translation at launch meets the most visitors
- updates: whether the language stays complete

## Targets and checks

Start the build in each listed language and capture the title, options, first dialogue and a long item description: no missing letters, cut lines or English leftovers. Compare the store's language table with those captures. Confirm that a named fluent speaker reviewed the page and the build. After release, read the reviews of each language and compare wishlists per region with the four weeks before the translated page went live.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Help choose languages and prepare text; the person hires translators and publishes. Read the current language share in Steam's hardware survey and note the month. Rank languages by share, likely comfort in English, and the project's own regional wishlists and sales when available. Count the words of the store page and of the game separately, excluding repeated and unused strings, and compute cost per language from a rate the person confirms. Move page text, names and in-game strings into one table with an id, context, speaker, character limit and a screenshot reference. Write a glossary of names and terms that must stay the same. If the person wants a machine draft, label it as a draft and require review by a fluent speaker before anything ships. Check that the languages listed on the store match what the build contains for interface, subtitles and audio. Do not publish translated text or change the store's language list yourself.

- **Unity:** Export String Tables from the Localization package to CSV or XLIFF with comments for context, and count words from there. Test each locale with TextMesh Pro fallback fonts.
- **Unreal:** Use the Localization Dashboard to gather text, export PO files and see word counts. Run a packaged build with -culture=zh-Hans to check fonts and overflow.
- **Godot:** Generate a POT file from the Localization tab of Project Settings, or keep a CSV with a context column. Test with the --language argument and a font that covers the script.

## Traps

Ticking a language on the store when only the menu is translated. Choosing languages by country instead of by what people set Steam to. Translating the page and never saying that the game is in English. Pasting the page into a translator and publishing it unread. Mixing up Simplified and Traditional Chinese, or the Portuguese of Portugal and Brazil. Forgetting patch notes and new content, so the translation ages with each update. Reading only the overall review score, which can hide trouble in one language.

## In VR

Check subtitles and hand-held text in the headset, since longer translations shrink or leave the comfortable reading area. Recheck safety and comfort prompts in every language.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Localization and Languages (Steamworks Documentation)](https://partner.steamgames.com/doc/store/localization) (Valve). The difference between page and in-game languages, how to order them, and the tip to translate the page first and watch regional wishlists.
- [Steam Hardware & Software Survey: November 2026](https://store.steampowered.com/hwsurvey/) (Valve, 2026). The share of each language among the Steam users who took part. The page always shows the latest month.
- [Visibility on Steam](https://partner.steamgames.com/doc/marketing/visibility) (Valve, Steamworks). States that Steam is more likely to show a game to players who speak a language it supports.
- [Game localization for discovery: it's trickier than you think](https://www.gamedeveloper.com/business/game-localization-for-discovery-it-s-trickier-than-you-think-2) (Simon Carless, with Tim Bender and Chris Wright, 2021). Two publishers on which languages bring players, with an estimate of how many wishlists came from the translation itself.
- [Should I translate my steam page and other effects on Steam traffic](https://howtomarketagame.com/2022/10/05/should-i-translate-my-steam-page-and-other-effects-on-steam-traffic/) (Chris Zukowski, How To Market A Game, 2022). Survey data where translated pages do better, the reasons why that proves little, and a notice for a page whose game is not translated.
- [Case study: how localization amps up game discovery](https://www.gamedeveloper.com/game-platforms/case-study-how-localization-amps-up-game-discovery) (Ryan of Squeaky Wheel, for GameDiscoverCo, 2021). Revenue per language six months before and after adding translations to Academia: School Simulator, including the ones that disappointed.
- [China is kind of a big deal for indie games](https://www.gamedeveloper.com/business/china-is-kind-of-a-big-deal-for-indie-games) (Lars Doucet, Level Up Labs, 2017). An older success: in the week of a partial Chinese translation and a 50% sale, Defender’s Quest made 45% of all it had ever earned in China.
- [Newzoo: Game Localization on PC and Console in 2026](https://gamedevreports.substack.com/p/newzoo-game-localization-on-pc-and) (Dmitriy Byshonkov, GameDev Reports, on a report by Newzoo, 2026). How many languages games ship with and how player share differs, with notes on what the method leaves open.
- [Localization Pricing](https://allcorrectgames.com/insights/localization-pricing/) (Igor Sheinikov, Allcorrect Games, 2026). A public price list per word and per testing hour. It is one seller’s list, useful for a first estimate.
- [Silksong reviews drop to mostly negative for Chinese players due to confusing translations](https://www.engadget.com/gaming/silksong-reviews-drop-to-mostly-negative-for-chinese-players-due-to-confusing-translations-162631762.html) (Engadget, 2025). What players objected to, the gap between languages, and the team’s promise to improve the text.
