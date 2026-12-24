# Measuring social media

Also called: utm, wishlist attribution, tracked visits, in-app browser, lift, baseline, conversion rate, wishlists per view, a/b test.

Know what the report can see, then test for what it cannot. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/measuring-social/

## Symptoms

- my video got 100k views but UTM shows no wishlists
- which social network brings wishlists
- Steam UTM shows visits but zero conversions
- how many wishlists per view is normal
- did that Reddit post help or was it the festival

## Use it when

When you post in more than one place and must choose where the next month goes, before paying for ads or a creator, and after any spike you want to repeat. With only a handful of wishlists a week, skip the arithmetic and ask new players where they heard of the game.

## Not when

Do not call a post useless because its UTM count is low. Do not scale the UTM count by a factor from another game, give wishlists per view without the range, or rank posts whose lifts are within the noise. Do not store personal data, or try to identify who wishlisted. Do not build a rewards program on UTM: Valve warns that it is easy to abuse.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- link labels: which posts can be told apart
- place: how many visitors are signed in where they tap
- call to action: whether people know the name to search for later
- name of the game: how easily it is found by searching
- timing: one push at a time keeps the weeks comparable
- window: 72 hours for UTM, a week or more for lift
- baseline: how quiet the days before were
- sample: how small a difference can be seen
- store page: turns the same visit into more wishlists

## Shipping bar

What a shipped version does that a first working version leaves out: Every outside link is labeled and has passed Steam's test tool, and results are read after conversions are final, with the known limits written beside them.

Signs of the first-try version, to look for in a render or a run:
- The same place appears under three spellings
- A report made on the day of the post
- Untracked visitors are treated as uninterested

From [UTM Analytics (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/utm_analytics).

## Targets and checks

Pass every link through the "Test a UTM Link" tool in Steamworks and open it on a phone and a computer. Recompute one lift by hand from the raw days. Check that the report was read at least four days after the last visit. Check that the 14 quiet days hold no sale, festival or other post. Confirm that the conclusion gives a range and names any other event in the window.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Read Valve's UTM page and note the date. Write one naming table for sources, campaigns and contents, lower case, and generate the links from it. Ask for the daily wishlist export, the UTM CSV and the dates of posts, sales, festivals and creator videos. For each post report side by side: views, total visits, tracked visits, UTM wishlists, lift over the previous 14 quiet days, and the noise of that lift. Do not add UTM wishlists to lift, because lift already contains them. Mark any window that overlaps another event as mixed. Propose one test at a time with its length written down before it starts. Never post, message a creator, spend on ads or add tracking to the game: the person decides.

- **Unity:** In a demo, open the store page with Application.OpenURL and a link labeled utm_source=demo. Keep the address in a config asset so it can change without touching code.
- **Unreal:** In a demo, open the labeled store page with FPlatformProcess::LaunchURL or the Launch URL node. Keep the address in a data asset or config file.
- **Godot:** In a demo, open the labeled store page with OS.shell_open. Keep the address in a Resource or project setting.

## Traps

Judging a clip by UTM wishlists alone. Reading the report the same evening: Steam finalizes conversions four days after the visit. Naming one source TikTok, tiktok and tt. Posting everywhere on one day, so nothing can be separated. Watching a test and stopping the moment it looks good. Ranking places by views. Forgetting that very small campaigns are hidden in the breakdown for privacy.

## In VR

Someone who sees the clip on a phone buys on a headset or a computer, so expect the link report to miss a lot. Rely on lift, and on asking players.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [UTM Analytics (Steamworks Documentation)](https://partner.steamgames.com/doc/marketing/utm_analytics) (Valve, "Conversions" and "Known Challenges"). What counts as a tracked visit, the 72-hour window, and why social apps hide much of the result.
- [Wishlist Reporting](https://partner.steamgames.com/doc/marketing/wishlist/reporting) (Valve). The daily and regional data you need for lift, and the monthly cohorts that show later whether wishlists became sales.
- [How to use Steam’s UTM feature to track the number of wishlists and sales your marketing is generating](https://howtomarketagame.com/2021/04/14/how-to-use-steams-utm-feature-to-track-the-number-of-wishlists-and-sales-your-marketing-is-generating/) (Chris Zukowski, 2021). A small test with nine developers on Twitter: about 90% of visitors were not signed in, and five wishlists were tracked in total.
- [2026 Tips for making your tweets go viral](https://howtomarketagame.com/2026/05/07/2026-tips-for-making-your-tweets-go-viral/) (Chris Zukowski, with IndieGameJoe, 2026, the table under "How many wishlists"). Views and self-reported wishlists for eight games shared by one account, so you can see how wide the range is.
- [This game used TikTok to get 120m views, 60k Steam wishlists!](https://www.gamedeveloper.com/game-platforms/this-game-used-tiktok-to-get-120m-views-60k-steam-wishlists-) (Simon Carless, with Alex Estevan of Round Toast Studios, 2022). Mortal Rite's own totals: 126 million views and 61,749 wishlists, from a team with one person on marketing.
- [Danchi Days: 3600 wishlists through Reddit Ads... was it worth the money??](https://buttondown.com/melodicambient/archive/danchi-days-3600-wishlists-through-reddit-ads-was) (Melos Han-Tani, 2026). A developer sets tracked wishlists beside an estimate of the total, then returns after launch to report that they converted poorly.
- [The Unfavorable Economics of Measuring the Returns to Advertising](https://doi.org/10.1093/qje/qjv023) (Randall A. Lewis, Justin M. Rao, 2015, the abstract). Twenty-five large field experiments that show how blurry the return on advertising stays even with huge samples.
- [How Not To Run an A/B Test](https://www.evanmiller.org/how-not-to-run-an-ab-test.html) (Evan Miller, 2010). Why stopping a test the moment it looks good produces false winners.
- [iOS Privacy: Instagram and Facebook can track anything you do on any website in their in-app browser](https://krausefx.com/blog/ios-privacy-instagram-and-facebook-can-track-anything-you-do-on-any-website-in-their-in-app-browser) (Felix Krause, 2022). Shows that these apps open links in a browser of their own instead of Safari.
