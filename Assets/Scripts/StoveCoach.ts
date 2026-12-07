// Stove Coach — 4-step Garlic Butter Salmon recipe lens for SPECS (Lens 5.25.1).
//
// TypeScript lens scripts in this project use NO imports: every runtime type
// (ScriptComponent, BaseScriptComponent, SceneObject, vec3, and the
// Spectacles/InteractionKit types) is a global declaration or a runtime symbol
// resolved by the bundler. Importing "lens" fails the compile because there is
// no module named "lens" in this tsconfig, and it poisons every later symbol.
//
// Canonical 5.25.1 pattern (confirmed from the shipped Bitmoji 3D package):
//     @component
//     export class X extends BaseScriptComponent { onAwake() {} onUpdate() {} }
//
// Scene (authored in the editor, all parented to StoveCoachHub, a world-space
// root ~90 units out and below the eye):
//   CardPanel    light semi-transparent background
//   Title        Text
//   Body         Text
//   Meta         Text (timer readout)
//   TimerRing    thin RenderMeshVisual ring — radial = countdown
//   TimesUpFlash RenderMeshVisual "Time's up!" background
//   NextButton   RenderMeshVisual + a runtime-added SIK Interactable
//   Chime        empty (reserved for a chime later)
//
// This component finds its own node (the hub), binds the named children, wires
// the SIK "Next" Interactable, runs the 4-step state machine on each pinch /
// click, drives the 60 s depleting timer ring on steps 3 & 4, flashes
// "Time's up!" for ~3 s, then shows "Done!" and disables Next.

@component
export default class StoveCoach extends BaseScriptComponent {

	private static readonly STEPS = [
		{ title: "1. Heat the pan",     body: "Medium-high. A drop of water should sizzle and dance." },
		{ title: "2. Add the salmon",   body: "Skin-side down. Don't move it for about 90 seconds." },
		{ title: "3. Baste & butter",   body: "Spoon the hot garlic butter over the fillet. 60 s." },
		{ title: "4. Rest, then plate", body: "Off the heat. Rest 60 s, then plate it." }
	]

	private hub: SceneObject
	private title: SceneObject
	private body: SceneObject
	private meta: SceneObject
	private ring: SceneObject
	private flashBg: SceneObject
	private button: SceneObject
	private interactable: any

	private state: number = -1
	private running: boolean = false
	private remaining: number = 0
	private readonly stepSeconds: number = 60
	private flashTicks: number = 0
	private wired: boolean = false

	// ---- lifecycle ----------------------------------------------------------

	onAwake(): void {
		this.hub = this.sceneObject

		this.title   = this.child("Title")
		this.body    = this.child("Body")
		this.meta    = this.child("Meta")
		this.ring    = this.child("TimerRing")
		this.flashBg = this.child("TimesUpFlash")
		this.button  = this.child("NextButton")

		this.ensureInteractable()
		this.showStart()
	}

	onUpdate(): void {
		// "Time's up!" flash auto-hides after ~3 s (frame-counter based).
		if (this.flashTicks > 0 && !this.running && this.state < StoveCoach.STEPS.length) {
			this.flashTicks++
			if (this.flashTicks > 180) {
				this.setFlash(false)
			}
		}

		if (!this.running) {
			return
		}
		this.remaining -= 1 / 60
		const f: number = Math.max(this.remaining / this.stepSeconds, 0)
		if (this.ring) {
			// Radial countdown: shrink X/Y, keep Z thin so it stays a visible ring.
			;(this.ring as any).getTransform().setLocalScale({ x: f, y: f, z: 0.2 })
			this.ring.enabled = f > 0.001
		}
		this.setMeta(Math.max(0, Math.ceil(this.remaining)))
		if (this.remaining <= 0) {
			this.running = false
			this.setRing(false)
			this.flashTimesUp()
		}
	}

	// ---- state machine ------------------------------------------------------

