# Art direction

Also called: art direction, style guide, pillars, key art.

Writing the rules, so that ten people make one picture. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/art-direction/

## Symptoms

- how do I keep art consistent
- directing artists

## Use it when

As soon as more than one person, pack or tool makes assets. Do not write a rule that nobody has broken.

## Not when

Do not add rules that no asset has violated.

## Targets and checks

Every rejection cites a rule; contact sheet shows no outlier in value, chroma, edge or detail. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Write: 3 pillars, 1 key image, rules per parameter with numeric ranges, 3+ negative examples. Review assets on a contact sheet at final size and lighting.

- **Unity:** Build one review scene with the final light and camera that shows all assets side by side, and look at every new one there.
- **Unreal:** Build one review level with the final light and camera that shows all assets side by side, and look at every new one there.
- **Godot:** Build one review scene with the final Environment and camera that shows all assets side by side, and look at every new one there.

## Traps

Pillars so vague that they fit everything ("epic, fun, unique"). A style guide nobody opens. Approving things one at a time on a white background.

## In VR

Hold the review in the headset. A lineup that matches on a monitor can fall apart in scale and texture sharpness.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Dota 2 Workshop — Character Art Guide](https://help.steampowered.com/en/faqs/view/0688-7692-4D5A-1935) (Valve). A public style guide, precise enough to follow.
- [The Art of 'Overwatch': Evolving a Legacy](https://gdcvault.com/play/1024268/) (Bill Petras and Arnold Tsang, 2017). How a look is found and defended.
- [The Art of Firewatch](https://gdcvault.com/play/1023707/The-Art-of) (Jane Ng). From a 2D style to a 3D world.
- [Art Direction Bootcamp: Building Worlds Through Shape Language](https://www.gdcvault.com/play/1025897) (Patrick Faulwetter, GDC 2019). Shapes as rules for a world.
