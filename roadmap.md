# Diorama Arcade — Phased Game Development Roadmap

A staged build plan for expanding the **15 ultra-high-resolution storybook dioramas** (*Riverside, Wizarding Room, Fun Fair, Street Market, Farm, Zoo, Restaurants, Classroom, Camp, Kitchen, Park, Football Stadium, Shop, Music Room, and Shopping Centre*) into a multi-game family puzzle arcade — with **zero new scene artwork required**.

---

## Foundation Already Completed (Baseline)
- **15 high-resolution `2688×3600` dioramas** upgraded via seamless 4-quadrant enhancement in a unified French-Belgian *ligne-claire* storybook aesthetic.
- **Classic Seek & Find** with 4 difficulty tiers (**I Cozy**, **II Explorer with interactive covers**, **III Master ink silhouettes**, **IV Eagle Eye camouflaged 25-item + decoy clutter mode**).
- Pan & zoom diorama stage, coordinate-mapped item manifest (`1792×2400` world space), custom SVG item artwork, interactive cover props, and sound effects.

---

## Phase 1 — Game Mode Hub & Shared Architecture
**Goal:** Introduce a clean, kid-friendly **Mode Switcher** so every diorama can be launched into multiple distinct games while reusing the existing pan/zoom stage and asset preloading.

- Add a top-level **Game Mode Selector** (e.g., *Seek & Find*, *Snapshot Hunt*, *Color-Splash*, *Lantern Night*, *Mini-Mysteries*, *Flash Recall*, *Zoom-Out Quiz*, *Jigsaw Studio*, *Pass & Play*).
- Refactor `DioramaStage` to accept modular **Stage Overlays & Input Modes** (pointer tap, magnifier lens, lantern mask, color-bloom mask, jigsaw canvas, pin-dropper).
- Persist per-mode stars, best times, and streaks in `localStorage`.

**Milestone:** Players can switch game modes cleanly from any of the 15 dioramas without leaving the storybook UI.

---

## Phase 2 — Snapshot Crop Hunt (*"Where Is This?"*)
**Goal:** Infinite, un-memorizable replayability that directly showcases the crisp `2688×3600` detail.

- **Dynamic Crop Generator:** Randomly samples valid high-contrast circular/polaroid crops (`180×180px`–`240×240px`) directly from the live high-res WebP canvas on each round (avoiding empty borders/flat sky).
- **3 Difficulty Tiers:**
  - *Easy:* 6 upright medium crops with warm zone hints.
  - *Medium:* 10 tighter crops, slight rotation (`±15°`).
  - *Expert:* 15 micro-crops, full rotation (`±90°`) or mirror flip.
- **Scoring:** Accuracy ring feedback ("Bullseye!", "Close!"), streak multiplier, and instant "New Random Round" replay button.

**Milestone:** Every diorama becomes infinitely replayable with zero memorization.

---

## Phase 3 — Visual Atmosphere Modes: *Color-Splash Restore* & *Lantern Night Search*
**Goal:** Add two deeply tactile, distraction-free visual twists that feel brand new for kids and adults alike.

### 3A. Color-Splash Restore (*Find All*-inspired)
- Render the diorama in warm sepia / archival ink monochrome using CSS/Canvas masking.
- Each found treasure or matched crop triggers a smooth radial **watercolor bloom** spreading outward from that coordinate.
- Completing all targets restores the full vibrant diorama with a celebratory postcard reveal.

### 3B. Lantern Night Search
- Dim the scene into cozy amber-indigo twilight.
- The player's cursor/touch drags a warm glowing **brass lantern beam** (radial spotlight mask) to scan the diorama.
- Optional *Narrow Wick* toggle for extra challenge on higher difficulties.

**Milestone:** Familiar dioramas gain two distinct, cozy sensory modes without distracting animations.

---

## Phase 4 — Pass-and-Play *"Hide & Challenge"* (2-Player Family Mode)
**Goal:** Turn the app into a collaborative parent-and-kid or sibling social game where kids become the puzzle makers.

- **Creator Phase (Player 1):**
  - Pick any of the 15 dioramas.
  - Zoom in and drop **3 to 8 secret pins** anywhere on background artwork details (e.g., *the owl on the barn roof*, *a tiny teapot*, *a cheering fox*).
  - Choose clue type per pin: **Auto-Snapshot Crop**, **Typed Mini-Clue**, or **Both**.
