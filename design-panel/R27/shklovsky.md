# Critic: Shklovsky (anchor), round R27

Observed:
- site/index.html:340 (tags cleared only on a Main change), 347 (Planned cut card), 852 (waiting status), 1669 and 2965 (overlay gain 0, muted), 1891 (largest-cut status), 2869-2871 (mode legend inside queue-scroll).
- AGENTS.md:95 (M60/M61 figures; no 0.11).
- m65-desktop, m65-phone, m65-phone360: results JSON steps 00-12, 02y, 12c; PNGs desktop-02, desktop-05b, desktop-12b, phone-02b, phone360-02b.
- m65-probe: statusbar-360-41char.png, lanes-390-not-played.png (empty timeline). design-panel/evidence/M57/lanes-390-not-played.png shows "1 not played".
- ffmpeg astats on each m65 linear-edit.webm.

Findings:
F1 [praise] R26 F1 holds: status (1891) and card (347) name the same figure; status fits at 1256, 366 and 336 px. The tie phrase is not re-rendered, since m65 recorded no cut (12c n:0 in all three).
F2 [praise] R26 F2 holds by code (340, Main-only clear); not re-rendered this round.
F3 [praise] R26 F3 resolved: AGENTS.md:95 carries the M60 and M61 figures.
F4 [praise] R26 F4 resolved: statusbar-360-41char shows the 41-character line complete.
F5 [praise] R26 F5 holds: B and C muted (02y, gain 0 at 1669).
F6 [claim] Export peaks are +1.18, +0.73 and +0.22 dBFS, above the source's 0.0 dB. The M57 "Main alone" attribution is unverified. Owner item, non-blocking.
F7 [defect] R26 F7 unfixed: desktop-05b is named "add-all-as" and shows the post-add stack.
F8 [defect] R26 F8 unfixed, and M57 misdescribes it. At scroll end (phone-02b, phone360-02b) only the mode legend shows, with no file row. The status line (852) still names the file.
F9 [claim] m65-probe lanes-390-not-played.png is empty. Cite evidence/M57 for the chip.
F10 [claim] The phone edit is 33.75 s here, against 33.35 s in M57; the record does not explain it. Exports are -0.05, -0.08 and -0.03 s, with zero page errors.

Verdict: ACCEPT. No blocking item. R26's blocking items F3 and F4 are resolved. This is one quiet round toward the two required.

Requested change:
1. Correct M57's F8 text to the m65 capture, or move the mode legend out of .queue-scroll so the last row stays visible.
2. Measure source and export peak in one run before the owner rules on F6.
3. Relabel desktop-05b; render one cut so the tag and tie paths are seen in R28.
4. Record why the phone edit length moved.
