# Arcs and easing

Also called: arc, ease-out, cubic-bezier, breakdown.

Joints rotate, so living things move in curves. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/arcs-and-easing/

## Symptoms

- UI animation feels slow
- animation looks mechanical

## Use it when

When a hand, a head or a camera moves like a crane, and when you pick curves for menus. Machines and glitches may move in straight lines.

## Not when

Mechanical and glitch styles may use straight or stepped motion.

## Targets and checks

Plotted path of hands and head is curved; 50% of UI travel happens in the first third of the duration. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Route end-effectors along arcs by inserting an off-line breakdown pose. UI: ease-out 150-300 ms for entry, ease-in 100-200 ms for exit. Never ease-in on direct input response.

- **Unity:** Look at the path of the hand with a Trail Renderer or the Animation Rigging gizmos, and add a breakdown key off the straight line.
- **Unreal:** Turn on motion trails in Sequencer’s Animation Mode, and add a breakdown key off the straight line. Use curve assets for widgets.
- **Godot:** Draw the path of the hand with an ImmediateMesh while you scrub, and add a key off the straight line. Use Tween with EASE_OUT for menus.

## Traps

Straight paths for hands and heads. Ease-in on a button, which feels like lag. Bounce on everything.

## In VR

Never ease the player’s own head or hands. Ease panels and props, and keep camera moves out of it.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [The Animator's Survival Kit](https://en.wikipedia.org/wiki/The_Animator%27s_Survival_Kit) (Richard Williams, 2001). Arcs and breakdown poses.
- [The Illusion of Life: Disney Animation](https://en.wikipedia.org/wiki/The_Illusion_of_Life) (Frank Thomas, Ollie Johnston, 1981). Arcs as one of the twelve principles.
- [The Illusion of Life](https://the12principles.tumblr.com/) (Cento Lodigiani, 2014). See the arcs principle in motion.
