# Stove Coach — Demo Video Runbook (<3 min)

Target: **under 3 minutes** (hard limit), H.264 MP4, public on YouTube.
The video **must** be a recording of the Lens running in **Lens Studio Interactive Preview**.
Capture in **QuickTime Player** (File > New Screen Recording) on the Interactive Preview window.

Timers are 60 s each; show ONE full countdown end-to-end and let the second step's ring
appear (the brief explicitly allows one full countdown + a partial second to keep it under 3 min).

---

## Pre-flight (I, the agent, verify all of these before you press record)
- [ ] Lens Studio project open, "Stove Coach" lens active
- [ ] Preview mode = **Interactive Preview** (not Quick Preview)
- [ ] Camera is at the stove: standing position, ~1 m from the virtual pan, looking down ~10–15°
- [ ] The "Start" button is visible in view
- [ ] No other windows covering the preview
- [ ] Tell me when you're ready — I'll open QuickTime and confirm the output path

## Controls in Interactive Preview
- **W A S D** — move (walk)
- **Q / E** — down / up
- **Right-drag** (or hold Shift) — look around
- **Left click** — acts as a **pinch**

## Script (narrate as you go; ~2:30 total)

### 0:00–0:15 — Cold open (stand at the stove, hands-free framing)
> "This is Stove Coach — an AR lens for SPECS. You're at the stove, hands in the pan,
> and the next recipe step floats right above the pan. No phone in your hand."

*(Sit still. Show the "Start" button above the virtual pan.)*

### 0:15–0:30 — Start the recipe
> "I pinch Start — and step one is up."

*(Left-click the Start button. The step card + progress bar appear over the pan.)*

### 0:30–0:50 — Walk the anchor
> "Watch — the card is pinned to the pan, not to my head. I walk around the room…"

*(WASD a slow 5 m loop, turn your head away, come back. Card stays over the pan, same height.)*
> "…and it's still right there, over the pan."

### 0:50–1:10 — Advance steps
> "Pinch Next when I'm done with a step. It updates in place — same spot, never drifts."

*(Click Next through steps 1→2. Card text + "Step 2 / 4" update in place.)*

### 1:10–2:10 — The timed step (the spatial moment)
> "Step 3 has a timer. The countdown ring is up — and when it hits zero, the chime
> comes from the stove, spatially, not from my ears."

*(Advance to the timed step. Show the ring counting down. You may let it run a full 60 s
here, or wave it to time's-up. Walk a few meters away to sell the spatial chime direction.
The "Time's up" banner flashes ~3 s.)*

### 2:10–2:30 — Done
> "Finish the last step and it tells me the dish is ready — plate it."

*(Click through to the Done card. It replaces the step card in place.)*
> "Stove Coach. Hands free, eyes up, over the pan."

---

## After capture (I handle this)
1. You stop QuickTime; tell me the save path (default `~/Desktop/Screen Recording ....mov`).
2. I convert to H.264 MP4 ≤ 3 min with `avconvert` (Preset1920x1080, `--duration 175`).
   I keep your original `.mov`; the trimmed MP4 is a copy.
3. I hand you the MP4 for the one-click YouTube upload (public, title suggested below).

### Suggested YouTube title / description
- Title: `Stove Coach — an AR recipe lens for SPECS`
- Description points: 4-step Garlic Butter Salmon; card + Next button + spatial timer ring
  float over the pan at ~1 m for hands-free cooking; built with Lens Studio 5.25 + CLAD;
  Learn AR with SPECS Round 2.