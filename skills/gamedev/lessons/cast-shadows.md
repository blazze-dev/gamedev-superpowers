# Cast and contact shadows

Also called: cast shadow, contact shadow, penumbra, ambient occlusion.

A shadow is what glues a thing to its world. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/cast-shadows/

## Symptoms

- object floats
- looks composited
- looks fake

## Use it when

When objects or characters float, in composited key art and in generated images. Flat interfaces and icons may leave both out.

## Not when

Flat UI and icon work may omit both.

## Targets and checks

Shadow direction vectors agree within a few degrees; min luminance sits at contact. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Give every grounded object a contact occlusion (tight, dark, under 5% of object size) plus a directional cast shadow with penumbra growing with distance. All cast directions share one light.

- **Unity:** Turn on Contact Shadows in HDRP, or use SSAO plus a blob or decal under characters in URP, on top of the main shadow map.
- **Unreal:** Set Contact Shadow Length on the light, and add a capsule shadow or ambient occlusion where the shadow map is too coarse at the feet.
- **Godot:** Enable SSAO in the Environment for the contact, and lower the shadow bias of the light if shadows detach from the feet.

## Traps

One blurry gray ellipse under everything. Pure black shadows outdoors, where the sky fills them. Leaving out the contact shadow because it looks like a small detail.

## In VR

A shadow under hands and held objects tells the player how high they are. A cheap blob shadow does this where real ones cost too much.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Lights and Shadows](https://ciechanow.ski/lights-and-shadows/) (Bartosz Ciechanowski, 2020). Drag lamps and watch penumbras form. Superb.
- [How to Render](https://openlibrary.org/works/OL24341734W) (Scott Robertson and Thomas Bertling, 2014). How to construct shadows exactly.
- [Checker shadow illusion](https://en.wikipedia.org/wiki/Checker_shadow_illusion) (Wikipedia, after Edward Adelson). Shadows change how you judge everything under them.
