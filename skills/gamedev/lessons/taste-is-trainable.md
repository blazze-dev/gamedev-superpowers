# Taste is trainable

Also called: visual literacy, perceptual learning.

You already react to good pictures; the missing part is knowing what you reacted to. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/taste-is-trainable/

## Symptoms

- I have no taste
- I do not know why it looks bad

## Use it when

When you can tell that a screen looks wrong but not why, and before you hire or brief an artist. Use it as a habit through a project, a few minutes a day, not as a fix the night before a deadline.

## Not when

Do not present ten variants at once; the comparison is lost.

## Targets and checks

The user can state the difference in one sentence naming a visual property.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

When a user cannot say what is wrong with a visual, offer two variants that differ in one property and name the property after they choose.

- **Unity:** Keep two variants of a scene as Prefab Variants or two Volume profiles, and switch them with one key in Play mode, so that a comparison takes a second.
- **Unreal:** Save two Level Sequences or two Post Process Volume settings and toggle them in the editor. Take both pictures with HighResShot from the same camera.
- **Godot:** Give a scene two Environment resources and swap them on the WorldEnvironment node with one input action. Save both pictures from the viewport texture.

## Traps

Waiting to feel talented before starting. Consuming thousands of images without ever stopping on one. Treating "it's subjective" as the end of the discussion: preferences vary, yet a muddy value range or a misaligned column is visible to anyone who has learned to look.

## In VR

Compare in the headset. A pair judged on a monitor misses scale, stereo depth and lens blur toward the edges.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Experiencing Art: The Influence of Expertise and Painting Abstraction Level](https://pmc.ncbi.nlm.nih.gov/articles/PMC3170917) (Pihko et al., 2011). What changed between experts and laypeople, and what did not.
- [The Influence of Art Expertise and Training on Emotion and Preference Ratings](https://pmc.ncbi.nlm.nih.gov/articles/PMC4526639) (van Paasschen et al., 2015). A short art lesson moved novices only slightly.
- [Learning Concepts and Categories: Is Spacing the "Enemy of Induction"?](https://doi.org/10.1111/j.1467-9280.2008.02127.x) (Kornell and Bjork, 2008). Mixing painters while studying helped people recognize their styles later. The drills on the Art page mix topics for this reason.
