# Where the light comes from

Also called: Rembrandt lighting, split lighting, contre-jour, under lighting.

Move the lamp and the same face becomes a saint, a suspect or a monster. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/light-direction/

## Symptoms

- texture looks flat
- scene lacks mood

## Use it when

When a scene has the wrong mood, when a texture looks like wallpaper, and before you buy a better normal map. Competitive games may need a steady light from above and the front.

## Not when

Gameplay readability may require a constant top-front component.

## Targets and checks

Shadow direction agrees with the visible or implied source. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Choose light azimuth and elevation from the mood: 45/45 for form, 90/20 for tension, 180 for silhouette, negative elevation for threat. Match visible sources.

- **Unity:** Rotate the directional light in the Scene view while the Game view stays visible, and watch where form and texture appear.
- **Unreal:** Hold Ctrl+L and move the mouse to swing the atmosphere sun, and watch where form and texture appear.
- **Godot:** Rotate the DirectionalLight3D with the gizmo while the camera preview is on, and watch where form and texture appear.

## Traps

Lighting from the camera, the look of a cheap flash. Leaving the default light of the software. A dramatic face light that disagrees with the visible window.

## In VR

Light from below a face disturbs people more in a headset. Use it on purpose, and keep hands lit from above.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Painting with Light](https://openlibrary.org/works/OL3522297W) (John Alton, 1949). A catalog of light directions and their effect.
- [Framed Ink](https://designstudiopress.com/products/framed-ink) (Marcos Mateu-Mestre, 2010). Lighting choices in service of story.
- [Color and Light: A Guide for the Realist Painter](https://gurneyjourney.blogspot.com/) (James Gurney, 2010). Chapters on front, side, contre-jour and under light.
