# Stove Coach — five shortlisted SPECS Lens concepts, scored

Five real, buildable SPECS Lens concepts that all hit at least two of the three glasses strengths (share the view, draw in the world, free the body), run entirely in Lens Studio's preview on macOS with no real camera recognition or two-hand gestures, and are demo-able by walking and clicking inside the Interactive Preview. The brief at `design-brief.md` has been written for the winner: **Stove Coach**.

Scoring rubric, each criterion scored 1–10:

- **Feasibility** — how safely it can be built in 4 hours end-to-end (scene + flow + timed step + video).
- **Novelty** — how fresh the *spatial* idea is (does it read as "this needs the glasses" rather than "an app with a 3D view on top").
- **Demo clarity** — how instantly a judge watching a 3-minute preview-video "gets it" without a long explanation.
- **Judging fit** — how well it scores on the four criteria (Design/complete product experience, Technical implementation, Innovation, Presentation/video clarity).

---

## 1. Stove Coach (Coaching a real dish at the stove) — **SELECTED**

You cook a 4-step dish at the stove. The current recipe step and a single big Next button float over the active pan at arm's height. Timed steps show a spatial countdown ring and a chime fires at the stove when time is up. Hands stay in the pan; eyes stay on the stovetop that's already in view.

- Feasibility: **9** — UI Kit steps, one SIK "Next" button, a 60 s timer, a spatial chime. No 3D modeling beyond a counter block, no camera, no AI. Each step is just a text swap on the one fixed anchor.
- Novelty: **7** — "the recipe card sits on the pan, not on a phone" is a clean, easy-to-explain spatial reframe, even if cooking-in-AR is a known category.
- Demo clarity: **9** — cooking is universally understood, so a 3-minute video of someone walking to the stove, pinching Next, and the step sliding to the next step reads instantly.
- Judging fit: **9** — a complete product arc (Start → 4 steps → Done) is easy to show, reads as a real product you'd use, and gives a clean technical + presentation story.
- **Total: 34**

## 2. Green Thumb (Diagnose a plant, advice on the plant)

You look at a wilting houseplant, press a "Found it" button that pins the plant, and a diagnosis card next to it says "Underwatered — roots dry, water today" with a countdown to the next watering. The card sits next to the plant in your space, at arm's height.

- Feasibility: **8** — no scene build beyond a couple of virtual plant props; a Find-it button + a single fixed diagnosis + an optional 1-minute watering timer. SIK + UI Kit can carry it.
- Novelty: **8** — "the answer is pinned to the plant, not an app window" plus the surprise reveal on Find-it is a fresh, satisfying beat.
- Demo clarity: **8** — the point → Find it → card-appears sequence reads immediately to a judge.
- Judging fit: **8** — real product story for plant people, clear product design, good technical scope. The narrative anchor is a bit narrower than cooking (not everyone keeps indoor plants).
- **Total: 32**

## 3. Gym Buddy (Homeworkout: reps, sets, rest timer at the bench)

At a home bench you do a set of pushups; a big rep counter sits above the bench, a "Next set" button pins the next sets, and a short rest timer ring counts down between sets with a chime at 0. Hands stay in form; eyes stay where they already are.

- Feasibility: **8** — one big number, one Next-set button, one rest timer, chime. All SIK + UI Kit. Easy, safe scope.
- Novelty: **6** — "a rep counter above the bench" is solid but the pattern (numbers + timer over a workout) is the least visually novel of the five.
- Demo clarity: **7** — requires a beat to establish the user is doing a workout; the video has to sell the context a little.
- Judging fit: **7** — is definitely a real product, but reads more as a utility widget than a designed experience.
- **Total: 28**

## 4. Out the Door (Departure checklist pinned to the things you'd grab)

A mini-morning-routine checklist where each task is anchored to the physical thing it's about: "keys on the hook" by the hook, "bag by the entry," "jacket on the door." Each pin shows in place; you pinch to mark done; a toast confirms all done.

