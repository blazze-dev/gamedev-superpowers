# AI in marketing work

Also called: AI marketing, ChatGPT for game marketing, AI captions, feedback analysis, human in the loop, store description, AI ads, brand voice.

Let the assistant draft and sort, and keep the facts and the last word. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/ai-in-marketing-work/

## Symptoms

- write my Steam posts for me
- our posts sound like every other game
- I have 300 comments and no time to read them
- the store text says we have a feature we do not have
- players accuse our ad of being AI
- can I let a bot run our social accounts

## Use it when

For first drafts, shorter versions, sorting feedback, tag ideas and spotting problems in a translation, when you have the facts at hand and time to read the result. Not for a claim you cannot check, a personal reply to an upset player, a developer's story you did not live, or public art you are not ready to say was generated.

## Not when

Do not invent features, quotes, reviews, awards, player numbers or a developer's personal story. Do not post, reply, email or schedule anything. Do not generate key art, screenshots or gameplay images and pass them off as the game. Do not present a summary of feedback without counts and links to the originals.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- input: facts, clips and your own posts, or one line
- task: drafting and sorting, or work that players see
- check: who reads each line, and against what
- variety: many drafts from different angles, or the first one
- source log: whether you can answer "was this made with AI?"
- disclosure: said by you first, or found by players
- subject: a specific moment in the game, or a general claim

## Targets and checks

Compare every claim in each draft with the facts list and the current build; the number of unsupported claims must be zero. Run a swap test: put another game's name in and count the lines that still work. For a feedback summary, draw 20 random comments, sort them by hand and report the agreement. Check that each public asset has an entry in the source log.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Before drafting any marketing text, build a facts list from the project itself: player count, modes, platforms, languages, length, price if public, engine and build number. Give the file or setting each fact came from, and ask the person about the rest. Ask for two or three posts they wrote and like. Then draft in small batches, use only listed facts, and mark every uncertain claim with [?]. For feedback, group comments by theme with counts, and quote at least two original comments with links for each group. Keep a log of which public asset was made with which tool. For translations, flag length overflows, broken variables and terms that change between strings, and list the doubts for a native speaker. Leave everything as drafts in a file. The person reads, edits, publishes and replies.

- **Unity:** Read facts from the project: Application.version, build targets, the locales in the Localization package, player counts in the input or network setup. Record clips from the running game with the Unity Recorder, not from generated images.
- **Unreal:** Read the project version, packaged platforms and staged cultures from the project and packaging settings. Render clips with Movie Render Queue or record them with Take Recorder from real levels.
- **Godot:** Read application/config/version from project.godot, platforms from export_presets.cfg and locales from the translation list. Capture real footage with Movie Maker mode (--write-movie).

## Traps

Asking for posts with no facts and publishing what comes back. Checking the grammar and not the claims. Trusting a summary of comments without opening the comments behind it: in one 2025 test on scientific papers, AI summaries were almost five times as likely as human ones to generalize too broadly. Accepting assets from an agency or a partner without asking how they were made. Letting a tool post by itself.

## In VR

Add supported headsets, play space, comfort options and hand tracking to the facts list, and check each one in every draft.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Collaborating with AI Agents: Field Experiments on Teamwork, Productivity, and Performance](https://arxiv.org/abs/2503.18238) (Harang Ju, Sinan Aral, 2026). An experiment with 11,024 ads that measures both sides: more ads and better text with AI, and ads that are more alike.
- [GenAI-using developers say they mostly employ it for 'research and brainstorming'](https://www.gamedeveloper.com/production/genai-using-developers-say-they-mostly-use-it-for-research-and-brainstorming-) (Bryant Francis, Game Developer, 2026). What the 40% who use these tools do with them, from GDC's November 2026 survey.
- [GDC 2026 State of the Game Industry Reveals Impact of Layoffs, Generative AI, and More](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/) (Beth Elderkin, GDC, 2026). The January 2026 edition: 58% use at publishing, support and marketing firms against 30% at studios, and 52% who call the effect on the industry negative.
- [GDC 2025 State of the Game Industry: Devs Weigh In on Layoffs, AI, and More](https://gdconf.com/article/gdc-2025-state-of-the-game-industry-devs-weigh-in-on-layoffs-ai-and-more/) (GDC, 2025). The year before, for comparison: 30% said negative, and community, marketing and PR was among the groups using it most.
- [AI in disguise: How AI-generated ads' visual cues shape consumer perception and performance](https://www.columbia.edu/~on2110/Papers/AI_in_disguise.pdf) (Yannick Exner, Jochen Hartmann, Oded Netzer, Shunyuan Zhang, 2025). Clicks on real display ads, shown more than 16 billion times: AI images win only when they do not look like AI.
- [AI-generated ads outperform human designers in live campaign, advantage holds 18 months later](https://www.eurekalert.org/news-releases/1141025) (INFORMS, 2026). A strong case for AI images, from one outdoor company, with vetting and selection built in. It is a press release.
- [Generalization Bias in Large Language Model Summarization of Scientific Research](https://arxiv.org/abs/2504.00025) (Uwe Peters, Benjamin Chin-Yee, 2025). Measures how summaries stretch what the original said, a reason to open the comments behind a summary.
- [Subnautica 2 Tar Trek ad sparks backlash over AI](https://www.gamesradar.com/games/survival/subnautica-2-tar-trek-ad-sparks-backlash-over-ai-leading-unknown-worlds-to-swiftly-take-it-down-and-promise-strict-measures-to-ensure-this-doesnt-happen-again/) (Anna Koselke, GamesRadar+, 2026). One generated word in a logo, a studio that did not know, and its full statement.
- [GOG Addresses AI Art Banner: "We Failed On Two Levels"](https://www.techpowerup.com/345913/gog-addresses-ai-art-banner-we-failed-on-two-levels) (Cpt.Jank, TechPowerUp, 2026). A small team explains how a draft banner reached the front page, with the statement in full.
- [Content Survey (Steamworks documentation)](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) (Valve). Read in December 2026: Steam asks about AI content that ships with the game and players consume, and says efficiency tools are not the focus.
