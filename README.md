# Stove Coach — an AR recipe lens for SPECS

**Learn AR with SPECS — Round 2** · Built with **Lens Studio 5.25.1** + **CLAD** (Snap's Lens agent + Lens Studio MCP)

Stove Coach puts your current recipe step right where your eyes already are — floating
above the pan at the stove, at ~1 m, ~10–15° below eye level. Hands stay in the pan,
eyes stay up. No phone.

## The one spatial moment
You're cooking, hands busy. The active step shows as a readable card and one big **Next**
button anchored to the pan. Timed steps get a spatial countdown ring; when it hits zero a
chime plays **from the stove** (spatial audio) and a "Time's up" banner flashes ~3 s.
Advance by pinching Next (click = pinch in preview). Finish and a "Dish ready — plate it"
card replaces the step in place.

The recipe is a hard-coded 4-step **Garlic Butter Salmon**:
1. Heat pan over medium-high until a drop of water sizzles.
2. Add salmon, skin-down.
3. Baste with butter + garlic — 1:00. *(timed)*
4. Rest 1:00 off-heat, then plate. *(timed)*

Every UI element is parented to a **PanAnchor** world object (never the camera), so the
card stays over the pan as you walk around the room.

## How to open
1. Install [Lens Studio 5.25.1](https://lensstudio.com/download) (arm64 / your platform).
2. Open this Lens Studio project (`.esproj`) in Lens Studio.
3. Run **Interactive Preview**:
   - **W A S D** move · **Q / E** down / up · **right-drag** look · **left click** = pinch
4. Stand ~1 m from the virtual stove's front pan and click **Start**, then **Next** through
   the four steps to the Done card.

## Built with an agent (CLAD)
The lens was authored from [`devpost/design-brief.md`](devpost/design-brief.md) by
**CLAD** driving **Lens Studio's MCP server** (the `lens-studio` MCP): architecture,
node graph, SIK buttons, UI Kit panels, timer logic, and LEAF scenarios.

## Repo layout
```
<project>.esproj        # Lens Studio project (scene, SIK, UI Kit, scripts)
Assets/                 # textures, audio (chime), materials
devpost/
  CONCEPTS.md           # concept shortlist + scoring (Stove Coach = 34/40)
  design-brief.md       # the brief CLAD built from (spatial, input, done criteria)
  video-script.md       # <3 min demo video runbook + narration
```

## Demo video
A <3-minute recording of the lens in Interactive Preview is linked from the Devpost
submission (public on YouTube). See [`devpost/video-script.md`](devpost/video-script.md).

## Submission
- Devpost: **Learn AR with SPECS Round 2**
- Source: this public repo (Lens Studio project + `devpost/` design docs)
- Built end-to-end with an agent (CLAD + Lens Studio MCP) per the Round 2 brief.

## License
MIT. Lens/asset assets as required by Lens Studio.