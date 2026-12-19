# GHOST//SPIDER — Visual Evidence Gallery & Defect Audit

**Public gallery:** https://xojcode.github.io/ghost-spider-visual-audit/

Actual gameplay visual evidence for the GHOST//SPIDER GTA San Andreas web-swinging mod, captured in the isolated development clone. No mockups, no Blender previews presented as gameplay, no generated or retouched promotional screenshots.

This repository preserves the original baseline audit (build `6843B9D0A70A67101492696B5881924D7C58AED656915D1471FA3EEBC6F6D43E`, commits `7644b1a` and `c7bf4a1`) unchanged, and appends after-remediation verification from the final rebuilt ASI:

- **Final tested ASI:** `GHOST-SPIDER.asi` SHA-256 `F8A629DDD35C466CCCC362DBC4189027C2941BA4D0C83377FA92C94E6C0ADB95` (1,290,752 B)
- **Installer:** `GhostSpiderInstaller.exe` SHA-256 `0D37709A53E65A5D9B8C387C293FCDD732EE39160566BAEF8E300F22C16DA913`
- **Release package:** `GHOST-SPIDER-v0.1.0.zip` SHA-256 `E150BDC7AB234C5403BCDEA9437ACFCC42363F96604B88951457BA29C92967A9` (1,767,027 B)
- **Automated tests:** host 18/18 groups / 203,669 checks PASS; static PE/import/marker checks PASS; installer 8/8 PASS; official installer update to isolated clone with `--keep-existing-config` exit 0 (backup `GHOST-SPIDER\backup\20261219-014709289`).
- **Shared CSS note:** `style.css` keeps baseline rules and adds only the after-page green status dot rule.

## After-remediation evidence (appended, final build F8A629DD…)

- **31 after gameplay PNGs (28 curated captures + 3 extracted release frames) + 5 after derived PNGs** added under `images/after/` and `images/after/derived/` (unretouched high-quality zooms and exact frames extracted from raw after video).
- **4 after gameplay clips / 10.65 s** added under `videos/after/`: focused R-hand shoot/attach, focused L-hand shoot/attach/expiry retract, main zip→swing→release retract, clean plugin-HUD-off swing→release retract.
- **Sessions captured on the final build in isolated clone:**
  - `main-20261218-192938` — HUD-on diagnostic, 48 s raw video + 14 PNGs (aim/zip→swing→release→reattach).
  - `focused-20261218-193854` — HUD-on diagnostic, 34 s raw video + 21 PNGs (R/L shots, attach, expiry retract, camera probes, zip/launch attempt, swing/release).
  - `clean-20261218-194101` — plugin `ShowDebugHud=0`, 34 s raw video + 21 PNGs (clean R/L attach, expiry retract, zip/splat frames, swing/release; game tutorial prompt remains in a few frames).
  - `launch-20261218-194256` — HUD-on diagnostic, 34 s raw video + 5 PNGs (standby + short-distance zip/point-launch flight; honest capture limit noted).
- **Technical changes verified by gameplay:**
  - Hand attachment: `SampleHandRig()` samples both hands/wrists with `CPed::GetBonePosition` (BONE_RIGHTHAND=25/LEFTHAND=35, wrists 24/34); palm socket = hand + normalize(hand−wrist)×clamp(|hand−wrist|×0.25, 0.01, 0.05 m); logged explicit matrix fallback; render-time resample in `OnDrawing` locks rope/cuff to posed hand.
  - Hand routing: R1 shot/new zip/new attach alternate R/L; active hand persists through attached swing; preview uses next hand; HUD shows `hand=R/L`.
  - Pose: native `CPedIK::PointGunAtPosition` torso aim + GTA `IKChainManager_c::AddIKChain` (0x618750 via g_ikChainMan 0x00C15448; HAnim effector R=24/L=34, pivot BONE_ROOT=0, CUSTOM slot, speed 0.85; 12-tick grace; removed on cutscene/dead/drift/idle release/disengage).
  - Rendering v2: five regenerated Blender 4.5.9 assets (Shoot 345v/616t, Swing 527v/960t, Zip 375v/672t, Cuff 85v/128t, Splat 180v/160t), thin silk profiles, mipmap+auto-mipmap rasters with `rwFILTERLINEARMIPLINEAR` trilinear filtering, per-vertex lighting, traveling-wave flow with exact endpoints, camera-distance width/fade, 3D normal-aligned anchor splat replacing the 2D square marker, wrist cuff, distance-based shoot flight (0.12–0.45 s), curved/fading release retract (0.26 s) and pending expiry retract (0.22 s).
