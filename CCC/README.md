# CCC-Web 0.3.0

Automatically fetches `../data/crush.atr`, validates the disk and starts INIT continuously. No manual disk selection. Deploy engine files in `CCC/` and the separately supplied, authorized disk in sibling `data/crush.atr`. For local testing serve their common parent with `python3 -m http.server 8000` and open `/CCC/`. The engine ZIP contains no disk image. Browser audio may require a user gesture.

# CCC-Web 0.2.9

City boundary and frustum containment disabled for all orbit shots; arrival shots may place the camera outside the map. Mechanical orbit elevation and zoom limits, obstruction checks and presentation timing retained. Map edges may be visible.

# CCC-Web 0.2.8

Unit population increases trigger a provisional ground-level reveal followed by elevated geographic context. Obstructed or out-of-bounds camera candidates fall back to elevated framing. Arrival identity is inferred from completed-turn snapshots, not guaranteed. Ground shot uses sky background; full low-angle boundary masking is not implemented. Browser verification pending.

# CCC-Web 0.2.7

Untimed gameplay enabled by default. The browser scheduler holds the original gameplay keyboard polling routine until a key arrives; the original BASIC and runtime are unchanged. Menus retain their existing behavior. Uncheck Untimed gameplay to restore the original polling budget. The camera continues rendering while waiting; an active shot may finish before returning to tactical hover. Input is not locked during shots.

# CCC-Web 0.2.0
Load the original disk locally. Run continuously or step in batches. The continuous clock is nominally 60 Hz. Standard character set is approximated using disk glyphs and locally defined parentheses; no ROM included. INIT transfers to CCC65; tested to line 1003 after N.

0.1.3: BASIC SOUND, approximate Web Audio square waves, keyboard polling, string equality token. Audio is sampled per UI tick; distortion is not modeled.

0.1.4: channel INPUT reads ATASCII records from the same file cursor as binary GET; standard-font period glyph corrected. Existing OPEN/CLOSE/GET retained. Vertical menu spacing not yet corrected.

0.1.5: POP handles pending FOR/GOSUB frames (empty stack is tolerated provisionally); repeated FOR variables replace stale frames. Screen RAM and a minimal display-list pointer are now backed by memory, preventing the original sidebar-clear routine from writing over OS zero-page/shadow registers. Near-integer addresses are rounded to avoid floating-point off-by-one register writes. ON GOTO/GOSUB added. Gameplay regression reaches the GOSUB following both POP statements on line 5034 with Goshilla/New York. Full ANTIC/GTIA timing, runtime stack fidelity and gameplay are not yet verified. Later execution may encounter SOUND distortion 80, currently rejected.

0.1.6: USR numeric arguments round to nearest unsigned 16-bit integer, allowing fractional sprite positions during the original attack animation (line 5703). Range checks retained. Failed USR reports raw and converted arguments and sprite variables; debugger displays last 50 attempted statements. Seeded attack regression reaches line 5705 after the animation. Exact Atari floating-point conversion edge cases and browser gameplay remain unverified.

0.1.7: Reset starts INIT; program selector still permits individual debugging. SOUND accepts byte-sized distortion and packs into AUDC (low byte); exact Atari ROM behavior not verified. POSITION snaps near-integer floating-point residue before truncation; candidate fix for moving-object displacement, pending visual verification.

## 0.2.0 experimental graphics branch
Select Enhanced beside the live game screen. Classic remains the default. The renderer reads the current terrain byte and matches its original nine screen characters before substituting a 72×72 procedural tile. Occupied or partially drawn squares retain classic graphics, so temporary classic patches are expected during movement. The monster is composited above the terrain using the original player bitmap. Terrain labels and artwork are provisional interpretations of the original glyphs. Menus remain classic. No game logic or disk data changes. Run `node enhanced-test.mjs` with the original ATR in the parent directory.

## 0.2.1 — World engine prototype
- Read-only world projection from live terrain RAM and BASIC unit arrays; 256 world units per logical cell, X east and Z south.
- Turn-boundary events: section entry, terrain change, monster movement/health and unit counts by original type. Counts are net changes, not confirmed individual arrivals or deaths; array slots are not persistent identities.
- Enhanced renderer paints terrain independently and overlays changed character glyphs without opaque backgrounds. Intermediate effects may still appear as glyphs. Classic remains unchanged.
- World inspector exposes current positions and recent events. No 3D or continuous animation yet.

## 0.2.2 — 3D prototype
Select 3D Prototype after starting a game. Three.js 0.170.0 loads from jsDelivr (internet and WebGL required). Drag to orbit/tilt, scroll to zoom. The classic screen stays below for status and keyboard input. The scene is a live view of the active section, not yet the entire city. Units are generic placeholders; terrain geometry and bridges are provisional. Camera is manual, not cinematic. No original game data included.

## 0.2.3 — Persistent city and floating camera
All 16 sections are projected from live terrain RAM ($7000), using the original section-major layout. Only active-section actors are rendered. Terrain groups are retained and replaced only when their type changes. Automatic camera follows a blend of the monster and active section center with frame-rate-independent easing. Drag or scroll overrides tracking; Resume automatic camera restores it. No collision avoidance or scripted cinematic cuts yet. Browser performance and visual framing need live testing.

## 0.2.5 — CameraAI
Four selectable shot scales, smoothed manual orbit and zoom, predictive tracking, and ground-plane frustum constraints. The city shot fits the available footprint rather than showing empty ground outside the map. Street-level framing is constrained near edges. Building collision/occlusion and event-directed shots remain future work. No runtime changes. Run `node camera-test.mjs` for geometry tests.

## 0.2.5 — Automatic director prototype
Automatic director defaults to a stable north-up neighborhood composition during the original gameplay keyboard polling loop (504/510 called by 5039). During action it tracks the monster and requests short shots from committed terrain, health and population events. Population increases are not exact arrival identities. Shots are best effort and yield to input; no response timer changes, hard cuts, occlusion solver or cinematic execution holds yet. Manual override remains available. Camera reason appears above the 3D view.

## 0.2.7
Separate presentation gate in continuous 3D play. At gameplay polling boundary, queued turn-summary events receive timed shots, then the camera returns to tactical framing before input is enabled. Escape skips remaining shots. Classic and debugger stepping retain their existing behavior. Placeholder durations and a three-second return timeout; no per-action animation completion signals yet. Events are turn summaries, not exact action chronology.
