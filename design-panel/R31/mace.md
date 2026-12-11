# Critic: Mace, round R31

Observed:
- HEAD 5c75f41, tree clean apart from design-panel/R31/. Code: site/index.html:54 (monitor 32vh), :193 (Scenes tab monitor 18vh), :195 (tab bar 56 px), :223 (under 760 px tall: body scrolls, panes 300 and 260 px), :1893-1895 (tie text), :1898 (block "start"), :2985 (meter). AGENTS.md:95, :110.
- Renders: design-panel/evidence/M61/w390x640-stack-with-waiting-fixed.png (same as scratchpad m83-640/stack), m84-844/rest/w390-tracks-lanes.png, m80-phone-load-final/phone-12h-tagged-card.png, phone-12-export-done.png, m81-short/stack/w390-stack-with-waiting.png, evidence/M61/w390-stack-with-waiting-before.png.
- Data: evidence/M61/probe-results.json keys short640.stackFixed, restFixed, tieProbe360_390; m80 phone-results.json steps 12h and 12-export-done.

Findings:
F1 [praise] R30 F1, F3 and F10 hold. "Overlay 1 silent" renders whole at 390 px (m84 rest/w390-tracks-lanes.png; restFixed label rects 594-628). The export status fits two lines (m80 phone-12-export-done.png). The tagged card shows its header, time and "Planned cut 0.13 s" (m80 phone-12h-tagged-card.png; index.html:1898). Tie text is capped at two names, with a count beyond (index.html:1894; tieProbe360_390: three names take three lines at 360 px).

F2 [praise] R30 F11, for the scenes and lanes panes: at 640 px the scene list is 160 px (short640.stackFixed, paneScenes [313,613]) and both overlay labels sit inside the lanes window (m83-640/rest/w390-tracks-lanes.png). Before the rule the list was 16 px (m81-short/stack).

F3 [defect] Blocking. At 390 x 640 the preview is gone. The Scenes-tab monitor is 18vh (index.html:193), about 115 px, and the 117 px transport fills it, so the video stage gets 0 px (m83-640/stack shows no video; m81-short shows the same). The transport starts at 613 px, its Play button is cut at the fold, and the status line and tab bar sit below it. Stacked chrome is about 313 + 300 + 115 + 70 (AGENTS.md:110) + 56 = 854 px in a 640 px viewport. M61's "Floor PASS" covers the list and lanes only; the preview was not measured.

F4 [defect] Non-blocking. At 390 x 844 the video stage is about 35 px (m80 phone-results step 12h: preview h 152, transport h 117). The same strip appears in m79 phone-03-stack-after-split.png, evidence/M61/w390-stack-with-waiting-before.png and m80 phone-12h. It is pre-existing and was not flagged in R30. Same cause as F3. Owner decision on the phone preview size.

F5 [defect] Non-blocking. AGENTS.md:95 says the largest cut was "0.03 to 0.08 s (M50 to M61)". The loaded m80 run gave 0.13 s on scene 4 (m80 phone-results step 12-export-done; phone-12h card), and DESIGN-LOG M61 records that as OPEN. The AGENTS note is false as written. The -0.077 s band outlier (R30 F7) is still not restated.

F6 [defect] Non-blocking, carried from R30 F6, F8, F9 and deferred by the owner. At 844 the Overlay 1 bar still runs under the lanes window edge (m84 rest/w390-tracks-lanes.png; window 584-693, label 659-693). The idle level meter is an empty box beside Fullscreen (m84 stack render; index.html:63, :2985). Overlay 2 is not visible at rest at 844.

F7 [claim] Non-blocking. The short-height floor was measured only at 640 and 844. Heights 641-759 and 761-843 are not on disk, and above 760 px the 18vh monitor rule of F3 still applies. Measure 700 and 800 before calling the floor proven.

F8 [claim] Non-blocking. The 0.13 s loaded cut is one run. Rerun the loaded export before the stop test, and record it in AGENTS.md:95.

Verdict: OBJECT. Blocking: F3. Non-blocking: F4, F5, F6, F7, F8.
