# Critic: Holmes, round R33

Observed:
- site/index.html:259-260 (9:16 and 1:1 ratios), :1893-1903 (wrapCaptionLines, ends lines.slice(0, 3)), :1302-1317 (scheduleSceneGain), :1325 (fade clamp per field), :2186-2189 (empty-export stop), :3549-3550 (Fullscreen, levelMeter).
- Renders: design-panel/evidence/Q3/multi-select-1280.png, scene-labels-1280.png, caption-export-captioned.png, caption-export-plain.png, scene-gain-trim.png, timeline-waveform-1280.png.
- Probes (scratchpad/r33/holmes/): probe-h1.json (caption wrap and gain; the two functions copied verbatim from index.html), probe-h2.json (transport), probe-h3.json (390 x 844 trim pane), probe-h4.json (trim waveform paint). Repo unchanged.

Findings:
F1 [praise] Multi-select, labels, captions and gain hold in renders and probes: multi-select.json "2 selected", cardsAfterUndo 4; scene-labels.json savedLabels; caption-export-captioned.png shows the two-line box; captions.json 7.94 s for an 8.00 s edit.
F2 [praise] The empty export stops with a message (index.html:2186-2189); verification-passes.json pass2 shows no file and Download enabled.
F3 [defect] Blocking. Captions are cut silently. wrapCaptionLines keeps three lines (index.html:1902) while the field takes 120 characters (:2823). probe-h1.json caption: 120 of 120 characters drawn at 16:9, 79 at 1:1 (5 lines needed), 111 at 4:3, 38 at 9:16 (10 lines needed). M76 proved only 16:9 (captions.json canvasRatio), and AGENTS.md:107 does not mention the cut.
F4 [defect] Fades whose sum exceeds the scene length give a wrong envelope. Each fade is clamped alone (index.html:1305-1306). probe-h1.json gain: a 3 s scene with 2 s fades steps to full gain at 1.0 s (ramp wants 0.5) and reads 0.75 at 2.25 s (wants 0.375). Export uses the same function (:2094). Non-blocking.
F5 [defect] At 1280 px the Fullscreen label runs into the level meter. probe-h2.json "1280x800": button 42 px, text 76 px, levelMeter from x 895; the row overflows by 5 px. Visible in multi-select-1280.png. Non-blocking.
F6 [defect] The phone gain slider is 16 px tall (probe-h3.json inputs, "Gain for scene 1, decibels"); the other trim controls are 44 px. No phone render of the new trim fields exists (DESIGN-LOG.md:2380). Non-blocking.
F7 [defect] Deferred items have no closing evidence. DESIGN-LOG.md:2311 defers the 0.13 s loaded cut and the -0.077 s outlier to "item 4 and the verification pass". verification-passes.json has no export-timing group, and DESIGN-LOG.md:2420 lists none. AGENTS.md:95 still states the band. Non-blocking.
F8 [defect] No M71 to M74 sections exist (M70 at DESIGN-LOG.md:2335, M75 at :2354), yet M71 and M74 are cited at :2120 and :2151. Non-blocking.
F9 [defect] The preview meter zero (DESIGN-LOG.md:2392, :2426) is still open. The M77 peak ratio 3.8 (scene-gain.json) spans the same 2.5 s window, and the record does not say which samples were used. Not reproduced. Non-blocking.
F10 [claim] DESIGN-LOG.md:2388 says the fade-out "fits". scene-gain.json fade_out_grid gives 12.9, 15.7 and 19.0 dB against 12.0, 14.5 and 18.0 predicted for a linear ramp on -12 dB; the window length is unrecorded.
F11 [claim] R32 carry-over. F3 (band) is open (F7). F4 (390 x 640): no 640 render in evidence/Q3; open. F5 (queue cue) is a recorded design choice (DESIGN-LOG.md:2047). F8 (760 px): no "760" match in site/index.html.
F12 [claim] timeline-waveform-1280.png shows a blank trim waveform, but probe-h4.json has it painted (5176 to 5816 pixels). The PNG predates the paint; re-capture before citing it.

Verdict: F3 blocks. F7 and F8 need record fixes; the rest are non-blocking.
