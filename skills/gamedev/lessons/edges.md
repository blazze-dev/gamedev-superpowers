# Hard, soft and lost edges

Also called: lost and found edges, sfumato, edge control.

Where a boundary is sharp, people look; where it fades, they rest. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/edges/

## Symptoms

- looks cut out
- pasted on look
- stiff rendering

## Use it when

For key art, portraits, painted backgrounds and scenes where characters look pasted on. Icons, vector interfaces and pixel art need crisp edges.

## Not when

Icons, vector UI and pixel art need crisp edges.

## Targets and checks

Edge strength map peaks at the focal area; at least 15% of the silhouette has low gradient. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Rank contour segments by importance. Keep high gradient near the focal point; soften or merge contours where subject and background values are within 0.05 L or away from focus.

- **Unity:** Soften far or unimportant contours with fog and a gentle depth of field, and match character and background values where an edge may get lost.
- **Unreal:** Use height fog, a gentle depth of field and Pixel Depth Offset with dither on set pieces, so that not every contour is equally sharp.
- **Godot:** Use fog, CameraAttributes depth of field and proximity fade on materials, so that not every contour is equally sharp.

## Traps

Blurring everything to look "painterly". Outlining the subject in one constant line. Soft edges on hard materials, which makes metal look like felt.

## In VR

Avoid blur for soft edges, because the eyes try to focus through it. Let edges get lost through matching values and haze.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Edges in Art](https://drawpaintacademy.com/edges/) (Dan Scott, Draw Paint Academy). A clear tour of edge types with paintings.
- [The Practice and Science of Drawing](https://www.gutenberg.org/ebooks/14264) (Harold Speed, 1913). A 1913 chapter on lost and found edges that still holds up.
- [Creative Illustration](https://openlibrary.org/works/OL11359038W) (Andrew Loomis, 1947). Edges as one of Loomis' main design tools.
