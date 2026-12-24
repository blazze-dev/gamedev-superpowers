# The default look of AI images

Also called: AI artifacts, generic aesthetics, default look.

Everything is polished and nothing is decided. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/ai-default-look/

## Symptoms

- looks AI generated
- AI slop
- generic image

## Use it when

When you use generated pictures for concept, placeholders or anything players will see. Signs in a picture are not proof that a person used AI, so do not accuse anyone with them.

## Not when

Do not present AI detection from visual signs as proof.

## Targets and checks

Detail density map is uneven; light direction is consistent; no unexplained objects.

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Before delivering generated visuals, audit defaults: centered subject, uniform detail, backlight glow, teal/orange, lens flare, uniform sharpness. Change at least three with a stated reason.

- **Unity:** Give generated placeholders their own folder and label, and have a build script list the ones that are still in use before release.
- **Unreal:** Give generated placeholders their own folder, and use the Reference Viewer to list the ones still in use before release.
- **Godot:** Give generated placeholders their own folder, and have a tool script list the ones still in use before release.

## Traps

Counting fingers and calling it critique. Assuming smooth means AI. Accepting the first output because it is polished.

## In VR

Generated textures often have light painted in, which disagrees with the real light as the player moves. Flatten it or repaint it.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Characterizing Photorealism and Artifacts in Diffusion Model-Generated Images](https://arxiv.org/abs/2502.11989) (Kamali et al., 2025). A large study and a taxonomy of artifacts.
- [Organic or Diffused: Can We Distinguish Human Art from AI-generated Images?](https://arxiv.org/abs/2402.03214) (Ha et al., 2024). Who can spot AI art, and what errors experts make.
- [5 Telltale Signs That a Photo Is AI-generated](https://insight.kellogg.northwestern.edu/article/ai-photos-identification) (Kellogg Insight). A short, practical list of signs.
- [Generative AI Makes Creative Output More Homogeneous](https://dl.acm.org/doi/10.1145/3822301.3822304) (de Rooij and Biskjaer, 2026). Evidence that AI use makes outputs more alike.
