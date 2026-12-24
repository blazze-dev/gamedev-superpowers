# The first three seconds

Also called: video hook, first three seconds, audience retention, skip rate, average watch time, For You feed, recommendation system, viewed vs swiped away.

Open with the moment the clip is about, then keep the promise. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/first-three-seconds/

## Symptoms

- people swipe away right away
- my retention drops in the first seconds
- what is a good hook for a game video
- how does the TikTok algorithm work
- my videos never leave a few hundred views
- people leave after the hook

## Use it when

For anything that appears in a feed between other things: a short video, a GIF, the first image of a post. Also for the start of a long video, where the title made a promise and the opening should show it. It matters less for people who already chose to watch, such as a live show or a video for your own community.

## Not when

Do not state a target percentage as if a platform had published it. Do not write a hook the clip does not fulfill. Do not promise reach from a better opening. Do not quote a ranking rule from a marketing blog when the platform has its own page. Do not flash bright frames to get attention: it can harm viewers.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- first frame: whether the thumb stops
- motion: whether the picture says that something is happening
- clarity without sound: how many understand it muted
- payoff: how many stay after the hook
- length: how many reach the end
- text on screen: whether it can be read in time
- topic: whether these viewers care at all
- competition: what other videos are offered at that moment

## Targets and checks

Export the first three seconds as frames and confirm that the subject is visible in frame one and nameable by second three without sound. Check that every opening has its payoff later in the timeline. Compare skip rate, average watch time and finish rate for several posts of similar length, on one platform at a time. Report how many posts the comparison rests on.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Get the clip and, if available, its retention export. Extract the frames at 0, 0.5, 1, 2 and 3 seconds and state what each shows, muted. Flag black frames, logos, greetings and text longer than a viewer can read in the time it is shown. Find the strongest moment in the clip and draft two to four openings that start on it, each paired with the later shot that keeps its promise. Mark the steepest drop on the curve and name what is on screen then. Check the platform's current help page before stating how it ranks or counts, and give the date. Separate what a platform says from what other people claim. The person picks the version and posts it.

- **Unity:** Keep a scene or save for each strong moment, so that a clip starts in the middle of the action. Record with the Unity Recorder and leave a few seconds before and after for the edit.
- **Unreal:** Use the Replay System or a Sequencer take to capture one moment from several cameras, then cut in on the action. Warm up shaders and streaming first, so that frame one is clean.
- **Godot:** Add a debug command that loads a moment from a saved state, then record with --write-movie. Trim the frames in which the scene is still loading.

## Traps

Starting with a logo, a greeting or a fade from black. Putting the only explanation in the sound. Text that takes four seconds to read. A shocking first line that the clip never answers. Placing the key action under the buttons of the app. Looking only at the first three seconds when the curve falls at second eight. Judging an opening from one post.

## In VR

Start on the hands doing something. A first frame from a headset often shows an empty room or a turning head, so begin when the object is already held, with smoothed motion.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Introduction to the TikTok recommendation system](https://www.tiktok.com/safety/en/policies-and-engagement/recommendation-system?lang=en) (TikTok). The things TikTok says it predicts, including finishing, skipping and time spent, and the signals it uses.
- [How TikTok recommends videos #ForYou](https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?lang=en) (TikTok, 2020). Finishing a longer video is a strong sign of interest, and follower count is not a direct factor. An older statement.
- [Helping creators of all sizes break through](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through) (Instagram, 2025). Reels start with a small audience outside your followers and spread in steps. Names watch time, retention, likes and comments as signals.
- [Instagram media insights (Instagram Platform reference)](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) (Meta). The definition of skip rate: views skipped in the first 3 seconds, still marked as an estimate.
- [YouTube's Recommendation System](https://support.google.com/youtube/answer/16533387?hl=en) (YouTube Help). What the system is for, and why publishing hour and one failed experiment matter less than people believe.
- [Measure key moments for audience retention](https://support.google.com/youtube/answer/9314415?hl=en) (YouTube Help). How to read flat parts, dips and spikes, and the advice to move strong moments earlier.
- [Content tab insights tips: Shorts](https://support.google.com/youtube/answer/12942217?hl=en&co=YOUTUBE._YTVideoType%3Dshorts) (YouTube Help). The report on how many chose to view a Short and how many swiped away.
- [Creative best practices for performance ads](https://ads.tiktok.com/help/article/creative-best-practices?lang=en) (TikTok for Business, 2025). Where the advice about 3 and 6 seconds appears. It is written for paid ads.
- [Exploiting Fine-Grained Skip Behaviors for Micro-Video Recommendation](https://arxiv.org/abs/2504.03107) (Sanghyuck Lee, Sangkeun Park, Jaesung Lee, 2025). When people skip in public viewing data.
- [Why did this game's trailer spawn ~150k Steam wishlists?](https://newsletter.gamediscover.co/p/why-did-this-games-trailer-spawn) (Simon Carless, GameDiscoverCo, 2025). Quotes Joe Henson of Don't Scream Together on showing what a game is in three seconds of silence.
