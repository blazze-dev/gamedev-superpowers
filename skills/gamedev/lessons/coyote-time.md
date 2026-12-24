# Coyote time

Also called: coyote jump, ledge forgiveness, jump grace period, late jump, ledge grace, platformer jump forgiveness, grace jump, jump forgiveness, edge jump, Wile E. Coyote, jump leniency, coyote.

A grace period after you leave the ledge. Background for people (explanation and interactive demo): https://gamedevsuperpowers.com/lessons/coyote-time/

## Symptoms

- players say 'I pressed jump!' at ledges
- jumps at the end of platforms get eaten
- jumping off the edge of a platform is unfair or unreliable

## Use it when

Use it in action platformers where forgiving, responsive jumps match the game's feel (paired with input buffering for early presses). Shorten it or leave it out in realistic simulations, climbing/physics games, or precision platformers where exact edge footing is the point. Before adding coyote time for a bad jump, check gravity curves, jump apex timing, and ground-collision shapes first.

## Not when

Don't add coyote time automatically to every jumping game: skip it in realistic simulations, exact-edge precision games, or flying and swimming movement. Before adding a grace timer for a bad jump, inspect jump-arc gravity, air control, and ground-collision shapes first.

## Shipping bar

What a shipped version does that a first working version leaves out: Celeste widens every timing and position window a little in the player's favour: a jump still works for a short time after leaving a ledge, a jump pressed and held shortly before landing fires on the landing frame, and a wall jump works from 2 pixels away from the wall on a 320x180 screen.

Signs of the first-try version, to look for in a render or a run:
- A jump pressed just after walking off a ledge does nothing
- A jump pressed just before landing is dropped
- A wall jump needs the character to touch the wall exactly

From [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html).

## Targets and checks

Log the time between leaving the ground and the jump press for every accepted and rejected jump; presses up to the grace window (for example 100 ms) must be accepted and later ones rejected. Write a test that steps the controller at 30, 60 and 144 fps and asserts the window is the same in milliseconds. Check that a coyote jump cannot fire twice and that jumping resets the timer. Runnable recipes: [feel](../../game-verify/feel.md).

## Reference design

One proven design with starting values, not a list to copy. Where it gives a formula, take the numbers from the outcome this game needs. Handle every cause of the complaint, including causes this design does not cover, and let the project's conventions and engine overrule it.

Keep a timer that resets while the player is grounded and counts up in the air. Accept a jump press while it reads less than 0.12 s. Expire the timer the moment a jump starts, and ignore the ground check while it is still rising from the jump, so one ledge never grants two jumps.

- **Unity:** Track `lastGroundedTime` from CharacterController.isGrounded (or your ground probe). Note isGrounded only updates after Move().
- **Unreal:** ACharacter has no coyote time built in. Override CanJumpInternal_Implementation() to also allow a jump while time since leaving the floor (or in MOVE_Falling without having jumped) is under the window.
- **Godot:** In _physics_process: if is_on_floor() reset the timer; allow jump while timer > 0.

## Traps

Leaving the timer open after a jump, which gives a free second jump in the air. Letting the ground check still report contact on the takeoff frame, so the timer resets at once. Counting frames instead of seconds, which halves the grace period at 120 fps. Starting the fall animation on the first airborne frame, so a jump that works still looks like a mistake.

## In VR

Only applies to artificial-locomotion jumping. Jumping in VR is a comfort risk on its own; if you have it, coyote time reduces surprise falls.

## Sources

This page is a summary. Open a source when a number, a limit or a failure case decides the work and the page does not settle it. Lines marked "Verified fact" were read in the source when the lesson was written. Start with the first.

- [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html) (Maddy Thorson, 2020). A shipped game's list of forgiveness mechanics (coyote time, jump buffering, corner correction, halved gravity at the apex) with the reasoning behind each.
- [Celeste Player.cs](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs) (Noel Berry, Maddy Thorson (Extremely OK Games)). The shipped value: the grace timer and the jump check that reads it.
  - Verified fact: JumpGraceTime = 0.1 s: the timer is reset to it while on the ground, counts down in the air, and a jump press works while it is above zero.
- [Math for Game Programmers: Building a Better Jump](https://gdcvault.com/play/1023148/Math-for-Game-Programmers-Building) (Kyle Pittman (Minor Key Games), 2016). Derives jump velocity and gravity from designer terms (height, distance to peak), the clean way to set up the jump that coyote time extends.
- [Platformer Toolkit](https://gmtk.itch.io/platformer-toolkit) (Mark Brown (Game Maker's Toolkit), 2022). Playable sandbox: toggle coyote time and jump buffer and feel the difference immediately. Good for convincing designers.

Shipped games:

- **Celeste**: Late jumps count, early presses are remembered, and gravity halves at the peak of a held jump. Thorson lists each forgiveness trick and the mistake it absorbs. [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html)