- **Revised statuses (see gallery `#after-status` tables):**
  - Fixed — visually verified: VD-01, VD-02, VD-03, VD-05, VD-06, VD-08, VD-10 (required core), VD-11 (capture context).
  - Partially fixed — visually verified: VD-04, VD-07, VD-09.
  - Hypotheses: H-01 verified/resolved; H-02 verified/resolved with residual one-frame zip-start lag; H-03 **not yet verified / still open**; H-04 verified; H-05 partially verified (core states; full transition matrix untested); H-06 partially measured (stay-alive/CPU/WS only, no FPS profile); H-07 fixed.
- **Honest limitations:** transient one-frame pose/origin lag at exact first zip-start frame (next frames hand-correct); procedural 2-point flow not multi-segment physics rope; no swept world clipping (H-03); no explicit anisotropic/fresnel/soft-alpha silk; splat small/foliage-occluded at 30–45 m; no custom finger/recoil/crouch animation; shoot↔swing handoff still state/timer-driven; no physical DualShock 4 hardware test; no full 360° front orbit; launch session short-distance 5 m zip arrived before capture; no long soak/FPS profiling.
- Raw after sessions with logs, driver markers, full summary JSON and videos are preserved locally in `logs\visual-evidence-after-20261218\raw\`.

## Baseline evidence (preserved before-remediation history)

- **49 original 800×600 gameplay PNGs** across four baseline capture sessions (main, details, launch, angles), including duplicate control probes, failed attempts, and capture-timing misses.
- **12 labelled digital-zoom crops** of baseline originals (unretouched high-quality crops; originals linked and included).
- **7 baseline gameplay clips / 16.47 s total** embedded as HTML5 MP4: web shooting + attachment, right-hand attempt, continuous swing arc, release + reconnect, zip→point launch, labelled 0.35× slow-motion zip→launch, and web-attached camera-angle sweep.
- **Baseline hand attachment investigation:** documents that baseline build used fixed `position_ + (0, 0, 1.05 m)` in `src/traversal.cpp`, never a hand bone, with no left/right routing and no bone API calls; baseline gallery is preserved unchanged under `images/raw/`, `images/closeups/`, `videos/`, and the lower part of `index.html`.
- **Baseline rendering investigation and defect report:** geometry, origin/destination, thickness/LOD, UV/texture filtering, lighting/material, depth/occlusion, camera-relative behaviour, frame stability, timer pops; confirmed defects VD-01..VD-11 and hypotheses H-01..H-07 are preserved with original baseline statuses (historical “not implemented”).
- **Baseline capture summary:**

| Session | Raw video | Original PNGs | Purpose |
|---|---:|---:|---|
| main | 48 s | 14 | standby, aim preview, zip→launch, high-momentum swing arc, release residual, failed reconnect shot, 41.66 m reattach swing |
| details | 42 s | 11 | left/right hand shoot requirement attempts, pending web, failed legacy `mouse_event` probes |
| launch | 34 s | 5 + 3 extracted video frames | adaptive L2+R2 zip + Space point launch (log `point launch -> speed 43.70`); genuine `state=Zipping speed=38.0` video frame |
| angles | 42 s | 16 | camera input probes + attached-web angle sweep via Win32 `SendInput` relative mouse |

Captured from the running isolated GTA SA v1.0 US Hoodlum+LAA clone at 800×600 using keyboard debug mapping (no physical DualShock 4 hardware connected), FFmpeg 9.1 `gdigrab` desktop capture at 12 fps, GDI full-frame screenshots, and log-driven capture orchestration.

## Notes

- Baseline raw Session 1 frames `03-zip-start.png` / `04-zip-active.png` missed active Zipping due to log-poll timeout and are labelled failed-capture timing; genuine Zipping frame is from Session 3 raw video. Baseline legacy `mouse_event` and control probes are retained and labelled.
- After-clean frames have plugin debug HUD disabled (`ShowDebugHud=0` temporarily, restored after session); native GTA tutorial prompts/blue cone remain in some frames and are not mod artifacts.
- Baseline derived crops and labelled slow-motion clip (`clip-06`) remain clearly identified; after derived closeups/frames are listed with their source originals in the gallery “After remediation” sections.
