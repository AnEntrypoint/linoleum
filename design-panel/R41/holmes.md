# Critic: Holmes, round R41

Observed:
- HEAD a9745ad; site/ and AGENTS.md clean. Probes and outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/holmes/: s3.txt (probe-r41-s3.js), caption-loss.js/.txt (new), lanes-tools.js/.txt (new), readout.js/.txt (new), band.txt (probe-r39-band.js), band-draft-scroll.txt, banner.txt, note.txt, reach-many.txt, reach-offer-desktop.txt, reach-offer-phone.txt (r40-reach-offer.js, mode offer), phone-rest.txt (r40-phone-rest.js). Screenshots lanes-pane-720x701.png, lanes-pane-800x600.png.
- index.html:3101 confirm gated on state.scenes.length; 4074 pending note gated on scenes; 3043 saveDraftNow returns with no scenes; 4412 beforeunload prompts only with scenes or queue.

Findings:
F1 [praise] R40 F1 is closed for scene edits. s3.txt: 4 cards on screen, 2 stored, pending note shown; Restore dismissed keeps 4 cards and the banner; accepted shows 2 and the confirm names the 4 scenes.

F2 [defect] Blocking. The same silent loss remains for captions. caption-loss.txt: banner up, 0 scenes; a 2-cue SRT imported via #captionInput reads "2 cues · cues.srt" and no note appears (4074 needs scenes). Restore raises no dialog, captions become "No captions imported", and the status reads "Draft restored: 2 scenes restored". R40 F1 blocked on this class; M88's gates test scenes only.

F3 [defect] Non-blocking, by code reading. Captions-only work is never autosaved (3043 returns with no scenes) and beforeunload does not prompt (4412), so a reload loses it silently.

F4 [defect] Non-blocking. M88's "four of four tool buttons in the row" is wrong. lanes-tools.txt: at 720 by 540, 720 by 600, 720 by 701 and 760 by 760 the row is 200 to 240 px and CC (206 to 250) and Captions (256 to 346) lie outside it; at 800 by 600 Captions does too. Only 900 wide and up shows all four. probe-r41-lanes counted viewport visibility. lanes-pane-800x600.png cuts Captions to "Ca" with no scroll cue; lanes-pane-720x701.png shows zoom only. Reach passes after scrollIntoView, so this is discoverability, not a cover.

F5 [defect] Non-blocking. The Main readout runs together at 720 to 760 wide: readout.txt gives spans at x 0, 28 and 62 in a 90 px box, "0:00.0 total" wraps, and lanes-pane-720x701.png reads "0:000:00:00.0.0". Not the Cairo F6 overrun deferred in M88.

F6 [praise] Band and reach hold. band.txt: transport 7 of 7 at all 15 sizes, 720 by 540 to 1280 by 600; lanes 240 px throughout. band-draft-scroll.txt: 7 of 7 at 720 by 560 to 1280 by 800, status row 61 px. banner.txt: both banner buttons hit at 720 by 560 to 800 by 600. reach-many.txt: 160 of 160 at seven sizes including 720 by 540, 720 by 701 and 1099 by 700. reach-offer-desktop.txt: 32 of 32 at six sizes. reach-offer-phone.txt: 27, 26 and 33 at 390 by 640, 375 by 667 and 360 by 800.

F7 [claim] Restore note: note.txt, 374 px at 390 by 640, not clipped. The pending note at phone width was not measured.

F8 [claim] M85 phone deferral stands. phone-rest.txt: at rest Fullscreen sits under the tab bar at 390 by 640 (40 px) and 375 by 667 (34 px); clear at 390 by 701 and 360 by 800. Reach after scroll passes.

F9 [praise] AGENTS.md:116 matches index.html:259 and 260 for the preview caps and the status clause.

Not re-argued: the 701 to 923 px status row and the preview-caption items (M88 DEFERRED).

Stop test: not met. F2 is blocking.