	private showStart(): void {
		this.state = -1
		this.running = false
		this.setText(this.title, "Stove Coach")
		this.setText(this.body, "Garlic Butter Salmon — 4 steps, about 4 minutes.")
		this.setText(this.meta, "Tap Next to begin")
		this.setRing(false)
		this.setFlash(false)
	}

	private onTap(): void {
		if (this.state >= StoveCoach.STEPS.length - 1) {
			this.finish()
			return
		}
		this.state++
		const s = StoveCoach.STEPS[this.state]
		this.setText(this.title, s.title)
		this.setText(this.body, s.body)
		this.startTimer()
	}

	private finish(): void {
		this.state = StoveCoach.STEPS.length
		this.running = false
		this.setText(this.title, "Done!")
		this.setText(this.body, "Plated and ready to eat.")
		this.setText(this.meta, "Enjoy it hot.")
		this.setRing(false)
		this.setFlash(false)
		if (this.button) {
			this.button.enabled = false
		}
	}

	private startTimer(): void {
		this.remaining = this.stepSeconds
		this.running = true
		this.flashTicks = 0
		this.setRing(true)
		;(this.ring as any).getTransform().setLocalScale({ x: 1, y: 1, z: 0.2 })
		this.setMeta(this.stepSeconds)
	}

	// ---- SIK wiring ---------------------------------------------------------

	// The Next button needs a runtime SIK Interactable to receive pinches. We try
	// to find one the editor already attached; if the editor did not (a common
	// case for authored buttons), we try to add it. If neither works, the script
	// still renders the full state machine (driven by Preview's own gesture
	// injection) — the button is just a visual.
	private ensureInteractable(): void {
		if (!this.button) {
			return
		}
		const b: any = this.button
		// 1) already-attached Interactable?
		let c: any = null
		try {
			c = b.getComponent("InteractionComponent")
		} catch (e) { /* not a registered name */ }
		if (!c) {
			try {
				c = b.getComponent("Interactable")
			} catch (e) { /* not a registered name */ }
		}
		if (c) {
			this.interactable = c
			this.wire()
			return
		}
		// 2) not attached: try to create one at runtime (no-op if the engine
		//    doesn't allow dynamic component creation from scripts).
		try {
			const cls: any = (globalThis as any).Interactable
			if (cls && typeof b.createComponent === "function") {
				const made = b.createComponent(cls)
				if (made) {
					this.interactable = made
					this.wire()
					return
				}
			}
		} catch (e) { /* fall through */ }
	}

	private wire(): void {
		if (this.wired || !this.interactable) {
			return
		}
		this.wired = true
		const it: any = this.interactable
		try {
			const TPE: any = (globalThis as any).TargetingPriority
			const highVal: number = (TPE && typeof TPE.High === "number") ? TPE.High : 1
			it.targetingPriority = highVal
		} catch (e) { /* priority is optional */ }

		try {
			if (it && typeof it.onTriggerStart !== "undefined") {
				it.onTriggerStart.add(() => { this.onTap() })
			} else if (it && typeof it.onTap === "function") {
				it.onTap = () => { this.onTap() }
			}
		} catch (e) { /* wiring is optional */ }
	}

	// ---- "Time's up!" flash -------------------------------------------------

	private flashTimesUp(): void {
		if (this.flashBg) {
			this.flashBg.enabled = true
		}
		this.flashTicks = 1
	}

	private setFlash(on: boolean): void {
		if (this.flashBg) {
			this.flashBg.enabled = on
		}
		this.flashTicks = 0
	}

	private setRing(on: boolean): void {
		if (!this.ring) {
			return
		}
		this.ring.enabled = on
	}

	// ---- helpers ------------------------------------------------------------

	private child(name: string): SceneObject {
		const kids: any[] = (this.hub as any).children || []
		for (let i = 0; i < kids.length; i++) {
			if (kids[i].name === name) {
				return kids[i]
			}
		}
		return this.hub
	}

	private setText(obj: SceneObject, text: string): void {
		const t: any = (obj as any).getComponent("Text")
		if (t) {
			t.text = text
		}
	}

	private setMeta(seconds: number): void {
		this.setText(this.meta, seconds + " s")
	}
}