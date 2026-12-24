# Know your audience

Also called: target audience, positioning, steam tags, comparable games, more like this, tag wizard, player expectations, genre fit.

Name the players and the games they already love, before you spend a day on marketing. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/know-your-audience/

## Symptoms

- my game is for everyone
- which steam tags should I use
- the more like this section shows random games
- people wishlist but say it is not what they expected
- I do not know which games to compare mine with

## Use it when

When the idea is first playable, and again before you open a store page, order the store image or write to creators. Repeat it when playtesters enjoy something you did not expect. A game made only for yourself, or for a jam, does not need it.

## Not when

Do not invent personas, survey results or player quotes. Do not add a tag for a feature that is missing from the build. Do not name only blockbusters as comparables. Do not publish tags or store text.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- comparable games: which expectations, price and creators you inherit
- top five tags: how the store describes the game
- rare tags: which close neighbors you are matched with
- art style: who thinks the game is for them
- difficulty and session length: who stays after buying
- first screenshots and trailer: whether the promise matches play
- the game itself: changing it can fit an audience better than changing the page

## Shipping bar

What a shipped version does that a first working version leaves out: The top five tags alone paint a fairly clear picture of the game, sub-genre first, and all 20 describe something that is really in it.

Signs of the first-try version, to look for in a render or a run:
- Indie, Action or Singleplayer among the first five tags
- The nearest games by tag come from unrelated genres
- A tag that no feature in the build explains

From [Steam Tags (Steamworks Documentation)](https://partner.steamgames.com/doc/store/tags).

## Targets and checks

Check each tag against the running build. Look up the comparables and count how many share at least five of the drafted top tags. Ask the person to show the page to five people who play a comparable and to record the first game each one names; report the matches out of five. After the tags are live, read the More Like This row and list the games that do not belong.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Before writing store text, tags or outreach, fill in an audience card and save it where the project keeps its documents. Play the build or read its content first: list the verbs, session length, difficulty, camera, player count and mood that are true today. Propose 5 to 8 comparable games, at least half of them small and released in the last two years, and give one shared trait and one difference for each. Read public reviews of three of them and collect repeated phrases with links. Write one sentence naming the player by games and feeling, and one naming who it is not for. Draft up to 20 tags with the most specific first, and point to the feature in the build that justifies each. Mark every line as observed, sourced or guessed. Flag any mismatch between how the game looks and how it plays. The person chooses the audience and publishes the tags.

- **Unity:** Log session length, deaths and quits per level in playtest builds with your own events or an analytics package, with consent, and compare them with what the page promises about difficulty.
- **Unreal:** Record the same events in playtest builds through your analytics provider or a local CSV under the Saved folder, and tag each session with the comparable game the tester named.
- **Godot:** Write session events to a file under user:// in playtest builds and ask testers to send it. A local log is enough for a small test.

## Traps

Naming an age and a gender instead of games and feelings. Comparing yourself only with a famous hit. Adding every tag that could fit: Chris Zukowski calls it tag FOMO, and says the store then cannot tell what your game is. Spending the top tags on Indie or Action. Cute art on a cruel game with nothing on the page to warn people. Asking other developers and calling them your players.

## In VR

Add comfort level, play area and seated or standing play to the audience card. They rule people out before genre does.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Steam Tags (Steamworks Documentation)](https://partner.steamgames.com/doc/store/tags) (Valve). How the top 20 tags decide where a game appears and what it is compared with, and why rare tags count for more.
- [How misunderstanding our own product ruined its chance in the market](https://www.gamedeveloper.com/game-platforms/how-misunderstanding-our-own-product-ruined-its-chance-in-the-market) (Alexander Jonassen, Studio Gauntlet, 2022). The makers of Bonkies on selling a hard co-op game as a family game, with their sales.
- [Steam 101: How to tag your game](https://howtomarketagame.com/2020/11/12/steam-101-how-to-tag-your-game/) (Chris Zukowski, 2020). Common tagging mistakes with examples, and how to read the More Like This row as a test.
- [Which genres have 'ruled' Steam? A new view!](https://newsletter.gamediscover.co/p/which-genres-have-ruled-steam-a-new) (Simon Carless, GameDiscoverCo, 2025). Why overlapping tags make it hard to say how big a market is, and one attempt to give each game a single genre.
- [Data-Driven Classifications of Video Game Vocabulary](https://arxiv.org/abs/2303.07179) (Nicolas Grelier, Stéphane Kaufmann, 2023). Uses the tags players give on Steam to study which words they need to describe a game and which they can do without.
- [[Post Mortem]: I thought I could ship at least 700 units to stay in business](https://www.gamedeveloper.com/business/-post-mortem-i-thought-i-could-ship-at-least-700-units-to-stay-in-business) (Constantin Bacioiu, 2017). A niche game planned around 700 sales had 500 wishlists on launch day and 68 copies sold by the next morning.
- [If You Build It They Won't Come: Marketing Fallacies & Missed Opportunities](https://www.gdcvault.com/play/1027913/Independent-Games-Summit-If-You) (Derek Lieu, Dana Trebella, 2022). Its description takes aim at the belief that a good game finds its intended audience without help.
- [Don't Be a Copycat: Personalized Marketing for Your Game](https://gdcvault.com/play/1026980/Independent-Games-Summit-Don-t) (Derek Lieu, Dana Trebella, 2021). Its description says that not every game needs every marketing piece, and asks what each one is for.
