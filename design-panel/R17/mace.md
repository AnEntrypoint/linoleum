# Critic: Mace (anchor), round R17

Observed:
- Fresh renders (m40 phone and desktop runs, stamp 20261211135958): phone-03, phone-05, phone-08, phone-12 (390 x 844); desktop-08, desktop-12 (1280 x 800); phone-results.json and desktop-results.json, step 12; pageErrors empty in both.
- Export files probed with ffprobe: m40-phone .../linear-edit.webm format duration 33.562585 s; m40-desktop .../linear-edit.webm 33.386714 s. The status text in each run matches ffprobe.
- M38 captures: evidence/M38/lanes-duplicate-390.png, evidence/M38/status-speech-360.png.
- site/index.html:99 (silence note, solid --panel2), :1854 (visible "No speech detected here"), :1963 ("N not played"), :1592 and :1608 (scene deadline timer), :1662 (status with both lengths).
- AGENTS.md:97 ("Regression runs land at +0.01 to +0.10 s").

Findings:
F1 [praise] R16 F1 holds. phone-05 shows "No speech detected here" as visible text on the Scene 7 silence card, on a solid background.
F2 [praise] R16 F2 holds. phone-08 and lanes-duplicate-390 show the Overlay 1 bar with its chip row inside its row. The Overlay 2 chip row is still cut at the pane foot (deferred, the pane scrolls).
F3 [praise] R16 F3 holds. phone-03 shows card 1's full action row and "Scenes 4 / 1 waiting".
F4 [defect, blocking] The export residual breaks the 0.1 s criterion in the fresh run. Phone: file 33.563 s against edit 0:33.35, +0.21 s (phone-12). Desktop: file 33.387 s against edit 0:33.19, +0.20 s (desktop-12). R16 was +0.02 and +0.10. Not reopening the tolerance; this is a measured break of it.
F5 [defect] AGENTS.md:97 range (+0.01 to +0.10 s) and the closed F56 row in DESIGN-LOG are now false for this build. Must change with F4.
F6 [claim] R16 F6 still open: "1 not played" at site/index.html:1963, visible in lanes-duplicate-390. Owner decision, not blocking.

Verdict: OBJECT. Blocking: F4 (export residual +0.20 to +0.21 s against the 0.1 s criterion, both viewports).

Requested change:
- Record the m40 runs (phone +0.21, desktop +0.20, ffprobe-verified) in the F56 row and reopen F56 as not met against 0.1 s.
- Correct AGENTS.md:97 to the measured range.
- Diagnose the per-scene residual at site/index.html:1583 to 1608 (recorder start and the wall-clock deadline) with an instrumented run. Do not tune an offset.
- Owner: decide the cross-source placement model (F6).
