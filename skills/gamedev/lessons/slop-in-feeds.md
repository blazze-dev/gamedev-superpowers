# Slop in the feeds

Also called: AI slop, inauthentic content, YouTube monetization policy, AI label, mass-produced content, original content, TikTok AI-generated content, reach.

Platforms act against clips that feel the same, whatever tool made them. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/slop-in-feeds/

## Symptoms

- my views dropped and I blame AI videos
- people say my trailer is AI and it is not
- can I post 10 AI clips a day
- do I have to label AI on YouTube
- YouTube says my content is inauthentic
- our clips all look the same

## Use it when

When you plan a series of clips, when you are tempted to post ten versions of one video, or when your reach falls and somebody blames AI. Also before you put generated footage, voices or music in a public clip. If you do not want ad money from a channel, the rules on reach and labels matter more to you than the ones on monetization.

## Not when

Do not mass-produce variants of one clip, or change only the caption, border, speed or background. Do not hide generated material or suggest ways around a label. Do not state that a platform punished an account without evidence from its own notices. Do not quote a share of AI content in feeds without the method and date.

## Levers

Everything that moves this result. A complaint usually involves more than one, so check each against the project before choosing.

- variety: what changes between two clips, in event and not in wrapping
- origin: recorded in the game, or generated
- label: whether one is required, and what your own note adds
- proof: cursor, editor, mistakes, a person
- pace: how many clips you can make different
- first seconds: whether the clip looks like a template
- platform: each has its own rule for money, reach and labels

## Shipping bar

What a shipped version does that a first working version leaves out: Videos may share an intro and a format, but the substance of each one differs: a distinct storyline, focus or concept, with something of value to the viewer.

Signs of the first-try version, to look for in a render or a run:
- The same situation with the same outcome in video after video
- Slideshows or scrolling text with little story or comment
- AI clips from a generic template with no view of your own
- Clips copied from another source with nothing significant added

From [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392).

## Targets and checks

Compare the last twelve clips pairwise: no two may share opening, event and ending. Check each generated element against the platform's label rule, with the date you read it. Confirm that raw footage exists for every gameplay clip. Compare views, watch time and followers before and after a change over at least ten clips, and report the spread, not one viral or dead post.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Audit the person's last twelve clips as a set. For each, note the opening shot, the event, the ending, the text template and the source of the footage, then mark pairs that share all of them. Propose the next clips from moments in the current build that the set does not show yet. Capture real gameplay; do not generate footage that could pass for gameplay. Before advising on labels, reach or money, read the platform's own current page and note the date. For every clip that uses generated images, voice, music or realistic scenes, write down what was generated and which label rule applies. Draft a short plain sentence on how the clip was made for the person to post if viewers ask. Leave uploading, labels and replies to the person.

- **Unity:** Record from Play mode with the Unity Recorder, or capture a build. Add a list of capture scenes so that each clip starts in a different place and state. Keep the raw take as proof.
- **Unreal:** Record with Take Recorder and render with Movie Render Queue, or capture the packaged build. Keep the level sequence and the raw take as proof that it is real footage.
- **Godot:** Run with --write-movie, or capture a build. Save the input or replay with the clip, so that the moment can be shown again from the editor.

## Traps

Posting one clip with twelve captions. Changing the background and calling it new. Hiding generated footage and being found out in the comments. Answering "is this AI?" with anger instead of with a screen recording. Reading one bad week as a punishment for AI. Copying a popular format so closely that only the logo is yours.

## In VR

Mixed-reality or over-the-shoulder footage shows a real player with a real headset, which gives doubtful viewers something to check. Keep that take next to the first-person one.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392) (YouTube). The rule itself, with examples of what may and may not earn ad money. Read in December 2026.
- [Disclosing use of GenAI content](https://support.google.com/youtube/answer/14328491) (YouTube). Lists what needs a label and what does not, with gameplay footage on the exempt side.
- [YouTube clarifies policies around AI slop and upsetting videos](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/) (Sarah Perez, TechCrunch, 2026). The July 2026 wording and how YouTube's trust and safety chief explains its aim.
- [Rewarding Original Creators on Facebook](https://about.fb.com/news/2026/03/rewarding-original-creators-on-facebook/) (Meta, 2026). What Facebook counts as original, what it ranks lower, and Meta's own figures on the result.
- [More ways to spot, shape and understand AI-generated content](https://newsroom.tiktok.com/more-ways-to-spot-shape-and-understand-ai-generated-content?lang=en-GB) (TikTok, 2025). The announced control for seeing less AI content, the label count and the limits of labels.
- [Pinterest rolls out new tools to give users more control over GenAI content](https://newsroom.pinterest.com/en-gb/news/pinterest-rolls-out-new-tools-to-give-users-more-control-over-gen-ai-content/) (Pinterest, 2025). A setting to see fewer generated images by category, art and entertainment included.
- [AI Slop Report: The Global Rise of Low-Quality AI Videos](https://www.kapwing.com/blog/ai-slop-report-the-global-rise-of-low-quality-ai-videos/) (Liam Curtis, Kapwing, 2025). The origin of the "one in five Shorts" figure, with its small method: one new account, 500 videos.
- [Perceptual Judgments of Video Authenticity: An Examination of Viewing Duration, Confidence, Content, and Strategies](https://farid.berkeley.edu/downloads/publications/cvprw26a.pdf) (Catherine E. Davodi, Sarah Barrington, Hany Farid, Emily A. Cooper, 2026). 376 people judged real and generated clips: more time exposes fakes and does not raise trust in real video. Stock scenes, not games.
- [AI labels reduce social media engagement](https://www.cbs.dk/en/latest/ai-labels-reduce-social-media-engagement) (Copenhagen Business School, 2026). The same posts with different labels: the drop was largest for emotional posts and smaller for factual ones.
- [AI disclosures and social media disengagement](https://ssir.org/articles/entry/ai-disclosures-social-media-disengagement) (Chana R. Schoenberger, Stanford Social Innovation Review, 2026). A study of about a million TikTok posts, and why a detailed note from the creator does less harm than a bare label.
- [YouTube's AI slop purge is punishing the human creators who never showed their faces](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage) (Ana Maria Constantin, The Next Web, 2026). Reports 16 channels closed in January 2026 and complaints from people caught by mistake. It rests on creators' accounts, not on data from YouTube.
