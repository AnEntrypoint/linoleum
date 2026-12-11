# Critic: Cairo (anchor), round R26

Observed:
- site/index.html:270 and :292 (tags cleared on Main change only), :1543 (B and C export gain 0), :1681 (1/30 s floor), :2377-2378 (trackVideoB and trackVideoC muted={true}).
- m61-phone-33, m61-phone360-33 and m61-desktop-33 phone-results.json and desktop-results.json (steps 02x, 02y, 12c to 13x; the n field is the .cut-note count).
- Screenshots phone-02 (queue, two files) and phone-02b, phone-12h and phone-13b (tag survives removal).
- m62-desktop-1 to 10 and m62-phone-1 to 10 results and logs.
- AGENTS.md:95; m60-desktop-30, m60-phone-30 and m60-phone360-30 results.
- ffmpeg volumedetect on the m61 linear-edit.webm files: mean -15.6 dB, peak 0.0 dB.

Findings:
F1 [praise] R25 F2 resolved and measured. The .cut-note count stays 2 at 390 and 360, and 5 at 1280, after the overlay Remove, card click, undo and redo (steps 12y to 13x). The JSON "status" field counts "N shortened" in the status text, so its 0s are not lost tags; the name should say so.
F2 [praise] R25 F5 resolved. B and C are muted in preview (step 02y: muted true at all three widths) and at gain 0 in export.
F3 [praise] R25 F1 and F3 hold: the queue cue sits at y 388 to 412, outside the scroller, and the floor is 1/30 s.
F4 [defect] AGENTS.md:95 cites the largest cut as "0.05 to 0.11 s (M60)". The M60 results show 0.04, 0.05 and 0.05 s. The 0.11 is the M54 figure that M55 retracted.
F5 [claim] R25 F7 is only half answered. I recomputed the twenty deviations from the logs and results: -0.074 to -0.020 s, as M55 says. But none of the twenty runs reports a planned cut, while the m61 renders of this commit report 2 to 5. "Shortens 1 to 8 scenes per run" (AGENTS.md:95) is therefore not measured on this build.
F6 [claim] The not-played capture is deferred for "not in this round's renders". That is a missing probe, not a measured reason.

Verdict: ACCEPT. No blocking item. R25's blocking F5 (overlay-copy sound) is resolved and measured.

Requested change:
1. Correct AGENTS.md:95 to the M60 figures (0.04 to 0.05 s), and re-measure or drop "1 to 8 scenes per run".
2. Record the .cut-note count in the twenty-run JSON, or explain why no run reports a cut; rename the status field.
3. Run the not-played probe, or record it as deferred with the real reason (it needs a clip with no same-source Main).
4. Correct DESIGN-LOG M55: preview has its own switch (the muted attribute), not only the export gain.
