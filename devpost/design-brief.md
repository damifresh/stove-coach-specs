---
status: draft
---

# Design brief: Stove Coach

## The one spatial moment
You're cooking at the stove, hands busy with a pan and ingredients. The current recipe step is floating just above the pan — a readable card and a single big "Next" button at arm's height — so your eyes stay on what you're doing and your hands never need a phone.

## Why it belongs on glasses
- Uses: draws in the world, leaves your body free, shares your view
- Why it's better than the phone or laptop version: The step lives over the exact pot it's instructing, at real size, where your eyes already are while you cook. On a phone the recipe card is off in your hand or clamped to the counter, and you must stop, read, phone, act. On the glasses the instruction is attached to the pan, your hands stay in the pan and the step updates where you're already looking — you keep your body free and your eyes up. It uses what you're looking at (the pan), it draws into your space at the stove, and it frees both hands.

## Product or overlay
- Type: product (the virtual step card + timer + button is the experience)
- What the real version would sense: which pan is active and that it's on the stove (a camera would see the pan and surface); ideally it could also track the pan's location as you move a burner (default — not required for the preview)
- Stand-in for the preview: a "Start recipe" button that activates the lens with a hard-coded dish, and a virtual kitchen counter/stove block placed at real size in the preview room. No camera recognition is needed or attempted; the active pan is a fixed point in the scene.

## Where things live
- Where the user is looking during the main task: down and slightly forward at the virtual stove/pan, about 1 m in front of them (chest-to-eye line, a little below eye level)
- Stove / counter block: a real-scale block ~90 cm tall anchored to the floor in the center of the preview room; the "pan" is a 30 cm circle/bowl sitting on its top surface, front edge, so the gaze line lands near it. (default)
- Step card (primary content): anchored to the pan point, ~1.0 m from the user's eyes, 10–15° below eye level (about 0.4 m below rest height). Size ~38 cm wide × 20 cm tall. Fits inside the 37°×32° view at 1 m (usable area ~23×38 cm tall×wide at 0.55 m; at 1.0 m the view spans ~60×77 cm, so a 38 cm card is comfortable). Light, high-contrast text on a translucent light panel — no black background.
- Recipe progress bar: a slim bar directly above the step card, same anchor, size ~38 cm × 2 cm, showing "Step 2 / 4". (default)
- Timer ring / countdown: a ~16 cm circular ring with the remaining time in the center, anchored just to the right of the step card (~15 cm gap), same distance and height. Appears only on timed steps. (default)
- Next button: a single big SIK button, ~10 cm in diameter (easily pinchable at 1 m), anchored below the step card, ~12 cm gap, same distance (~1.0 m). This is the one big target. (default)
- "Time's up" flash: a ~50 cm wide translucent banner centered above the card, same height line, visible ~3 s only when a timed step completes. (default)
- Done card: replaces the step card in place at the end (same anchor, slightly larger ~44 cm × 24 cm) showing "Dish ready — plate it". (default)

## Hands and input
- Start recipe: pinch the one "Start" button that appears on launch (before the first step) to start step 1. (default)
- Advance to next step (the main "Next"): pinch the single big "Next" button below the card. This is the only control that advances the flow. Pinch is the new tap — one big target, not a menu.
- Skip / Back: none in v1 (see Out of scope). (default)
- Targets are big and highlight when aimed at. (Next and Start scale up ~10% and brighten when the gaze/pinch cursor is over them.)
- Voice (if any) and the button that does the same job: "Next step" (default) via voice OR pinch the "Next" button. Voice may not fire in the preview, so the button always carries the action.

## When things show
- Start button: shows at launch, hides on first "Next" (or after starting). (default)
- Step card + progress bar: show as soon as the recipe starts, stay up while cooking, update in place on each "Next"; never drift or re-place.
- Timer ring: shows only while a step has a countdown, hides after that step is finished or when you advance past it.
- "Time's up" flash: shows when a timer hits 0, hides after ~3 s even if not dismissed. (default)
- Done card: shows when the last step is completed, replaces the step card in place, stays up (no dismiss needed; the user can just walk away).
- If something needs attention out of view: a spatial chime located at the stove (the direction of the flash/pan) — no on-screen arrow, keeping the narrow field of view clean. (default)

## Done criteria
Each one can be checked in Lens Studio's preview.
1. On launch, the "Start" button is visible in view; pinching it brings up step 1's card + progress bar over the virtual pan at ~1 m / ~10–15° below eye level, all inside the gaze cone. (Walk up to the stove, face the pan, click the Start button — card appears over the pan.)
2. Pinching the big "Next" button advances to the next step and the card text + progress bar update in place, without the card ever moving off the pan anchor. (Click Next — next recipe line appears, same spot.)
3. On a timed step, a countdown ring appears with the time shown; when the countdown reaches 0, a spatial chime located at the stove plays and a "Time's up" banner flashes for ~3 s. (Advance to the timed step; walk away a few meters to confirm the chime is clearly spatial toward the stove; watch the flash.)
4. The step card is anchored to the pan point, not the head: walk five meters around the room, turn your head away, come back, and the card is still sitting over the same pan at the same height. (Walk the loop, return, confirm.)
5. Reaching the last step and pinching "Next" replaces the card with the "Done" summary card in the same spot. (Click through to the end — Done card appears.)
6. Readability from the standing position: standing at the intended 1 m, the step text reads clearly without leaning in, from the virtual pan position, on a light panel with no black background. (Step back ~1 m, look, judge.)

