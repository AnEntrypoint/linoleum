# Critic: Shklovsky (anchor), round R28

Observed:
- site/index.html:342 (exportCuts cleared only when Main changes), 349 (cut-note), 1671 (overlay gain 0), 1893 (status with tie phrase), 2869-2876 (queue list, then closed mode-help), 2969-2970 (trackVideoB and trackVideoC muted).
- m68-phone/phone-02b-queue-scrolled.png and m68-phone360/phone-02b-queue-scrolled.png: last file row and its buttons visible at scroll end; cue hidden.
- m66-desktop-load/desktop-12-export-done.png: "4 shortened; largest planned cut 0.07 s on scene 5"; desktop-12h-tagged-card.png: "Planned cut 0.04 s"; steps 12y, 12d, 12e, 12f all show 4 tags.
- volumedetect on m68-desktop, m68-phone, m68-phone360 and m66-desktop-load exports: max 0.0 dB.
- m67 desktop-1 to 10 and phone-1 to 10, file minus edit from statusText: -0.060 to -0.018 s (n=20).

Findings:
F1 [praise] R27 F8 resolved. The legend is a closed details after the list (2871-2876); at 390 and 360 px the scrolled queue ends on its last row with buttons.
F2 [praise] R27 F2 holds. Tags survive overlay-only edits (12y, 12d, 12e, 12f all 4); line 342 clears them only on a Main change.
F3 [praise] R27 F1 holds at 1280: status and card agree (0.07 s, scene 5). No phone render shortens a scene, so the phone clause width is not re-measured; the no-cut phone status fits (statusScrollW equals clientW, 366 and 336).
F4 [claim] R27 F6 accepted: no export peak above 0.0 dB; the +1.18 dB figure is not reproduced.
F5 [claim] R27 F10 deferral does not hold. The phone edit is 33.7460 s in all ten m67 runs, so the 33.35 s (M57) to 33.75 s change is between builds, not run noise. Name the cause or log it as open.
F6 [claim] R27 F7: the step note now reads "queue emptied", but the PNG name and M58 are silent. Non-blocking.
F7 [claim] AGENTS.md:95 band matches the m67 data but cites M59, which is absent from DESIGN-LOG.md.
F8 [claim] Only desktop was cut-rendered (under load, 1280 px). The phone and no-load m68 runs end in ERROR at .cut-note, so no phone tag and no tie phrase were rendered.
F9 [defect] Minor: the 104 px filter box clips its placeholder to "Filter scer" at 390 px (phone-02b).

Verdict: ACCEPT. No blocking item. R27's blocking items (the legend, and the queue cap at rest) are fixed by render. This is quiet round 1 of 2.

Requested change:
1. M58: give F10 a cause (diff the detection path between 5e5e200 and be5f255), or log it as an owner item; "not established" is not a deferral reason.
2. AGENTS.md:95: cite a record that exists for the m67 band, or write M59.
3. Render one phone-width cut (390 and 360 px) with its clause; skip the .cut-note wait when no cut is present.
4. Filter input at phone width: shorten the placeholder or widen the box so it reads "Filter scene".
5. Record the desktop-05b relabel in the next record.
