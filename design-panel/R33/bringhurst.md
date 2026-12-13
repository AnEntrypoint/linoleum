# Critic: Bringhurst, round R33

Observed:
- Code: /config/linoleum/site/index.html:37, :231-234 (transport buttons), :1296-1298 (fmtDb), :1907 (caption size), :1920 (caption box), :2723 (status quotes), :2734-2740 (card keys), :3254-3275 (new trim fields), :3263-3266 (gain row), :3334 (U+2212), :3537-3551 (transport).
- Probes, HEAD 6415dbf, same origin, run today: scratchpad/r33/bringhurst/measure.txt, phone.txt, placeholder.txt, select.txt (PROBE30), labels.txt (PROBE31), caption.txt (PROBE32).
- Renders: design-panel/evidence/Q3/multi-select-1280.png, scene-labels-1280.png, caption-trim-panel.png, caption-export-captioned.png, scene-gain-trim.png.
- Records: DESIGN-LOG.md:2196-2197, :2236 (R32 F6-F8 DEFERRED), :2303-2304 (R32 F3-F4 resolved), :2392, :2424 (meter open).

Findings:
F1 [praise] R32 F3 and F4 hold. At 390x844 the Scenes-tab transport is 532-705 with Play at 541-585, above the tab bar at 787-844 (phone.txt). At 390x640 the scene pane is 220 px (phone.txt, h640_scenes).

F2 [praise] Multi-select and labels are measured: "2 selected", 0 left out after Undo, "4 selected" after Shift (select.txt); the status names the label change and Undo stays live (labels.txt). The caption box gives white text about 6.2:1 over a white frame, and caption-export-captioned.png reads cleanly at 1280x720.

F3 [defect] Blocking. Transport labels overflow their buttons at 1280x800. "Fullscreen" is 76 px in a 42 px content box and runs 20 px into the level meter (measure.txt, transport1280 and transport4). "- frame" and "+ frame" are 49 px and wrap to two lines. Cause: .transport-btn (index.html:231) has no nowrap or flex guard. The overlap shows in multi-select-1280.png and scene-gain-trim.png. The DESIGN-LOG has no entry for it, and its floor checks (DESIGN-LOG.md:608) do not measure label overflow. Fix: nowrap and flex 0 0 auto, then re-measure at 1280 with four scenes.

F4 [defect] Preview captions fall below legibility on short phones. The caption is 0.055 of canvas height (index.html:1907), so its shown size follows the preview: 17.8 px at 1280x800, 12.1 px at 390x844, 6.6 px at 390x640 (measure.txt). The 10 px floor is in canvas pixels and does not hold on screen. Non-blocking.

F5 [defect] Placeholders in the new fields use the browser default: rgb(117,117,117) on rgb(30,34,43), 3.46:1, at weight 600, the same as typed values (placeholder.txt). index.html:37 gives .url-input a --sub placeholder; .trim-input has none. In caption-trim-panel.png "Name this scene" reads like typed text. Non-blocking.

F6 [defect] Glyphs are inconsistent. Gain reads "-6 dB" with an ASCII hyphen (fmtDb, :1296-1298), while the nudge buttons use U+2212 (:3334). Status copy uses straight quotes (:2723; labels.txt). Non-blocking.

F7 [defect] The Gain field breaks the field pattern: its label wraps a 295 px inline slider, 22 px tall, while other fields stack label over control (:3263-3266; scene-gain-trim.png). Non-blocking.

F8 [defect] Multi-select is pointer-only. sceneCardKeydown (:2734-2740) maps Enter and Space to selectScene only; Ctrl and Shift are read from click events (:1169-1190). A keyboard user cannot build the selection the bulk bar acts on, which reopens the mouse-only gap named at DESIGN-LOG.md:1970. Non-blocking, owner call.

F9 [claim] The meter zero (DESIGN-LOG.md:2392) and the silent cross-origin preview (:2424) stay open in the record. Not re-argued.

Verdict: NOT YET. Blocking: F3, a one-rule CSS change. F4-F8 are non-blocking.
