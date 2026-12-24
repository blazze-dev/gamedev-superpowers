# The one-line hook

Also called: game hook, elevator pitch, one sentence pitch, short description, unique selling point, anchor, key image, two second test.

One line and one picture that a stranger can repeat to a friend. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/one-line-hook/

## Symptoms

- how do I describe my game in one sentence
- nobody stops at my posts
- people ask what kind of game it is
- my pitch takes five minutes
- my short description sounds generic

## Use it when

Before you build much, to compare ideas, and again before the store page, the trailer and each post. If nobody can repeat the idea after hearing it once, work on the line or on the idea. A sequel to a game people know can lean on its name instead.

## Not when

Do not promise a feature that is not in the build. Do not open with lore, a studio name or a feature list. Do not write answers for testers or report a test nobody ran. Do not use a generated picture as if it were the game. Do not claim that a hook guarantees sales.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- verb: whether people know what they would do
- twist: whether they remember it
- anchor: whether they know what kind of game it is
- image: whether they stop at all
- match of line and image: whether one look is enough
- length: how much is read before the thumb moves
- the game idea: some ideas cannot be made clear by better words
- place and people: whether the post reaches players who like this kind of game

## Shipping bar

What a shipped version does that a first working version leaves out: The short description says quickly what sets this game apart, names the genre, and leaves the feature list and the story arc for further down the page.

Signs of the first-try version, to look for in a render or a run:
- The line opens with the history of the world
- A list of features in place of one idea
- The genre cannot be guessed from the line
- Text about dates, such as Now Available

From [Store Page Written Description](https://partner.steamgames.com/doc/store/page/description).

## Targets and checks

Check every claim in the line against the running build. Shrink the image to 320 px wide and confirm that the subject can still be named. Have the person run the two-second test with at least five new people per version, and report how many named the action and how many named the subject. Keep the image the same when comparing two lines.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Play the build or read its content and list what the player does in the first ten minutes. Write ten candidate lines of at most 15 words that start from the player's action, use only things in the current build, and include the genre in words players use. Remove proper names, empty adjectives and second features. For each line name the one frame in the game that shows the same idea, and capture it without debug UI at the size of a feed post. Return the best three line and image pairs with the reason and the weakness of each. Prepare a two-second test sheet for the person to run on people who have not seen the game: show, hide, ask what you do and what you saw. Report the answers as counts. The person chooses the line and publishes it.

- **Unity:** Hide debug UI, pose the moment in the Game view at the target aspect, and save it with ScreenCapture.CaptureScreenshot, using superSize for a larger image.
- **Unreal:** Pause and frame the moment with the debug camera, then use HighResShot. Hide HUD widgets with a capture flag, not by editing the shipped HUD.
- **Godot:** Hide the UI CanvasLayer, wait for the frame to be drawn, then save get_viewport().get_texture().get_image() as PNG.

## Traps

Opening with the lore. A list of features, where nothing is first. A genre and a mood with no action: Joe Henson's example is "a charming cozy pixel-art game with a heartfelt story", which could be thousands of games. A picture and a line about two different things. A promise the game keeps for five minutes. Testing on friends who already know the game.

## In VR

A raw headset view looks shaky and cropped on a flat screen. Capture from a smoothed spectator camera and show the hands doing the action.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [The secrets to viral success in game marketing, according to Indie Game Joe](https://80.lv/articles/the-secrets-to-viral-success-in-game-marketing-according-to-indie-game-joe) (David Jagneaux, with Joe Henson, 80 Level, 2026). What a good sentence has to tell, with a weak and a strong example, from a co-creator of Don't Scream.
- [Don't Scream: jumpscaring a giant 'hook' to >100k sales in 2 weeks!](https://newsletter.gamediscover.co/p/dont-scream-jumpscaring-a-giant-hook) (Simon Carless, GameDiscoverCo, 2023). The wishlists, sales and refunds of a game built around one rule.
- [Indie Insights: Hooks and Anchors](https://www.gamedeveloper.com/business/indie-insights-hooks-and-anchors) (David Logan, 2020). Why the new part needs a familiar part beside it, with the hook and anchor of Spinch and other games.
- [What Sells on Steam: You Don't Need a Hook](https://www.youtube.com/watch?v=uiBDyZ-Pf2M) (Jonas Tyroller, 2025). The other side: its description claims that you do not need a gameplay hook, with chapters on experience and on why hooks are dangerous.
- [Thronefall's Paul Schnepf: "I Want to Take the Headache Out of Strategy Games"](https://int-magazine.com/interview/paul-schnepf-of-thronefall/) (Shu Chiba and Jini, I.N.T, 2025). What stands behind the plain store line of Thronefall: fewer headaches, for the players and for the makers.
- [Store Page Written Description](https://partner.steamgames.com/doc/store/page/description) (Valve, Steamworks). Valve's advice for the short description: what sets the game apart, the genre, and no full feature list.
- [More Feelings, Fewer Features: Showcasing Your Indie Game Through Messaging and Video](https://gdcvault.com/play/1026445/More-Feelings-Fewer-Features-Showcasing) (Derek Lieu, Dana Trebella, 2019). Its description says to show the feelings a game evokes, without leaning on features or on other games.
- [The Golden Rule of Game Promotion: No One Cares About Your Game](https://gdcvault.com/play/1028869/The-Golden-Rule-of-Game) (Thomas Reisenegger, 2023). Its description says that assuming nobody cares helps you focus posts, trailers and emails.
- [Make the Trailer Before the Game: A Marketing First Way to Prototype](https://gdcvault.com/play/1034289/Independent-Games-Summit-Make-the) (Derek Lieu, 2024). Its description proposes a mockup trailer during prototyping, to judge the appeal of an idea early.
