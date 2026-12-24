# What style is

Also called: style, art style, stylization, visual identity.

Style is a set of consistent answers. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/what-is-style/

## Symptoms

- assets do not match
- inconsistent style

## Use it when

Before the first asset, when assets from several sources do not match, and when you brief a tool or a person. Within one scene, do not mix values without a reason.

## Not when

Do not mix parameter values inside one scene without a reason.

## Targets and checks

Two independent assets made from the spec look like one set to testers. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Describe style as parameters: edge hardness, value steps, outline, chroma range, hue bias, detail density, texture, shape family, lighting. Lint every asset against them.

- **Unity:** Turn the rules into code: an AssetPostprocessor can check texture size, palette and shader on import, and refuse what does not fit.
- **Unreal:** Turn the rules into code: Data Validation or an editor utility can check texture size, master material and triangle count before a save.
- **Godot:** Turn the rules into code: an EditorImportPlugin or a tool script can check texture size, palette and shader on import.

## Traps

Looking for a style before learning basics. Mixing assets from five packs. Calling mistakes "my style" to avoid fixing them.

## In VR

Choose parameters the headset can hold at full frame rate: few materials, clean shapes and baked light make a good style there.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Art and Illusion](https://openlibrary.org/works/OL686192W) (E. H. Gombrich, 1960). Why different times see and draw differently.
- [Understanding Comics](https://openlibrary.org/works/OL276032W) (Scott McCloud, 1993). Styles arranged on a map between real and abstract.
- [Illustrative Rendering in Team Fortress 2](https://steamcdn-a.akamaihd.net/apps/valve/2007/NPAR07_IllustrativeRenderingInTeamFortress2.pdf) (Jason Mitchell, Moby Francke, Dhabih Eng, 2007). A style written down as rules.
- [Steal Like an Artist](https://openlibrary.org/works/OL16489931W) (Austin Kleon, 2012). Building a voice out of influences.
