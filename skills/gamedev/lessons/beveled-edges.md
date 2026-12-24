# Beveled edges

Also called: bevel, chamfer, edge highlights, weighted normals, hard surface bevel, beveled corners, rounded edges, bevel modifier, edge catching light, bevel width and segments, CG sharp edges look, edge highlight, rim.

Give a hard corner a strip of surface that can catch light. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/beveled-edges/

## Symptoms

- Hard edges look razor sharp
- Prop corners never catch highlights
- 3D model looks fake
- model looks low quality

## Use it when

Use on close-up props and hard-surface edges that need to catch highlights.

## Not when

Don't bevel meshes that are seen small or far away, in flat-shaded low-poly styles, or on mobile where extra segments cost triangles. A normal map baked from a high-poly mesh, or custom normals (smooth by angle, weighted normals), can give the same highlight without geometry. Don't add segments when the bevel is narrower than a pixel at gameplay distance, and skip hidden faces and interior edges.

## Targets and checks

Put a sharp copy and a beveled copy side by side under a moving light and capture frames at gameplay distance. Compute the bevel width in pixels (width × focal length in pixels / distance) and check it is at least 1 to 2 px. Log triangle counts before and after and compare the increase with your budget. Check each LOD: the highlight should fade out in far LODs without a visible pop. Rotate the light 360° and look for pinched or dark patches at the corners. Runnable recipes: [visual](../../game-verify/visual.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Give every hard edge near the camera a bevel that covers at least 2 px at the usual viewing distance: width = 2 * distance / focal length in pixels (about 1 cm at 5 m, at 1080p with a 60 degree vertical view). Start with one segment and face-weighted normals, so the flat faces stay flat and the bevel carries the whole curve. Add a second or third segment only where the camera comes close enough to see the profile. Remove bevels in the LODs where they fall below a pixel.

- **Unity:** Import the mesh with Normals = Import, so weighted normals from the modeling tool survive; Calculate replaces them. Check the highlights with a rotating light.
- **Unreal:** Import with Normal Import Method = Import Normals, so weighted normals survive. Compare each LOD under side lighting.
- **Godot:** Compare imported meshes under a DirectionalLight3D with a low-roughness material.

## Traps

Adding segments when the bevel is too narrow to cover a pixel. White edge lines all around, even away from the light. Uniform edge wear made by one generator.

## In VR

Inspect close handheld props at their intended physical size.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Bevel Modifier](https://docs.blender.org/manual/en/latest/modeling/modifiers/generate/bevel.html) (Blender Foundation, Width and segments). Compare the size of the cut with the number of faces across it.
- [Real-Time Rendering, 4th ed.](https://www.realtimerendering.com/) (Akenine-Möller, Haines, Hoffman, Pesce, Iwanicki, Hillaire, 2018, Chapter 9, Physically Based Shading). Explains how roughness and the direction of a surface decide how wide and how bright its highlight is.
- [Editing Normals](https://docs.blender.org/manual/en/latest/modeling/meshes/editing/mesh/normals.html) (Blender Foundation, Custom split & weighted normals). Shows how a 1-segment bevel plus face-weighted normals gives clean rounded edges without baking a normal map.
- [The Ultimate Trim: Texturing Techniques of Sunset Overdrive](https://gdcvault.com/play/1022323/The-Ultimate-Trim-Texturing-Techniques) (Morten Olsen (Insomniac Games), 2015). Beveled edges faked in normal maps across a whole city.
- [How to Render](https://openlibrary.org/works/OL24341734W) (Scott Robertson and Thomas Bertling, 2014). How edges and fillets catch light.
- [Physically Based Rendering in Filament](https://google.github.io/filament/Filament.md.html) (Romain Guy, Mathias Agopian (Google), 2018). How highlights respond to surface normals.
- [Imaginative Realism](https://openlibrary.org/works/OL14935263W) (James Gurney, 2009). Making imaginary objects feel physically present.
