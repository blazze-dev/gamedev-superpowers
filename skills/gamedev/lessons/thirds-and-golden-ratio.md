# Thirds and the golden ratio: what is true

Also called: rule of thirds, golden ratio, phi, golden spiral.

Two famous rules, tested. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/thirds-and-golden-ratio/

## Symptoms

- should I use the golden ratio

## Use it when

When somebody argues about a composition with a grid. Use thirds for a first placement, then judge focus, balance and direction. Never cite the golden ratio as proof.

## Not when

Never cite the golden ratio as proof of quality.

## Targets and checks

Justification of placement refers to subject, space or balance. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Use thirds only as an initial placement. Evaluate by focal clarity, balance and the direction of gaze or motion, not by grid alignment.

- **Unity:** Cinemachine’s Rotation Composer has a screen position and a dead zone. Try thirds there, then the center, and compare the shots.
- **Unreal:** Turn on the Grid (3x3) composition overlay in the cinematic viewport. Try thirds, then the center, and compare the shots.
- **Godot:** Offset the camera with h_offset and v_offset on Camera3D. Try thirds, then the center, and compare the shots.

## Traps

Drawing golden spirals over finished masterpieces until one fits. Placing the subject on a third with nothing to answer it on the other side. Rejecting a good picture because it breaks the grid.

## In VR

The player frames the picture with their head, so thirds have no meaning. Place things by distance and by angle from straight ahead.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Evaluating the Rule of Thirds in Photographs and Paintings](https://pub.inf-cv.uni-jena.de/bib/Amirshahi_2013_ROT) (Amirshahi et al., 2014). Photographs and paintings measured against the rule.
- [The golden ratio as an ecological affordance leading to aesthetic attractiveness](https://pmc.ncbi.nlm.nih.gov/articles/PMC9787369) (De Bartolo et al., 2022). A recent test with eye tracking, and a review of earlier work.
- [Pictorial Composition and the Critical Judgment of Pictures](https://www.gutenberg.org/ebooks/26638) (Henry Rankin Poore, 1903). How composition was taught before the rule took over.
