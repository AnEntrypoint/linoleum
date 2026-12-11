# Critic: Aristotle (anchor), round R19

Observed:
- phone-05-stack-two-sources-speech.png and desktop-05-stack-two-sources-speech.png (m48 renders): active "Scene 7 · street.webm · silence", note "No speech detected here" visible; desktop header "TRIM · SCENE 7 OF 9".
- phone-08-overlay-tracks-b-c.png: fade over the Overlay 2 row; "Overlay 2" label dimmed.
- phone-results.json and desktop-results.json: ffprobe 33.298 s against edit 0:33.35 (-0.052 s); 33.136 s against 0:33.19 (-0.054 s); pageErrors empty.
- site/index.html line 2286 (scene-pane note), 1889 (silence note), 2019 (not played chip); CSS lines 70 to 72 (.bc-clips wraps clips, .bc-clip does not wrap its buttons).
- AGENTS.md line 96: "-0.061 and -0.022 s", matches M46.
- design-panel/evidence/M45/lanes-overlay-390.png: "Rem" cut at the right edge; statusbar-waiting-360.png: two lines, fits.
- Chip probe (scratchpad aristotle-r19/chip-probe.js, out/lanes-phone-390.png, out/lanes-phone360-360.png): unplaced chip, Remove right edge at 405 px in a 390 px pane (405 px in a 360 px pane); pane scrollWidth 406, overflow-x hidden. At 1280 the right edge is 708 of 960.

Findings:
F1 [praise] R18 F1 and F2 hold. Fresh renders land inside 0.1 s (-0.052 and -0.054 s) and AGENTS carries the M46 range. All twenty M46 runs are negative, so the error is one-signed; the "within 0.1 s" status does not show that. The criterion is not reopened.
F2 [praise] R18 F4 resolved: line 2286 and phone-05 read "Overlay clips play over Main scenes of their own source."
F3 [praise] R18 F6 resolved: the silence note is visible in phone-05 and desktop-05.
F4 [claim] R18 F3 partly resolved. The unplaced chip and the 360 px waiting line are captured in M45; no scrolled lane is.
F5 [defect] M45's "not played" label pushes Remove off the phone pane: its right edge is 405 px at 390 and at 360, with overflow-x hidden, so it cannot be scrolled to. At 360 only a 15 px sliver shows. M45 measured the label at 390 and 1280, not the row width. Keyboard focus still scrolls the button into view.
F6 [claim] R18 F5 still open, non-blocking: the fade is the only cue, and it dims the Overlay 2 label.

Verdict: OBJECT. Blocking: F5 (an overlay clip's Remove is clipped at phone widths in the state this round introduced).

Requested change:
- Let each overlay chip wrap its controls (flex-wrap on .bc-clip), or give .pane-lanes a horizontal scroll with a cue.
- Re-measure the unplaced chip at 390 and 360: Remove's right edge must be inside the pane.
- Capture a scrolled lane into design-panel/evidence.
