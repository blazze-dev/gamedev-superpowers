# Capsule art

Also called: Steam capsule, small capsule, header capsule, key art, click-through rate, thumbnail legibility, artist brief, asset override.

Design the store picture at its smallest size first. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/capsule-art/

## Symptoms

- nobody clicks on my game on Steam
- lots of impressions but few visits
- you can't read the title in the search list
- what size is a Steam capsule
- is my capsule good
- Steam rejected my capsule image

## Use it when

Before the store page goes public, and again when the page gets many views and few visits. Also before a festival or launch, with enough weeks to compare. Start with the small capsule. If people click and then leave, the capsule did its job and the problem is on the page: screenshots, trailer, tags or price.

## Not when

Do not upload or publish. Do not add text beyond the name and official subtitle to a base capsule. Do not use a time-limited asset override as an A/B test: it exists to announce new content. Do not claim a change worked from a few days or a few hundred impressions. Do not imitate another game's logo or character.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- title size: whether the name survives at 120 x 45
- title contrast: whether letters separate from the art in gray
- number of subjects: one shape reads small, a crowd becomes texture
- separate small version: composed for its size, or shrunk
- genre signals: props, palette and pose that similar games share
- difference: what makes it stand out in a row of those games
- finish: illustration and lettering that look cared for
- tags: who is shown the capsule at all
- the page after the click: screenshots, trailer and price decide the rest
- test length: enough impressions to tell a change from noise

## Shipping bar

What a shipped version does that a first working version leaves out: The small capsule has a readable logo even at the smallest generated size, 120 x 45, which in most cases means that the logo nearly fills it.

Signs of the first-try version, to look for in a render or a run:
- The title cannot be read in search results
- The small capsule is the main illustration scaled down
- Quotes or other text beyond the title

From [Store Graphical Assets (Steamworks Documentation)](https://partner.steamgames.com/doc/store/assets/standard).

## Targets and checks

Confirm exact pixel sizes for each file. At 120 x 45 the title's letters are at least 8 px tall and somebody who does not know the game can type the name from the image. The grayscale copy keeps title and subject apart from the background. For a click test, compute the sample first: telling 1.0% from 1.3% needs about 20,000 impressions per version (80% power, 5% significance). Report impressions, visits and rate for each period and source, plus anything else that changed.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Open the platform's current asset page and note the date before you use any size. For Steam, take the 462 x 174 small capsule first. Downscale the file to 184 x 69 and 120 x 45 with a good filter and build a contact sheet: those sizes at 100%, a grayscale copy, and a list with at least 9 capsules of similar games. Measure the title height in pixels at 120 x 45 and its contrast against the pixels around it. Check content: only artwork, the game's name and an official subtitle, with no scores, awards, discounts, dates or calls to action. Report each failure with the file and the measurement. Propose layout changes such as a wider title, one subject or a plain area behind the letters. Write a one-page brief when an artist is needed. For a before and after comparison, record click-through by traffic source for equal periods with no sale, festival or other page change. The person chooses the art, hires the artist and publishes.

- **Unity:** Render the main character at 4K on a transparent background with a dedicated camera and an alpha render texture, as reference or cut-out for the artist. Do not ship a raw screenshot as the capsule.
- **Unreal:** Use Movie Render Queue or HighResShot with a custom depth mask to export the character without its background, as a layer for the illustration.
- **Godot:** Render the character in a SubViewport with transparent_bg on, at several times the final size, and save it with Image.save_png().

## Traps

Shrinking the big illustration instead of composing the small one. Using a screenshot. Letting the artist paint and then typing the title yourself. Hiding the title in detail of the same brightness. Changing capsule, tags and trailer in the same week, which leaves you with no idea what worked. Comparing a sale week with a quiet one. Copying old advice: Kingdom Workshop's capsule said "Add to wishlist", which the rules have banned since September 2022.

## In VR

Headset stores have their own sizes and rules, so read the current page of each one. Check the picture inside the headset too, at the distance and angle of the store panel.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Store Graphical Assets (Steamworks Documentation)](https://partner.steamgames.com/doc/store/assets/standard) (Valve). Every store size, where each one appears, and Valve's own good and bad example of a small capsule.
- [Graphical Asset Rules (Steamworks documentation)](https://partner.steamgames.com/doc/store/assets/rules) (Valve). What may not appear on a capsule since September 2022, and what a game loses if it ignores the rules.
- [Store Asset Override (Steamworks Documentation)](https://partner.steamgames.com/doc/store/assets/overrides) (Valve). The only way to put news on a capsule for a while. This page says up to 30 days and the rules page says 14, so check what Steamworks accepts.
- [Library Assets (Steamworks Documentation)](https://partner.steamgames.com/doc/store/assets/libraryassets) (Valve). Sizes and rules for the pictures people see after they own the game.
- [Store and Platform Traffic Reporting (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/traffic_reporting) (Valve). What an impression, a visit and the click-through rate really count, which you need before you compare two capsules.
- [UTM Analytics (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/utm_analytics) (Valve). How to give two pictures in a post or an ad separate links, and see the visits and wishlists each one brought.
- [How one new image increased sales 20-fold.](https://howtomarketagame.com/2020/04/13/how-one-new-image-increased-sales-by-20x/) (Chris Zukowski, 2020). Imagine Earth's two capsules and its sales graph, with a price range for hiring an artist.
- [How to drastically increase your game's daily wishlist rate](https://howtomarketagame.com/2020/12/21/how-to-increase-your-games-daily-wishlist-rate/) (Chris Zukowski, 2020). Kingdom Workshop replaced a screenshot with an illustrated dwarf and changed its tags, with the dates marked on its wishlist graph.
- [Was the Steam Summer Festival worth it?](https://howtomarketagame.com/2020/07/20/was-the-steam-summer-festival-worth-it/) (Chris Zukowski, 2020). Click-through rates reported by the developers of 56 games: average 0.61%, median 0.35%, best 3.95%.
- [How Steam users see your game](https://www.gamedeveloper.com/business/how-steam-users-see-your-game) (Chris Zukowski). Seven people were watched while they shopped on Steam: the capsule made them point, and the pop-up with screenshots made them click.
- [Does print size matter for reading? A review of findings from vision science and typography](https://doi.org/10.1167/11.5.8) (Gordon E. Legge, Charles A. Bigelow, 2011). The smallest letters people can read at full speed, from which we worked out the 8 pixel check.
