# Critic: Shklovsky (anchor), round R26

Observed:
- site/index.html:270, 292 (tag clear rules), 1543 and 2377-2378 (overlay gain 0, muted), 1765 (status).
- AGENTS.md:95, 27.
- m61-phone-33, m61-phone360-33, m61-desktop-33: phone-02, 02b, 08, 12, 12h, 13, desktop-05b; results JSON steps 02x, 02y, 12c, 12e, 12y, 13x.
- m62-desktop-1 to 10 and m62-phone-1 to 10 results; ffmpeg astats on m60-phone-30 and m61-phone-33 linear-edit.webm.
- R25 mapping: R25 F1, F2, F5, F6 are F1 here; F3 is F2; F4 is F3 and F4; F7 is F5; F8 is F7.

Findings:
F1 [praise] R25 F1, F2, F5, F6 hold: status and card name the same scene; status fits (366, 336, 1256 px); an overlay-only undo keeps tags (12e, n=2 and 5).
F2 [praise] R25 F3 holds: overlay Remove keeps tags (12y, 13x).
F3 [defect] R25 F4 unmet: AGENTS.md:95 now says "0.05 to 0.11 s (M60)". The M60 runs show 0.04 to 0.05 s; 0.11 is M54's retracted figure.
F4 [claim] R25 F4 test not run: the 524 px and 672 px figures for the 41-character line have no render or log in m61 or m62.
F5 [praise] R25 F7 resolved by a measured mute: phone export mean -14.65 to -15.56 dB, peak +2.10 to +0.48 dBFS (m60 to m61).
F6 [claim] Main alone peaks above 0 dBFS (+0.48, +0.21 dB). An owner question, not in the record.
F7 [defect] R25 F8 declined, non-blocking: desktop-05b still reads "add-all-as" but shows the post-add stack.
F8 [defect] Non-blocking: phone-02b, scrolled to its last row, shows mode buttons without the file name.
F9 [praise] Twenty exports (m62): -0.074 to -0.020 s, zero page errors; matches M55.

Verdict: OBJECT. Blocking: F3 (unsupported 0.11 s range in AGENTS.md) and F4 (the 360 check is arithmetic, not a render).

Requested change:
1. AGENTS.md:95: replace "0.03 s (M50) and 0.05 to 0.11 s (M60)" with 0.04 to 0.05 s (m60) and 0.06 to 0.08 s (m61), naming the runs.
2. Render the 41-character waiting line at 360 and 390, file it under design-panel/evidence/M55 with status clientWidth and scrollWidth; or withdraw "fits in two lines".
3. Non-blocking: relabel desktop-05b as the after-add state; show the file name on a scrolled queue row; owner to decide headroom for Main-only peaks.
