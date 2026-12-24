# Devlogs

Also called: devlog, development log, youtube channel, dev diary, steam announcements, utm link, wishlists, build in public.

Decide whether you are talking to players or to other developers. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/devlogs/

## Symptoms

- my devlog gets views but no wishlists
- only other developers watch my videos
- should I start a youtube channel for my game
- what should I write in a devlog
- devlogs take too much time
- nobody reads my updates

## Use it when

Video, when you enjoy making videos and would do it for a year even if the game got nothing from it. Text, when players already follow you and want news. Skip both if you need wishlists this month: a demo, a festival or a creator with the right audience is quicker.

## Not when

Do not count developer comments as player interest, and do not report views as success. Do not write in a voice the person does not use, invent struggles or anecdotes, or announce unconfirmed features. Do not recommend a weekly schedule without asking how many hours there are. Do not present another developer's wishlist rate as a forecast.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- subject and title: whether players or developers come
- first seconds: whether a stranger stays
- game on screen: how much of the video shows play
- store link: how many interested viewers reach the page
- genre match: whether the channel's viewers play this kind of game
- format: a text costs hours, a video costs days
- rhythm: what the team can hold
- demo: gives other creators a reason to do the talking
- store page: how many visits become wishlists

## Targets and checks

Show the title and thumbnail alone and check that they say what is seen in the game. Confirm the game is on screen in the first ten seconds and named aloud. Open the store link in a private window and check that it reaches the right page and that the parameters appear in the UTM report. Sort the last 50 comments into players and developers. After five posts, compare wishlists per hour with the other channels.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Before drafting a devlog, ask who it is for: players of the genre, developers, or people who already follow the game. Write title, first ten seconds and call to action for that one reader. Build the material from the real history: read the commit log, changelog and screenshots since the last post, and list changes a player could see. Keep internal work out unless the reader is a developer. For video, deliver a shot list with the scene, the camera and the seconds of each clip, plus a script in the person's own words that they will edit. For text, deliver one topic per post, an image or GIF every few paragraphs and plain notes. Put the store link first, with UTM parameters. Never state a date or a feature the person has not confirmed. Set up a sheet with hours spent, views, visits and wishlists per post, and propose a review after five. Do not publish, upload or reply in the person's name.

- **Unity:** Record with the Unity Recorder package at a fixed frame rate from a scene without debug overlays, and keep a saved scene and camera for before and after shots.
- **Unreal:** Capture with Movie Render Queue from a Level Sequence, and hide on-screen debug text with the console command DisableAllScreenMessages. Keep one level and camera for before and after shots.
- **Godot:** Record with Movie Maker mode, which writes frames at a steady rate, and hide debug nodes behind a project setting. Keep one scene and camera for before and after shots.

## Traps

Reading kind comments from developers as demand. Titles with "Devlog #12", which tell a stranger they are eleven videos late. Naming the game once, at the end. Promising features on camera that may be cut. A store page that does not exist yet when the video takes off. Letting the video schedule decide what you build.

## In VR

Film a smoothed spectator camera, since raw headset footage shakes. Show hands and what they touch, because a flat video hides the thing that makes VR interesting.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [What Jonas Tyroller’s Games reveal about the Steam Algorithm](https://howtomarketagame.com/2024/10/07/what-jonas-tyrollers-games-reveal-about-the-steam-algorithm/) (Chris Zukowski, How To Market A Game, 2024, The part on whether a YouTube audience is worth building). One developer with a large channel compares three games and says what the videos did for each.
- [Deconstructing the underwhelming launch of a automation builder game](https://howtomarketagame.com/2023/10/31/deconstructing-the-underwhelming-launch-of-a-automation-builder-game/) (Chris Zukowski, How To Market A Game, 2023). Forge Industry: a team marketing through YouTube finds that its viewers are developers. Also the source of the five-video test.
- [Deep dive: how Thronefall went 'minimal' to hit 300k sales](https://newsletter.gamediscover.co/p/deep-dive-how-thronefall-went-minimal) (Simon Carless, GameDiscoverCo, 2023). The other half of the story: a devlog brought many early players, and the demo in Next Fest made the spike.
- [Make Your Indie Game Go Viral](https://www.youtube.com/watch?v=2BsC1ywTHKU) (Jonas Tyroller, with Gavin Eisenbeisz, 2025, From 53:31, on having your own channel). Two developers with big channels talk about what a channel does for a game. Our case study of Cuffbust takes Eisenbeisz's numbers from their interviews.
- [Frequently Asked Questions (FAQ) about marketing your game](https://howtomarketagame.com/2023/03/14/frequently-asked-question-about-marketing-your-game/) (Chris Zukowski, How To Market A Game, 2023). The hard line on YouTube: it can work, and it is close to a full-time job.
- ['Dev Logs' give a window into the fun and messy world of game development](https://www.npr.org/2025/06/03/nx-s1-5422235/dev-logs-give-a-window-into-the-fun-and-messy-world-of-game-development) (Vincent Acovino, NPR, 2025). The case for them, with Kevin Andersson, who filmed years of work on PaperKlay, and Mark Brown on why people like to look inside.
- [Friday Facts #1](https://www.factorio.com/blog/post/fff-1) (Wube Software). The first post of a very long written devlog, and the reason for starting: the team felt it had done a poor job of telling players about its progress.
- [Factorio blog](https://www.factorio.com/blog/) (Wube Software). Hundreds of posts to study, from new enemies to a table-top version of the game.
- [Introducing devlogs](https://itch.io/updates/introducing-devlogs) (itch.io, 2017). How written logs on itch.io reach followers and the site's feed.
- [UTM Analytics (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/utm_analytics) (Valve). How to give each video its own link, and which visits Steam cannot connect to a wishlist.
