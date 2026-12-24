# Designing a character

Also called: character design, silhouette, value gradient, thumbnails.

One sentence, one shape, one odd detail. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/character-design/

## Symptoms

- character is generic
- character design is boring

## Use it when

For heroes, enemies and anyone the player has to know at once. Crowds should be less distinct on purpose.

## Not when

Background crowd characters should be deliberately less distinct.

## Targets and checks

Testers match each silhouette to its brief above chance; cast silhouettes are pairwise distinct. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Sequence: brief with contradiction, 20+ silhouettes, 3 value studies, 3 color variants, details. Value gradient dark (feet) to light (head) by default. Maximum one high-chroma accent.

- **Unity:** Line up the whole cast in one scene with an Unlit black material and the game camera, and look for two that swap without being noticed.
- **Unreal:** Line up the whole cast in one level with an Unlit black material and the game camera, and look for two that swap without being noticed.
- **Godot:** Line up the whole cast in one scene with an unshaded black material and the game camera, and look for two that swap without being noticed.

## Traps

Starting with the belt buckles. Symmetrical everything. A cool design that says nothing about the person. Falling for the first sketch.

## In VR

The player may stand face to face with the design, or look down on it. Check the read from standing and sitting height.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Dota 2 Workshop — Character Art Guide](https://help.steampowered.com/en/faqs/view/0688-7692-4D5A-1935) (Valve). A production checklist: silhouette, value gradient, color, detail.
- [The Art of 'Overwatch': Evolving a Legacy](https://gdcvault.com/play/1024268/) (Bill Petras and Arnold Tsang, 2017). How a cast was built and why each reads.
- [Art Direction Bootcamp: Building Worlds Through Shape Language](https://www.gdcvault.com/play/1025897) (Patrick Faulwetter, GDC 2019). Consistent shapes across costume and culture.
- [Shape Language (educator resource)](https://waltdisney.org/sites/default/files/2020-04/T&T_ShapeLang_v9.pdf) (The Walt Disney Family Museum, 2020). Shape personalities on one page.
