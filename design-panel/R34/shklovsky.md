# Critic: Shklovsky, round R34

Observed:
- Build at HEAD a7eb3fd: /config/linoleum/site/index.html:1336-1353 (scheduleSceneGain), :1600-1634 (drawTrimWaveform), :1646-1672 (drawLaneWaveforms), :2218-2219 (empty-recording check), :2446-2478 (selection), :3395-3437 (caption wrap and fit), :3532-3542 (scene card), :4077-4091 (bulk bar).
- Probes run now (harness probe-r33-layout.js, probe-r33-select.js, probe-r33-units2.js, plus two tap and position probes): /config/tmp/claude-1000/s/584290413727/scratchpad/r34/shklovsky/ (layout-390x640.json, layout-390x844.json, layout-1280x800.json, select-*.json, sel-tap-390x640.json, sel-tap-1280x800.json, bulk-390x640.json, pos-390x640.json, pos-390x844.json, pos-1280x800.json; PNGs phone640.png, desk1280.png, bulk-390x640-selected.png, pos-390x640.png, pos-1280x800.png).
- R33 evidence: design-panel/evidence/R33/units.json, meter-diagnosis.json, phone-bulk-and-gain.json.

Findings:
F1 [praise] The lanes show the edit's form. Silence is a flat stretch between speech in the Main lane, and the trim waveform is bright inside the trim and dim outside (index.html:1629-1630; desk1280.png).

F2 [claim] R33 F2 (Blocking) is closed at HEAD. At 390x640 the transport is 409-582, above the tab bar at 583-640, and all seven transport buttons hit themselves (layout-390x640.json). At 390x844 the transport is 532-705 and the status bar 725-787 (layout-390x844.json). At 640 the status bar sits at 802-864, below the fold, as M81's ADAPT records. No blocking item remains.

F3 [claim] Phone touch selection works. Two scrolled taps select scenes 1 and 2, and Delete removes both, 4 to 2 (sel-tap-390x640.json; sel-tap-1280x800.json). The 4-to-3 result in select-390x640.json did not reproduce. That probe used a puppeteer element click, and I did not establish where it landed. The two-selected bar is 120 px at 390 (bulk-390x640.json, bulk.h), matching M81. phone-bulk-and-gain.json records 78 px for the same state, which M81 does not reconcile.

F4 [defect] Non-blocking. No scene card is in the first phone view. At 390x640 the scene pane starts at 582 and the first card at 746; at 390x844 the first card is at 869 (pos-390x640.json, pos-390x844.json: cardsInView 0). pos-390x640.png shows the import block, preview and transport, with the tab bar reading "Scenes 4" and no card. At 1280x800 two cards are in view (pos-1280x800.json). AGENTS.md records the monitor-first order on the Scenes tab. It does not record that the stack, the object being edited, is invisible on first view at phone heights.

F5 [defect] Non-blocking. At 1280x800 the selection tools take 311 px (pos-1280x800.json, bulkSel.h; select.json in R33 measured 278). The first card is cut to its top band under the bar (pos-1280x800.png). The bar hides the scenes it acts on. M81 does not disposition this.

F6 [claim] R33 F5 stays OVERRULED, and the build agrees. The source is silent from 1.12 to 2.40 s (my silencedetect run on assets/kitchen.webm; meter-diagnosis.json sourceSilence, silenceFrom 1.130, silenceTo 2.403).

F7 [claim] R33 F6 is unchanged at HEAD, matching its DEFERRED entry. drawLaneWaveforms and drawTrimWaveform draw peaks only, while scheduleSceneGain (:1336-1353) already computes the fade envelope for the meter. The envelope is computed but not shown.

F8 [praise] Caption fit and gain timing hold. The probe-r33-units2.js rerun at HEAD draws 120 of 120 characters at 1280x720 (3 lines), 720x1280 (6), 1080x1080 (5) and 960x720 (4) (units.json). wrapCaptionLines (:3395-3410) has no line cap, so no words drop. A 1 s fade-out at 2x ramps over 0.5 s of audio time (units.json, fadeOutAt2x). The empty-export check is at :2218-2219.