## Out of scope
- No multi-recipe library, recipe search, or user-added recipes in v1 (single hard-coded dish, one-shot recipe). (default)
- No step-specific per-pan anchoring (each step's "pan" is the same front pan on the virtual stove — one active pan). (default)
- No "Back" (go to previous step), no "Skip", no re-timing of a timer. (default)
- No camera recognition of the real stove or real pans. (default)
- No multi-user / connected-glasses, no memory across sessions, no two-hand or custom gestures. (default)
- No auto-progression on a timer completing (user still pinches "Next"); the chime only alerts. (default)

## Risks and open questions
- Timed step length: chose short, realistic values (1:00 and 2:00) so the demo video can show a full countdown without a 5-minute wait; if the dish step naturally needs longer, swap in the hard-coded value with a "demo speed" note. (default)
- Voice: assumed to work poorly in the preview; every voice action is paired with an equivalent button so the demo never depends on speech. (default)
- "Active pan" is fixed (front burner). A real device might track which pan is hot; the preview does not. (default)
- Five steps for the recipe: enough to show a full flow (start → mid → timed → done) in ~30 s of video, without dragging. (default)
- Comfort over time, real hand-tracking dropouts, and how it feels to wear it at a real stove are "feel unproven" — only real glasses will say; the preview checks placement, readability, and interaction only.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Scene layout: one virtual kitchen counter/stove block (~90 cm tall, light-grey body) centered in the preview room with a clear "front pan" — a ~30 cm light-rimmed circle/bowl on its top surface (light rim + a light/bright interior so it reads on an additive display), placed where the default user start position is looking down and slightly forward. Leave the rest of the room clear so the user can walk the 5 m loop and confirm the pan-anchored card.
- Anchor object create an empty GameObject ("PanAnchor") at the pan's position, height ~0.9 m (top of counter + a small offset so the card floats ~10 cm above it), and parent all UI (step card, progress bar, timer ring, Next/Start buttons, "Time's up" banner, Done card) to it or to a dedicated UI-root at that same world position. All UI should be parented to the anchor, NOT to the camera/head, so it stays over the pan when the user moves.
- UI Kit + SIK: use UI Kit for the text panels (step card, progress bar, Done card, "Time's up" banner) so text is crisp and light-on-translucent, and SIK for the "Start" and "Next" buttons and the timer-triggered chime. Buttons are ~10 cm diameter and highlight on aim. Clicking in Interactive Preview acts as a pinch.
- Light-content palette: all panels use light/white text on a translucent light panel (e.g., 0.7 white, 0.9 alpha). Never rely on black backgrounds (black renders as transparent on the additive display).
- Recipe flow (hard-coded, no AI): a 4-step "Garlic Butter Salmon" sequence: (1) "Heat pan over medium-high until a drop of water sizzles.", (2) "Add salmon, skin-down." [no timer], (3) "Baste with butter + garlic — 1:00." [timer 60 s], (4) "Rest 1:00 off-heat, then plate." [timer 60 s]. When a step has a timer, show the ring; on completion, play a spatial chime at the stove and flash "Time's up" for ~3 s. User still pinches "Next" to advance (no auto-advance).
- Spatial chime: a short 1–2 s located tone positioned at the pan/world anchor so that walking away feels the direction of the stove. (UI Kit or SIK: spawn a 3D audio source at the anchor on timer-complete.)
- Timer values are 60 s each; if total video time is too long to show both fully, that is acceptable — the demo can show one full countdown and a partial second.
- Get the basic flow working first (Start → 4 steps → Done, all anchored, all in view), then add detail (highlight on aim, "Time's up" flash, chime).
- Write LEAF scenarios for each of the 6 done criteria, run them, and report which pass. Say which criteria have no test (e.g., #6 readability is judged by eye and is not covered by LEAF).
- Don't record, identify, or follow people.
- Keep arms low: all interactive targets sit at ~0.9 m (counter height) or slightly above, so the user's pinch point is at or below chest height; none of the flow requires a raised-arm pinch.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
    - Does it use what I'm looking at?
    - Does it put something in my space, where it belongs?
    - Does it free my hands or let me keep my eyes up?
    - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
    - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
    - Every control is within reach of someone standing there.
    - Text reads easily from where I stand. No dark UI disappearing.
    - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources