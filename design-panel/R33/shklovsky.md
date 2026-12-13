# Critic: Shklovsky, round R33

Observed:
- /config/linoleum/site/index.html:212 (phone statusbar sticky, 62 px, bottom 57), :239 (preview 120 px under 700 px tall), :2186-2189 (empty-export error), :2723 (label status), :2987 (card thumbnail), :3041-3059 (segment waveform), :3504 (selection bar), :3550 (level meter).
- Read-only scratch probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r33/shklovsky/: rects640/ and rects844/ (probe-rects640.js, 390 x 640 and 390 x 844), phone640/w390-stack-with-waiting.png (probe-phone31.js, VH 640), trimwave/trimwave.png, plus re-runs of probe-select.js, probe-labels.js and probe-caption.js.
- Q3 renders: /config/linoleum/design-panel/evidence/Q3/multi-select-1280.png, scene-labels-1280.png, caption-export-captioned.png, caption-export-plain.png, caption-trim-panel.png, scene-gain-trim.png, timeline-waveform-1280.png.
- ffmpeg volumedetect on /config/tmp/claude-1000/s/584290413727/scratchpad/assets/kitchen.webm.

Findings:
F1 [praise] The Main waveform (timeline-waveform-1280.png; index.html:3041-3059) turns silence inside a scene into a visible gap. Labels (scene-labels-1280.png) put the name first on each card.

F2 [defect] Blocking. DESIGN-LOG line 2275 (M67) says the transport stays clear of the status bar. At 390 x 640 it does not. At rest (rects640): status bar 521-583, Mute and Loop 498-542 (lower 21 px hidden), time readout 511-529, level meter 569-583 and Fullscreen 554-598 under the status bar and tab bar. phone640/w390-stack-with-waiting.png shows Mute and Loop cut at the status line. At 844 the same controls clear the bar (rects844: Mute 558-602, bar 725-787). The R32 F2 figures now match the build (preview 313-433 at index.html:239), but the layout they measure fails.

F3 [claim] M63's 640 figures (preview 533-752) are superseded by the M67 cap; cite the R33 numbers instead.

F4 [claim] R32 F4 is closed: evidence/M63/loaded-390-phone-results.json has 30 steps, no step errors, pageErrors []. R32 F5 is open: DESIGN-LOG line 2313 defers the 360 step-05 race, and verification-passes.json lists no 360 step. R32 F3 and F6 were not re-measured.

F5 [defect] The preview meter shows silence over sound. scene-gain.json open_observation reports zero from 0.9 to 2.0 s. volumedetect on kitchen.webm gives mean -18.8 dB, max -0.9 dB over 0.9-2.0 s (mean -12.0 dB over 2.3-3.5 s). That window is audible, so the zero is a meter fault, not source silence. The 3.8 ratio (preview_meter_peak_px) names no window. Non-blocking.

F6 [defect] Gain and fades have no visible form. scene-gain-trim.png shows a slider reading "-6 dB" and fade seconds. Neither the segment waveform (index.html:3058) nor the trim waveform (index.html:1584-1611) draws an envelope, so a faded scene looks unfaded in the lanes. Non-blocking.

F7 [defect] The idle level meter is an unlabelled empty 70 x 14 px box beside Fullscreen (1280: Fullscreen 839-883, meter 895-965; index.html:3550). It reads as a stray line in multi-select-1280.png. Still an open owner item. Non-blocking.

F8 [claim] scene-labels.json statusEdit still says "labelled"; the build says "label set to" (index.html:2723; labels re-run). Card thumbnails in the labels, caption and gain renders are black because the fixtures hold thumb null (caption-project.json, labels-project.json; index.html:2987). verification-passes.json lists groups and PASS with no values.

F9 [claim] The blank trim "Audio waveform" box in timeline-waveform-1280.png is not a fault found: a fresh run after 8 s draws 5816 opaque pixels in #trimWave (trimwave/trimwave.png). Read the render as captured before the redraw.

F10 [praise] The empty-export error (index.html:2186-2189) names the likely cause in plain words. Re-runs confirm "2 selected", one undo step for Leave out, Remove restored by undo (cardsAfterUndo 4), and caption alpha 158 on the box (caption-export-captioned.png shows a two-line lower third).

F11 [claim] detection-fixtures.json gives 5 of 5 cuts on the seek path and one false cut on the pan (3.5 s). The record states it; the constants stay unproven.