- Feasibility: **8** — no models beyond a hook/door/wall, a handful of pinned SIK toggle-buttons, a progress line, a final confirmation toast. Very low-risk.
- Novelty: **8** — "the checklist lives on the objects, not in your head" is a genuinely distinctive spatial idea; the "your morning is a checklist in the room" framing stands out.
- Demo clarity: **8** — a morning-routine story is concrete and relatable, easy to follow in a 2-minute video.
- Judging fit: **8** — complete experience + strong "needs glasses" argument + good technical story. A touch less high-energy than the Stove demo.
- **Total: 32**

## 5. Build It (Flat-pack furniture assembly steps anchored to the flat-pack)

Assembling a simple shelf/nightstand. Each assembly step is a card + callout anchored to the specific part of the (virtual) flat-pack it refers to ("bolt the back to the side, 2×"). A big "Bolted" button marks it done; model flips to the next subgroup.

- Feasibility: **6** — needs a recognizable flat-pack 3D model (or at least a readable flat-pack prop) + per-part anchor placement + multi-step callout layout; the model + anchoring is where most of the 4 hours goes. Feasible but the least headroom.
- Novelty: **7** — "the IKEA sheet lives on the crate, not in the box" is a good spatial take on a familiar category, though AR-assembly has been well-explored.
- Demo clarity: **7** — strong concept, but the viewer has to parse the model + step + callout relations; slightly slower onboarding than cooking.
- Judging fit: **7** — is clearly a real product and hits all four judging criteria, but the weakest "wow" + the least time headroom for the 4-hour window.
- **Total: 27**

---

## Ranking & selection

| Rank | Concept | Feasibility | Novelty | Demo clarity | Judging fit | Total |
|------|---------|-------------|---------|--------------|-------------|-------|
| 1 | Stove Coach (coaching a dish at the stove) | 9 | 7 | 9 | 9 | **34** |
| 2 (tie) | Green Thumb (plant diagnosis) | 8 | 8 | 8 | 8 | 32 |
| 2 (tie) | Out the Door (departure checklist) | 8 | 8 | 8 | 8 | 32 |
| 4 | Gym Buddy (homeworkout counter) | 8 | 6 | 7 | 7 | 28 |
| 5 | Build It (furniture assembly) | 6 | 7 | 7 | 7 | 27 |

**Selection: Stove Coach.** It is the safest build, the clearest video to watch, and it hits the "design" criterion strongest by telling a complete, relatable story. The two tied at 32 are both strong alternates — if you'd rather build plant-care or a morning checklist instead, the brief can be rewritten for either without a large redesign.

Tie-break reason not needed for the top slot, but noted here: if the learner prefers a "reveal" moment over a "coach" moment, Green Thumb is the natural swap; if they prefer something quieter and daily-life, Out the Door is the natural swap. Either can adopt Stove Coach's spatial/anchor/timer skeleton almost verbatim.

## Why the glass-habit lens was satisfied

Every concept uses at least two of the three glasses-strengths, and most use all three:
- **Shares your view** — the card/callout is always near the user's gaze target (pan, plant, bench, hook, flat-pack).
- **Draws in the world** — the content is anchored to a real-scale surface/point, not floating free in front of the face.
- **Leaves your body free** — the only main control is a big button at arm's height; the user never needs both hands or a phone.
- **Placement** — all main content sits ~0.9–1.0 m from the eyes, 10–15° below eye level, inside the 37°×32° field of view, and never behind the shoulder or stuck to the face.
- **Additive display** — all cards/banners use light text on translucent light panels; none rely on a black background.
- **Input** — a few big targets, pinch as the new tap (mapped to mouse click in the preview); no two-hand gestures, no custom gestures, no voice-only paths.
- **Consent** — none of the five record, identify, or follow people; the spatial anchors are objects (pan, plant, bench, hook, flat-pack), never a person.