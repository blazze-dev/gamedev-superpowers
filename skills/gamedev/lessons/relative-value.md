# Value is relative

Also called: simultaneous contrast, lightness constancy, checker shadow.

The same gray looks light on black and dark on white. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/relative-value/

## Symptoms

- light does not glow
- highlight looks dull

## Use it when

When a lamp, a pickup or a highlight does not glow although it is nearly white, and when interface grays move from a light to a dark theme. Do not darken what the player still has to read.

## Not when

Do not crush surrounding detail the viewer needs.

## Targets and checks

Local contrast ratio of element to surround rises while element value is unchanged. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

To make an element look brighter when it is near maximum, lower the lightness of the surround within about two element widths, with a soft falloff.

- **Unity:** Lower the surroundings with a Light Layer, a vignette or a darker decal around the object before you raise emission and bloom.
- **Unreal:** Darken the surroundings with a decal, a lower fill light or a vignette before you raise emissive strength and bloom.
- **Godot:** Darken the surroundings with a Decal, less ambient light or a negative light before you raise emission energy and glow.

## Traps

Fixing a dull highlight by adding more white. Choosing UI grays on a white page and reusing them on a dark theme. Trusting your eye on a single patch after a long session: look away, then back.

## In VR

Screens in a headset are the only light the eyes get, so a dark surround makes a mid tone look very bright. That is cheaper than bloom.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Checker shadow illusion](https://en.wikipedia.org/wiki/Checker_shadow_illusion) (Wikipedia, after Edward Adelson). See it, then check it.
- [Interaction of Color](https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/) (Josef Albers, 1963). The classic set of exercises on how neighbors change a color.
- [The Dimensions of Colour](http://www.huevaluechroma.com/) (David Briggs). Lightness and brightness, defined carefully.
