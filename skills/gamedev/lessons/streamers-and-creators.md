# Streamers and creators

Also called: streamers, influencer marketing, youtubers, steam curator connect, review keys, sponsored stream, ftc disclosure, creator outreach.

Choose creators whose viewers already like games like yours. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/streamers-and-creators/

## Symptoms

- how do I get streamers to play my game
- no YouTuber answers my emails
- should I pay a streamer
- a streamer asked for keys, is it real
- big streamer played it and nothing happened
- do creators have to say they got a free key

## Use it when

When there is something to play: a demo, a playtest or a key that works today. It suits games that are fun to watch, change from run to run or put friends in a mess together. For a short story game, give creators the demo or ask them to stop after the first chapter.

## Not when

Do not rank by follower count, invent contact details, or write praise for a video nobody opened. Do not import scraped addresses into a mailing tool. Do not answer unsolicited key requests with keys. Do not suggest asking for a positive review, hiding a deal, or leaving disclosure only in the description. Do not promise wishlists.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- audience fit: the share of viewers who would want the game
- something to play: demo, playtest or key
- number of creators written to: how many chances there are
- first line and GIF: whether the email is read to the end
- timing: before a demo, a festival or launch, with days to make a video
- watchability: whether a viewer understands the screen in seconds
- replay value: whether there is a second video
- payment: guarantees a video and changes who believes it
- store page: how many visitors become wishlists
- capsule: art a creator can use in a thumbnail

## Targets and checks

Open every link in the table and confirm that the video, its date and the contact are there. Play the exact build a creator would get, from key or demo, on a clean account. Record five minutes, watch at phone size without sound, and list what cannot be read. After coverage, compare wishlists that day with the average of the seven days before. Watch paid videos and note the time at which the disclosure is spoken or shown.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Help the person choose and prepare creator outreach; never send an email, a key, an offer or a payment yourself. First check what can be played today and whether it survives a stream. Ask for two or three comparable games, then build a table of creators who covered them in the last 90 days: link, date, views on that video, the usual views of the channel, and the contact shown on the channel itself. Rank by fit and recency, with followers last. Leave a field empty when you could not open the page; never guess an address. Draft one email under 100 words per creator, with one true detail from a video of theirs, a GIF, a session length and permission to stream and monetize. For Steam, propose Curator Connect for curators and tagged Release State Override keys for others, after reading the current limits. For any paid or gifted deal, add a disclosure clause that covers the video itself and repeats during a stream, name the countries involved, and tell the person to have the contract checked. Prepare a sheet to log date, creator and wishlists of the day.

- **Unity:** Add a streamer option that mutes a separate AudioMixer group for licensed music. Check text at 1280x720 in the Game view, and keep Application.version on screen in preview builds.
- **Unreal:** Put licensed music in its own Sound Class with a setting to mute it. Test UMG text at 1280x720 with the project's DPI scaling, and send a Shipping build without console and debug commands.
- **Godot:** Route licensed music to its own bus and expose AudioServer.set_bus_mute() as a setting. Check the interface at 1280x720 with the project's stretch mode, and export a release build for creators.

## Traps

Sorting by followers. One text sent to everybody. Writing before there is anything to play. Adding creators to a mailing tool they never joined, which is how emails land in spam. Sending five keys to a stranger who asked for five. Buying a stream before a free one has shown that the game is fun to watch. Leaving the disclosure to the creator and never checking it.

## Making a game that works on stream

Watch a recording of your game on a phone, without sound. Can you say what is happening and what the player wants? Text has to survive a small window, and a webcam covers one corner. Give players a reason to make a second video: one YouTuber made more than 20 about Dungeon Clawler, because each run could break the game in a new way. Offer a switch that turns off licensed music. For co-op, give one creator enough keys for the group. Friends who stream together show the same evening to several audiences.

## In VR

Creators need a smooth spectator view: offer a stabilized desktop camera with a wider field of view, and say which headsets the key supports and how long a session is.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Curators and Curator Connect (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/curators) (Valve). How to send copies inside Steam with no keys: up to 100 curators, five copies each, and why a small curator with a close fit can be worth as much as a large one. Read in December 2026.
- [Steam Keys (Steamworks Documentation)](https://partner.steamgames.com/doc/features/keys) (Valve). Which type of key opens the game before release, the usual limit of 2,500 of them, and the three-week wait on a first game. Read in December 2026.
- [The Promotional Effects of Live Streams by Twitch Influencers](https://www.kellogg.northwestern.edu/academics-research/research/detail/2025/the-promotional-effects-of-live-streams-by-twitch-influencers/) (Ilya Morozov, Yufeng Huang, 2025). The abstract: sponsored streams give a small, short rise and are mostly not worth the price, and lesser-known games gain more.
- [Video-Game Companies Are Spending Big on Sponsored Streams. Are They Getting Their Money’s Worth?](https://insight.kellogg.northwestern.edu/article/video-game-companies-are-spending-big-on-sponsored-streams) (Susie Allen, Kellogg Insight, 2024). The same study in plain words, with the method, the median return of -95% and the exceptions.
- [Mega Influencers versus Niche Creators: An Empirical Study of Streamer Influence on Endorsed Product Usage](https://arxiv.org/abs/2411.01103) (Wooyong Jo, Mike Lewis, Yanwen Wang, 2026). Evidence that viewing small streamers moves play time more than viewing the largest.
- [YouTube influencers: gaming’s best friend or worst enemy?](https://www.eurekalert.org/news-releases/1077007) (INFORMS, 2025). A summary of a Marketing Science study in which videos raised play time and lowered purchases, most of all for story games.
- [Disclosures 101 for Social Media Influencers](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers) (Federal Trade Commission). What counts as a connection, free products included, and where the disclosure goes in a video and in a stream.
- [Warner Bros. Settles FTC Charges It Failed to Adequately Disclose It Paid Online Influencers to Post Gameplay Videos](https://www.ftc.gov/news-events/news/press-releases/2016/07/warner-bros-settles-ftc-charges-it-failed-adequately-disclose-it-paid-online-influencers-post) (Federal Trade Commission, 2016). A game company held responsible for what its paid creators left out.
- [Recognising ads: Social media and influencer marketing](https://www.asa.org.uk/advice-online/recognising-ads-social-media.html) (ASA and CAP). The British rules: gifts count, the label comes first, and brand and creator share the duty.
- [Influencer Legal Hub](https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/influencer-legal-hub_en) (European Commission). The European side: content made in exchange for money or products is advertising and has to be disclosed.
- [Case Study: How DREADMOOR Reached 200,000+ Wishlists and Where They Came From](https://gameworldobserver.com/2026/05/21/case-study-how-dreadmoor-reached-200000-wishlists-and-where-they-came-from) (Irene Borodina, Game World Observer, 2026). Each spike with its size, including 25,000 in a week from one person who was asked directly and not paid. Told by the publisher.
- [Steam Vs People Algorithms](https://howtomarketagame.com/2025/01/20/steam-vs-people-algorithms/) (Chris Zukowski, How To Market A Game, 2025). Why silence usually means a creator was not interested, why bulk mail goes wrong, and how capsule art becomes a thumbnail.
