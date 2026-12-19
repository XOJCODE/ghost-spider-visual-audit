# GHOST//SPIDER — Visual Evidence Gallery & Defect Audit

**Public gallery:** https://xojcode.github.io/ghost-spider-visual-audit/

Actual gameplay visual evidence for the GHOST//SPIDER GTA San Andreas web-swinging mod (current build `GHOST-SPIDER.asi` SHA-256 `6843B9D0A70A67101492696B5881924D7C58AED656915D1471FA3EEBC6F6D43E`), captured in the isolated development clone. No mockups, no Blender previews presented as gameplay, no generated or retouched promotional screenshots.

## Contents

- **49 original 800×600 gameplay PNGs** across four capture sessions (main, details, launch, angles), including duplicate control probes, failed attempts, and capture-timing misses.
- **12 labelled digital-zoom crops** (unretouched high-quality crops of original frames; originals linked and included).
- **7 gameplay clips / 16.47 s total** embedded as HTML5 MP4 video: web shooting + attachment, right-hand requirement attempt, continuous swing arc, release + reconnect, zip→point launch, labelled 0.35× slow-motion zip→launch transition, and web-attached camera-angle sweep.
- **Hand attachment investigation:** confirms the current build uses a fixed `position_ + (0, 0, 1.05 m)` offset in `src/traversal.cpp`, never a hand bone; left/right hand routing is absent; no bone API is called anywhere in mod source. Documents available Plugin-SDK API (`CPed::GetBonePosition` 0x5E4280, `ePedBones` BONE_RIGHTHAND=25 / BONE_LEFTHAND=35) as proposed, not yet integrated or verified.
- **Rendering investigation:** geometry, origin/destination, thickness/LOD, UV/texture/mipmapging, lighting/material, depth/occlusion, camera-relative behaviour, frame stability, timer-driven pops.
- **Visual defect report:** confirmed defects VD-01…VD-11 separated from hypotheses H-01…H-07; each confirmed defect documents references, probable technical cause, source files, proposed correction, and honest status (**not implemented / not visually fixed**).
- **Corrections already implemented** in the build (Blender 3D models, target scoring, swing wall collision, floor collision, pending web sync, release effect) are listed separately and explicitly do not fix the visual appearance/hand-attachment defects in this audit.

## Capture summary

| Session | Raw video | Original PNGs | Purpose |
|---|---:|---:|---|
| main | 48 s | 14 | standby, aim preview, zip→launch, high-momentum swing arc, release residual, failed reconnect shot, 41.66 m reattach swing |
| details | 42 s | 11 | left/right hand shoot requirement attempts, pending web, failed legacy `mouse_event` probes |
| launch | 34 s | 6 + 3 extracted video frames | adaptive L2+R2 zip + Space point launch (log `point launch -> speed 43.70`); genuine `state=Zipping speed=38.0` frame extracted from raw video |
| angles | 42 s | 16 | camera input probes + attached-web angle sweep via Win32 `SendInput` relative mouse |

Captured from the running isolated GTA SA v1.0 US Hoodlum+LAA clone at 800×600 using keyboard debug mapping (no physical DualShock 4 hardware connected), FFmpeg 9.1 `gdigrab` desktop capture at 12 fps, GDI full-frame screenshots, and log-driven capture orchestration. Raw full-session videos, originals, driver logs and markers are preserved locally in the development workspace.

## Notes

- Two Session 1 frames (`03-zip-start.png`, `04-zip-active.png`) missed active Zipping due to a log-poll timeout and show post-zip sky; they are retained and labelled as failed-capture timing, with the genuine Zipping frame taken from Session 3 raw video.
- Session 2 frames 04–07 attempted camera rotation with legacy `mouse_event`, which GTA ignored; retained and labelled as failed camera-control probes.
- Derived crops (`images/closeups/`) and the labelled slow-motion clip (`clip-06`) are clearly identified; originals remain in `images/raw/` and `videos/`.
- The large translucent blue inverted cone visible in some Grove Street frames is a native GTA SA tutorial marker, not a mod rendering artifact.
