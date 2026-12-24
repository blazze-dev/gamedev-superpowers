# The squint test

Also called: squint test, low-pass, thumbnail read.

Blur the picture and only the important decisions survive. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/squint-test/

## Symptoms

- the image looks busy
- nothing stands out

## Use it when

Before every review of a screenshot, a capsule, a character or an interface, and whenever something looks busy. It does not replace a reading test for screens full of text.

## Not when

Do not use as the only test for text-heavy pages; they also need reading tests.

## Targets and checks

The most prominent region at 64 px is the intended focal point.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Before reviewing any image or UI, downscale to about 64 px wide and to grayscale. State the first and second most prominent regions and whether they match intent.

- **Unity:** Render the camera into a small RenderTexture, about 64 pixels wide with bilinear filtering, and show it in a corner of the Game view behind a debug key.
- **Unreal:** Set r.ScreenPercentage to a very low value for a moment, or add a debug Post Process Material that blurs and desaturates, and look at the result.
- **Godot:** Draw the scene in a SubViewport about 64 pixels wide and show its texture in a corner, with a small shader for grayscale.

## Traps

Judging only at 100% zoom with your nose on the canvas. Squinting at your own work after three hours, when you already know where everything is; flip it horizontally first so it looks new.

## In VR

Look through half-closed eyes in the headset as well. The edges of the lenses already blur, so the subject has to survive away from the center.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [The Practice and Science of Drawing](https://www.gutenberg.org/ebooks/14264) (Harold Speed, 1913). Harold Speed on seeing masses instead of outlines.
- [Vision and Art: The Biology of Seeing](https://openlibrary.org/works/OL8481890W) (Margaret Livingstone, 2002). How the visual system separates coarse structure from fine detail.
