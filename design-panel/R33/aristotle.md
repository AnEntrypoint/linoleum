# Critic: Aristotle, round R33

Observed:
- Code: site/index.html:212 (sticky statusbar, bottom 57px), :231 (.transport-btn min-width 44px), :1169-1190 (sceneCardClick), :1302-1316 (scheduleSceneGain), :1322-1334 (setSceneAudio), :1546-1548 and :1584-1590 (waveform), :1893-1902 (wrapCaptionLines), :3537-3557 (transport). AGENTS.md:107. DESIGN-LOG.md:2275-2318 (M67, M68), :2319-2429 (M69-M79).
- Probes (new, read-only): /config/tmp/claude-1000/s/584290413727/scratchpad/r33/aristotle/results.json, from probe-r33.js and probe-caption-wrap.js, at 1280x800, 390x844, 390x640, 360x800 and the phone Trim tab.
- Renders: r33/aristotle/full-390x640.png, transport-390x640.png, transport-1280x800.png, full-390x844.png, trimtab-390x844.png; design-panel/evidence/Q3/multi-select-1280.png, scene-labels-1280.png, caption-trim-panel.png.

Findings:
F1 [defect] Blocking. At 390x640 the sticky status bar covers the transport at rest. results.json phone390x640: statusbar 521-583; Fullscreen 554-598 hit-tests to DIV.statusbar; the Mute/Loop row (498-542) and time readout (511-529) are partly under it (full-390x640.png). M67 and M68 (DESIGN-LOG.md:2275-2318) call the transport clear and R32 F1 RESOLVED, but design-panel/evidence/Q1/status-probes.json measured only the transport box and the Play row. R32 F1 is not closed.

F2 [praise] R32 F3 holds. At 390x844 the transport is 532-705 with Play at 541-585; the status bar (725-787) sits above the tab bar (787). At 360x800 the status bar is 681-743. No horizontal overflow.

F3 [defect] Desktop transport overflows. At 1280x800 it is nowrap, scrollWidth 685 against clientWidth 680. Buttons shrink to the 44 px minimum, so "Fullscreen" runs past its button into the level-meter canvas (895-965, past the transport edge at 960), and "frame" wraps. Seen in transport-1280x800.png, Q3/multi-select-1280.png and Q3/scene-labels-1280.png.
F4 [defect] Multi-select needs a keyboard modifier. sceneCardClick reads only shiftKey, ctrlKey and metaKey. Touch users cannot reach the "N selected" bar; Q3/multi-select.json is desktop only.

F5 [defect] Captions are cut silently. wrapCaptionLines ends with lines.slice(0, 3) (:1893-1902). probe-caption-wrap.js, 110-character caption, drawSceneCaption's font and box rules: 16:9 and 4:3 draw 110 of 110 characters; 1:1 draws 72 (5 lines needed); 9:16 draws 28 (10 lines needed). The font scales with height and the wrap width with width, so the loss depends only on the ratio. Neither the field nor the status warns, and AGENTS.md:107 does not record the cut.

F6 [defect] Fades can overlap. setSceneAudio clamps fadeIn and fadeOut to 0-3 s each, not to their sum. With 3 s in and 3 s out on a 4 s scene, scheduleSceneGain's fade-out setValueAtTime lands inside the fade-in ramp (:1302-1316). By reading only; not run.

F7 [defect] A blank trim waveform says nothing. drawTrimWaveform returns silently with no peaks (:1584-1590), and failed or silent sources reach that state with no UI mark (:1546-1548). Q3/scene-labels-1280.png and caption-trim-panel.png show an empty "Audio waveform" box.

F8 [defect] Record gap. DESIGN-LOG headers run M69, M70, M75-M79 (:2319, :2335, :2354-2412). M71-M74 have no entry, though M71 is cited as a phone run at :2120-2136.

F9 [claim] Still open, not closed by M79: the preview meter reads zero at about 0.9-2.0 s (Q3/scene-gain.json, open_observation); the phone export at -0.077 s (:2120, :2171); the 0.13 s loaded cut (:2239). Q3/verification-passes.json lists groups and PASS without numbers, re-measures none of these, and its floor does not test occlusion, which is how F1 passed.

F10 [praise] The new features hold where measured: multi-select.json (Ctrl and Shift selection; Leave out and Remove each one undo step); scene-labels.json (undo, redo, filter, save); captions.json (preview alpha 158 inside the box, 0 outside; export 7.94 s); timeline-and-draft.json (waveform on both segments; draft restore and discard); verification-passes.json pass2 (cross-origin export errors and re-enables Download). No comment lines in site/index.html.

F11 [claim] Detection constants stay, with the reason recorded (DESIGN-LOG.md M79). detection-fixtures.json: cuts.webm gives 3, 6, 9, 12 and 15 s on the seek path; pan.webm gives one false cut at 3.5 s. Accepted as recorded.

Verdict: OBJECT. F1 is blocking: R32 F1 (640 px) is not closed at HEAD 6415dbf. F3 to F8 are non-blocking.
