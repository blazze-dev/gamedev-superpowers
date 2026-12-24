# Press kits and outreach

Also called: press kit, media kit, pitch email, review key, embargo, press release, Curator Connect, outreach list, Release State Override.

Write a short email to somebody who already plays games like yours. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/press-kits-and-outreach/

## Symptoms

- I emailed a hundred YouTubers and nobody answered
- how do I get press to cover my game
- what goes in a press kit
- someone asked me for five Steam keys, is it real
- write me an email to a journalist about my game
- the key I sent does not work before launch

## Use it when

When there is something to show: a store page, a trailer and a build that a stranger can play. Build the kit before the first announcement, and write again when there is real news, such as a demo, a date or a big update. Not when the only news is that the game exists, and not as a replacement for a store page that explains itself.

## Not when

Do not send email, post, or hand out keys. Do not invent quotes, awards, player numbers or a personal connection. Do not collect private addresses or buy lists: use the contact a person publishes for this. Do not answer unsolicited key requests with a key until the address matches the one on the channel or site.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- who: people who covered a similar game, or the largest names
- why them: one true sentence that shows you know their work
- length: how long until the reader knows what you do in the game
- GIF: whether play is visible without a click
- key: in the email, or one more message away
- kit: whether a thumbnail or article can be made without asking you
- timing: weeks before release for reviews, and a clear embargo
- news: a demo, a date or an update gives a reason to write today
- follow-up: one polite message after a few days, or silence
- the game's hook: outreach cannot supply one that is missing

## Shipping bar

What a shipped version does that a first working version leaves out: The first email carries a relevant trailer, a media kit and the assets, gets to the point, and gives clear dates: the three things journalists picked most often as what makes a pitch succeed.

Signs of the first-try version, to look for in a render or a run:
- No store link in the email
- The reader has to ask for a key or for images
- The same text sent to outlets that never cover the genre
- Images with no transparent version for thumbnails

From [Passion Under Pressure: 2024 Game Journalist Survey](https://www.biggamesmachine.com/2024-game-journalist-survey/).

## Targets and checks

Open the kit in a private window: every link works without an account and the archive downloads. Check that logo files have an alpha channel and screenshots are at least 1920 x 1080. Test one key of the batch on an account that does not own the game, before release. In the sheet, every row has a proof link from the last 12 months and a unique key. Each draft is under 120 words, names the similar game, and has a store link, a trailer and the kit. After sending, report counts: sent, replied, key activated, covered.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Prepare outreach. Never send it. First collect the facts from the project: name, one-sentence description of play, platforms, price, date, languages, contact, store link. Mark every unknown and ask. Build a press kit as one static public page with a downloadable archive: full-size gameplay screenshots without text, a trailer link and file, short GIFs, logo and character PNGs with transparency, layered key art when it exists, and a line on whether videos may be monetized. Then build a contact sheet with one row per person: name, outlet, a link to a similar game they covered in the last 12 months, the public address and the page it came from. Drop any row without that link. Draft one email per person, under 120 words: why them, what the game is, GIF, key placeholder, store link, trailer, kit, embargo. For Steam builds before release, tell the person to request Release State Override keys, and leave time: a developer's first game must wait three weeks after the AppID is created. Log one key per address. The person reviews, sends and gives out the keys.

- **Unity:** Capture stills with ScreenCapture.CaptureScreenshot and its superSize argument, and clips with the Unity Recorder package, with debug overlays and the development build watermark off. Give press a non-development build.
- **Unreal:** Use HighResShot for stills and Movie Render Queue for clean clips. Hide on-screen debug messages with DisableAllScreenMessages, and give press a Shipping build.
- **Godot:** Save stills with get_viewport().get_texture().get_image().save_png(), and record clips with Movie Maker mode (--write-movie). Export with the release template.

## Traps

Writing to the biggest names instead of the closest ones. Pasting the store description into the email. Leaving out the store link. Sending press a key that does not open before release: on Steam, early access for press needs a Release State Override key. Asking for coverage on launch day, when two thirds of the journalists in the 2024 survey wanted review copies three weeks ahead or more. Giving keys to whoever asks. Keeping the kit in a shared folder that asks people to request access.

## In VR

Give flat footage from one steady eye view with smoothing, and at least one shot of the player's hands or body in the room. State the headsets, whether the game is standalone or needs a PC, and the play space.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [How to email YouTubers and get them to play your game](https://blog.trampolinetales.com/how-to-email-youtubers-and-get-them-to-play-your-game/) (Dan, TrampolineTales, 2024). The developer of Luck be a Landlord shows the list, the subject line, the email and the pace of sending that worked for one game.
- [Passion Under Pressure: 2024 Game Journalist Survey](https://www.biggamesmachine.com/2024-game-journalist-survey/) (Big Games Machine, 2024). Over 150 games journalists on how many pitches they get, what a good one contains and how early they want a review copy, asked by a PR agency.
- [Concealed Intent Release Postmortem](https://www.gamedeveloper.com/business/concealed-intent-release-postmortem) (Charles Cordingley, 2016). One developer's count of about 200 keys: 90 redeemed, and how often YouTubers and websites published something.
- [How do you get streamers to cover your game? Get a better capsule.](https://howtomarketagame.com/2022/07/18/how-do-you-get-streamers-to-cover-your-game-get-a-better-capsule/) (Chris Zukowski, 2022). A YouTuber complains about a kit with nothing to build a thumbnail from, and the list of files that fixes it.
- [Emailing the press and YouTubers properly (or at least trying)](https://www.gamedeveloper.com/business/emailing-the-press-and-youtubers-properly-or-at-least-trying-) (Dave Toulouse, 2014). How a developer picked the one writer at a site who liked turn-based games, and how often even careful emails get no answer.
- [Steam Keys (Steamworks Documentation)](https://partner.steamgames.com/doc/features/keys) (Valve). The types of key, which one opens a game before release, the limits, and how to look up or ban a key.
- [Curators and Curator Connect (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/curators) (Valve). How to give a Steam curator a copy inside Steam, with no key that could be sold.
- ["Trust me, I'm a game journalist" Japanese dev analyzes the types of Steam Key scammers they've encountered](https://automaton-media.com/en/news/trust-me-im-a-game-journalist-japanese-dev-analyzes-the-types-of-steam-key-scammers-theyve-encountered/) (Amber V, Automaton West, 2024). The three disguises key resellers use, and the signs that give each one away.
- [Mini Postmortem On A Steam Early Access Launch](https://www.gamedeveloper.com/business/mini-postmortem-on-a-steam-early-access-launch) (Jamie Fristrom, 2015). What happens when press get the wrong kind of key, and when fake YouTubers get a yes.
- [presskit()](https://dopresskit.com/) (Rami Ismail, Vlambeer). A free tool for press pages, built with feedback from journalists, and a good checklist of what belongs on one.
- [Independent Games Summit: Hitting the Bullseye: Crafting a Winning Strategy for Targeting Creators and Press](https://gdcvault.com/play/1035084/Independent-Games-Summit-Hitting-the) (Dana and Jenny (first names in the description)). The description, which is all we read, says to choose timing, audience and outreach from a competitive analysis, and calls "this streamer means this many sales" a misconception.
