# Trailers that show the game

Also called: game trailer, gameplay trailer, Steam trailer, cold open, shot list, HUD visible, microtrailer, trailer length.

Show what the player does before you show who made it. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/game-trailers/

## Symptoms

- nobody watches my trailer to the end
- people ask what you actually do in the game
- my trailer looks great but gets no wishlists
- how long should a Steam trailer be
- the trailer opens with our logo
- I have hours of footage and no trailer

## Use it when

For the first trailer on any store page, as soon as you have a minute of play that is honest about the game. Recut it when the game looks clearly better. A story teaser suits a show, a known series or the second slot on the page. If the core action still changes every week, start with a simple cut of raw play and replace it later.

## Not when

Do not open on a logo, a black frame or a camera move without a player. Do not present cinematic or edited footage as gameplay, or show features that are not in the game. Do not use music, fonts or clips without a license on file. Do not promise that a cut will raise wishlists.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- first shot: whether a visitor knows the genre at once
- seconds before play: how many skip or leave
- interface on screen: how fast the genre is recognized
- shot length: whether a stranger can read the action
- variety: whether there seems to be more to do
- sound: what is lost for people who watch muted
- slot on the page: the first two trailers come before the screenshots
- footage: whether the play itself is clear, which no edit repairs

## Shipping bar

What a shipped version does that a first working version leaves out: The first trailer is mostly gameplay from the player's own view, understandable without sound, and makes its point inside the ten seconds a visitor may give it.

Signs of the first-try version, to look for in a render or a run:
- A logo or black screen in the first seconds
- No interface and no visible player action
- A story line that must be read before anything happens
- The best moment sits in the last ten seconds

From [Trailers (Steamworks documentation)](https://partner.steamgames.com/doc/store/trailer).

## Targets and checks

Extract a frame per second and label each one: report the first second of play, and how many of the first ten show play. Watch it muted at the size of a store player. Check that every shot can be reproduced in the current build. Confirm the file with ffprobe: size, frame rate, bitrate, codecs. After the change, compare wishlists per store visit for equal periods and list other events in those weeks.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Read Valve's current trailer page and note the date. Watch or sample the existing trailer and list every clip with start, length and kind: play, scenery, text, logo, title. Report the seconds before the first play and the seconds of play among the first ten. Propose a new order as a shot list in which each shot has a player verb. Build a repeatable capture setup: fixed resolution and frame rate, a clean build without debug text, seeds or saves that load each shot. Export at up to 1920x1080, 30 or 60 fps, 5,000 Kbps or more, H.264 with AAC. Draft the wishlist line and suggest the store category. The person approves the cut, uploads it and publishes.

- **Unity:** Capture with the Unity Recorder package at a fixed frame rate and 1920x1080. Load each shot from a scene or save made for it, and turn off the development build watermark, console and debug overlays.
- **Unreal:** Record play with Take Recorder and render through Movie Render Queue, or capture a Shipping build. Do not show a cinematic camera as gameplay: use the player camera for the shots that sell play.
- **Godot:** Run with --write-movie and --fixed-fps 60 to write every frame without drops. Movie Maker mode is not real time, so drive the shot from recorded input or an AnimationPlayer.

## Traps

Opening with logos, a black screen or a slow camera move. Hiding the interface so well that nobody can tell the genre. Shots too short to read. Repeating one kind of moment for a minute. A joke or an explanation that only works with sound. Footage that looks better than the game people will download. Leaving a three year old trailer in first place.

## In VR

Raw headset video shakes and is cropped by the eye. Capture a smoothed spectator view that keeps the hands in frame, and mark mixed reality shots as such. Never smooth so much that the movement in the game looks different.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Trailers (Steamworks documentation)](https://partner.steamgames.com/doc/store/trailer) (Valve). What Valve recommends for the first trailer, the ten second warning, the order of trailers on the page and the file format.
- [How Steam users see your game](https://www.gamedeveloper.com/business/how-steam-users-see-your-game) (Chris Zukowski). Seven recorded shopping sessions, with people skipping through trailers in search of play.
- [Game trailers: breaking down a key discovery mistake](https://newsletter.gamediscover.co/p/game-trailers-breaking-down-a-key) (Simon Carless, with Derek Lieu, 2022). Why a slow reveal suits a show and fails on a store page, and how a few seconds of play up front help.
- [The Simplest Trailer to Make For Your Steam Page](https://www.gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page) (Derek Lieu, 2021). A first trailer from raw play: show the loop, keep the interface on, hold shots for three to five seconds.
- [The art of making great game trailers](https://www.pcgamer.com/the-art-of-making-effective-game-trailers) (PC Gamer, with Derek Lieu, 2018). How five hours of capture became a trailer of under two minutes, and why Lieu worries little about exact length.
- [Why did this game's trailer spawn ~150k Steam wishlists?](https://newsletter.gamediscover.co/p/why-did-this-games-trailer-spawn) (Simon Carless, GameDiscoverCo, 2025). A 2025 case where people understood the game from the first second of the trailer. Part of it is for subscribers.
- [Valve won't let devs frontload Steam screenshot galleries with a dozen trailers anymore](https://www.pcgamer.com/valve-wont-let-devs-frontload-steam-screenshot-galleries-with-a-dozen-trailers-anymore-says-many-dont-know-how-best-to-manage-the-space/) (PC Gamer, 2023). Quotes Valve asking developers to save logos and story for later in the trailer, once a player is interested.
- [More Feelings, Fewer Features: Showcasing Your Indie Game Through Messaging and Video](https://gdcvault.com/play/1026445/More-Feelings-Fewer-Features-Showcasing) (Derek Lieu, Dana Trebella, 2019). Its description promises a step by step way to find a game's message and show its hook in a trailer.
