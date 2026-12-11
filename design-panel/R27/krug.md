# Critic: Krug (anchor), round R27

Observed:
- site/index.html 1669 (overlay export gain 0), 2964-2965 (B and C muted), 1891 ("tie: scene N"), 1807 (one-frame floor). No "More above" string in the file.
- m65-phone/phone-02b-queue-scrolled.png and m65-phone360/phone-02b-queue-scrolled.png: scrolled queue box shows only the mode legend.
- evidence/M57/lanes-390-not-played.png, m65-probe/statusbar-360-41char.png, results JSON for m65-desktop, m65-phone, m65-phone360 (02x, 02y, 12c step).

Findings:
F1 [praise] R25 F2 and R26 F1 hold: B and C are muted (02y true; index.html 2964-2965) and export gain is 0 (line 1669). No export shows a 3 dB rise in any 4 s window.
F2 [praise] R26 F6 chip is rendered at 390 (evidence/M57/lanes-390-not-played.png). The 41-character line is rendered at 360 with both lines complete. Status fits at 390, 360 and 1280.
F3 [defect] R26 F7 is unresolved: no "More above" cue or fade exists. At scroll end (m65 phone-02b, 390 and 360) the queue box shows only the legend, with no rows or buttons. Non-blocking: the status line names both files.
F4 [claim] Tags, cards and tie are unverified this round: all three exports reported zero shortened scenes, and step 12c stopped at .cut-note. The tie phrase is still unrendered.
F5 [claim] Phone 390 export is -0.08 s against the 33.75 s edit, outside M57's band, which covers a 33.35 s edit. Within 0.1 s.
F6 [claim] M57 dispositions: the overlay silent default, AGENTS figures, legend revert and band exclusion hold. The tie phrase is accepted as width arithmetic only. The scrolled-queue deferral is an owner call, but its "buttons show" premise is false here.

Verdict: ACCEPT. No blocking item. Krug's seat is quiet for R27.

Requested change:
1. Add a "More above" cue or top fade to .queue-scroll, and correct M57's scroll-end claim.
2. Render a run that shortens a scene, so the tag, card and tie steps execute.
3. Give the 390 export's -0.08 s its own band entry.
4. Replace m65-probe/lanes-390-not-played.png, which shows an empty lane and no chip, with the M57 capture.
