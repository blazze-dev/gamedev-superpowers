# Posts that show the game

Also called: gif, gameplay clip, before and after, screenshot saturday, alt text, captions, social media post, capture mode.

Record the thing that moves, close enough to read on a phone. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/posts-that-show-the-game/

## Symptoms

- I never know what to post about my game
- my gifs get no likes
- how do I make a good gif of my game
- my work is not visual enough to post
- the clip looks blurry or tiny on a phone

## Use it when

Whenever something in the game changed and a stranger could see it. Good moments: a new enemy, a room that got its light, a weapon with a new sound, a bug you will remember. Wait when the change is only visible to you, when the clip gives away the best secret of the story, or when there is no store page yet to send people to.

## Not when

Do not post, reply or run a poll for the person. Do not show generated pictures or edited footage as if they were the game. Do not stage a bug or invent a story around one. Do not post spoilers, other people's art or a player's name without asking. Do not predict views or wishlists for a clip.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- framing: how large the action is on a phone
- first second: whether the thumb stops
- length: one event or several
- loop: whether it is watched twice
- kind of post: action, comparison, bug or question
- first line: what a stranger understands
- text size and captions: who can follow it without sound
- alt text: who can follow it without the picture
- reuse: how many chances a good clip gets

## Shipping bar

What a shipped version does that a first working version leaves out: The clip goes straight to the gameplay or the strongest visual idea, makes the viewer feel one thing quickly, and is rendered cleanly, with no blur or stutter.

Signs of the first-try version, to look for in a render or a run:
- Opens on a cutscene or slow shots with no gameplay
- The text says how long the game took instead of what it is
- Blurry, stuttering or badly compressed footage
- A whole trailer where one clip from it would do

From [2026 Tips for making your tweets go viral](https://howtomarketagame.com/2026/05/07/2026-tips-for-making-your-tweets-go-viral/).

## Targets and checks

Scale the clip to 360 px wide and take a still from the first second: the character, the action and all text must be readable. Watch it muted. Play the loop three times and look for a jump at the seam. Count black or logo frames at the start: there must be none. Read the alt text without the picture and check that it says what happens. Confirm that the footage comes from the current build.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Turn recent work into post drafts. Read the commits or notes since the last post and list changes a stranger could see. For each, propose one form: looping action, before and after, bug clip or question. Record at the game's native frame rate with debug drawing, editor and cursor hidden. Crop so that the main character fills about a quarter of the picture height. Export an MP4, plus a GIF only where the target needs one, and check the target's current size and length limits on its own page. Write one plain first line, one sentence of alt text that says who does what, and captions for any speech. Save drafts and clips in a folder and give the person the list. The person chooses, edits and posts.

- **Unity:** Use Unity Recorder for clean clips at a fixed frame rate. Add a capture mode that hides the debug interface and moves the camera closer.
- **Unreal:** Record in a standalone window with DisableAllScreenMessages and ShowFlag.HUD 0, or render a Sequencer shot with Movie Render Queue. Use a cine camera for close framing.
- **Godot:** Start with --write-movie out.avi for a clip with even frames, then convert it. Hide debug layers behind one exported flag.

## Traps

Showing the editor because it is true to your day. Starting with a logo or a slow camera move. Writing "been working on the inventory" with no picture of what changed. Asking a question whose answer you will ignore. Text only you can read, because you know what it says. Five hashtags where one plain sentence would do. Never using a good clip twice.

## In VR

Record a smoothed spectator camera with a narrower field of view. Raw headset video shakes and shows hands at the edge. For a before and after, replay the same recorded hand movement.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Building audience early with visuals-first development in Ooblets](https://www.gamedeveloper.com/business/building-audience-early-with-visuals-first-development-in-i-ooblets-i-) (Chris Priestman, with Rebecca Cordingley, 2017). The artist on how the first GIFs were made, which ones did well, and why they cannot guess which will.
- [On that super-viral "my indie game for 15 seconds" tweet](https://www.pushtotalk.gg/p/tamashika-viral-tweet) (Ryan K. Rigney, Push to Talk, 2025). A close look at one clip, with its maker, and at the luck and the angry replies that spread it.
- [From 400 to 20,000 wishlists with 1 video: How Tiktok can make your game go viral](https://www.gamedeveloper.com/game-platforms/from-400-to-20-000-wishlists-with-1-video-how-tiktok-can-make-your-game-go-viral) (Adrien Laurent, 2022). The same video twice with very different results, and what players do when you ask them for ideas.
- [2026 Tips for making your tweets go viral](https://howtomarketagame.com/2026/05/07/2026-tips-for-making-your-tweets-go-viral/) (Chris Zukowski, with IndieGameJoe, 2026). Advice on openings, captions and picture quality, with posts that failed and what the author would change.
- [Beta test your marketing](https://howtomarketagame.com/2021/11/14/beta-test-your-marketing/) (Chris Zukowski, 2021). One GIF tested in an easy place and reused in a hard one, with likes and wishlists side by side.
- [How a groin glitch led to the commercial release of Mount Your Friends](https://www.gamedeveloper.com/business/how-a-groin-glitch-led-to-the-commercial-release-of-i-mount-your-friends-i-) (Mike Rose, with Daniel Steger, 2014). A bug that drew a laughing crowd around a desk and convinced the developer to finish the game.
- [BBC Subtitle Guidelines](https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/) (BBC, Section 9.2, Size). Recommended text sizes for wide and vertical video, and how many people use subtitles.
- [Alternative Text](https://webaim.org/techniques/alttext/) (WebAIM). How to write a short description that does the job of the picture, with worked examples.
