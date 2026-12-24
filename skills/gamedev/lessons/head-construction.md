# Constructing a head

Also called: Loomis head, facial proportions, brow line.

Eyes sit halfway down, and other surprises. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/head-construction/

## Symptoms

- face looks off
- portrait looks wrong

## Use it when

When a face looks off and you cannot say why, for portraits, sculpts and character creators. Cute styles move the eyes down and make them larger on purpose.

## Not when

Stylized faces move the eyes down and enlarge them for youth.

## Targets and checks

Landmark ratios within 3% of target for generic heads. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Place eye line at 50% of head height, nose base at about 70-72%, mouth at about 80-83%, head width about five eye widths. Then apply individual offsets.

- **Unity:** Check a sculpt with an orthographic Scene view and guide lines at half the head height, before you judge its expression.
- **Unreal:** Check a sculpt in the front orthographic view with guide lines at half the head height. MetaHuman faces are a useful average to compare with.
- **Godot:** Check a sculpt in the front orthogonal view with guide lines at half the head height, before you judge its expression.

## Traps

Eyes too high, with a skull cut off flat above. Drawing features before the head shape and tilt are set. Both sides identical in a turned head.

## In VR

A face at talking distance gets the closest look of any asset. Check it from below and above eye level, not only from the front.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Drawing the Head and Hands](https://openlibrary.org/works/OL11359032W) (Andrew Loomis, 1956). The ball-and-plane method, start to finish.
- [Drawing on the Right Side of the Brain](https://openlibrary.org/works/OL12164892W) (Betty Edwards, 1979). Why we cut off the skull without noticing.
- [Free Video Library](https://www.ctrlpaint.com/library) (Ctrl+Paint). Free videos on digital drawing basics.