- **Hand-Off Screen:** Privacy curtain ("Hand the device to Player 2 — Ready to Hunt!").
- **Seeker Phase (Player 2):** Find every custom pin against an optional friendly timer, then swap roles and compare scores.
- **Optional Share Code:** Encode custom pin coordinates + clues into a compact URL hash so families can text a challenge to each other.

**Milestone:** Unlimited user-created hunts across all 15 worlds.

---

## Phase 5 — Storybook Detective: *Mini-Mysteries* & *"Fact or Fib"*
**Goal:** Add narrative deduction and reading-comprehension puzzles (*MicroMacro*-style) for older kids and adults.

### 5A. Chained Mini-Mysteries (Case Files)
- Author 1–2 multi-step detective cases per diorama (4–5 linked visual clues each) grounded in real drawn characters and props (e.g., tracing a missing pie in *Kitchen*, a lost ticket in *Fun Fair*, or a mischievous fox in *Farm*).
- Finding Step 1 unlocks the story card for Step 2 until the final mystery is solved.

### 5B. "Fact or Fib" (*Alibi Inspector*)
- Present a witness statement containing 3–5 subtle visual contradictions (e.g., *"The stadium clock says 0–0 and the benches are empty"*).
- Players tap the exact spots on the diorama that prove each fib wrong.

**Milestone:** Deep replay value for older kids and adults who enjoy deduction over pure scanning.

---

## Phase 6 — Flash Recall (*Memory Switch*)
**Goal:** A fast, high-energy visual memory brain-teaser powered by the existing SVG prop library.

- **Study Phase (10 seconds):** Display a focused diorama zone with 6–10 extra props cleanly placed on valid surfaces.
- **Blackout Transition (2 seconds):** Curtain drops while the engine removes, relocates, or swaps 2–4 items.
- **Recall Phase:** Players tap where items vanished or changed; earn accuracy badges and escalating rounds (more items, shorter study timer).

**Milestone:** A totally distinct cognitive game (short-term visual memory) built from existing sprites.

---

## Phase 7 — Cross-Diorama *"Which World?"* Zoom-Out Quiz
**Goal:** A brisk 2-minute family trivia & daily challenge uniting all 15 worlds.

- Start the camera zoomed **8× into a tiny iconic detail** from a random diorama.
- Slowly zoom outward over 10 seconds while showing 4–6 diorama answer buttons (or all 15 in Expert mode).
- Earlier guesses award higher points; support a 10-question **Daily Challenge** (date-seeded so everyone gets the same sequence each day) and streak tracking.

**Milestone:** Quick-session replay loop spanning the entire 15-diorama library.

---

## Phase 8 — Cozy Jigsaw & Tile-Swap Studio
**Goal:** Evergreen relaxing puzzle play tailored to dense, character-rich illustrations.

- **Jigsaw Mode:** Procedural interlocking Bezier piece slicing directly from each `2688×3600` WebP canvas:
  - *Kids:* 16 pieces (`4×4`) with magnetic snap & faint ghost guide.
  - *Family:* 36 pieces (`6×6`) with edge-piece tray filter.
  - *Master:* 64–100 pieces with optional piece rotation.
- **Tile-Swap Mosaic:** Classic grid swap where clicking two tiles exchanges them until the diorama locks back together.
- Auto-save in-progress boards so players can finish larger puzzles across sessions.

**Milestone:** Complete cozy puzzle suite leveraging all 15 illustrated worlds.

---

## Recommended Build Order Summary

| Stage | Feature | New Art Needed | Target Audience | Replayability |
| :--- | :--- | :---: | :--- | :--- |
| **Phase 1** | Mode Switcher & Stage Architecture | None | All ages | Foundation |
| **Phase 2** | Snapshot Crop Hunt (*Where Is This?*) | None | Kids & Adults | Infinite (procedural) |
| **Phase 3** | Color-Splash Restore & Lantern Night | None | Young Kids / All | High |
| **Phase 4** | Pass-and-Play *Hide & Challenge* | None | Families / 2-Player | Infinite (player-made) |
| **Phase 5** | Mini-Mysteries & *Fact or Fib* | None | Older Kids & Adults | Medium-High (story) |
| **Phase 6** | Flash Recall (*Memory Switch*) | None | Kids & Families | Infinite (procedural) |
| **Phase 7** | *Which World?* Zoom-Out Daily Quiz | None | All ages | Infinite (daily + random) |
| **Phase 8** | Cozy Jigsaw & Tile-Swap Studio | None | All ages | High |
