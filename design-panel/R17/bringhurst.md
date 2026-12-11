# Critic: Bringhurst (anchor), round R17

Observed:
- Fresh renders: m40-phone phone-02, phone-05, phone-08, phone-12; m40-desktop desktop-05, desktop-08; both results files show zero overflow, zero under-44, zero tiny text and no page errors at every step. Export status read from step 12 of each results file.
- M38 captures: evidence/M38/lanes-duplicate-390.png, status-speech-390.png.
- Code, site/index.html: 62 (lanes pane scrolls, no cue), 99 (silence note on solid --panel2), 140 (status-waiting nowrap, ellipsis), 147 (queue list 30vh mask), 1854 (silence note), 2276 (status bar, title holds all names).
- Headless Chromium on the current CSS, status text set to 2 to 4 names: at 390 px, 3 names scrollWidth 366 / clientWidth 366 (fits), 4 names 433 / 366; at 360 px, 3 names 358 / 336, 4 names 433 / 336.
- DESIGN-LOG runs through M40; the brief names M38.

Findings:
F1 [praise] R16 F1 and F4 hold: the queue folds once scenes exist (phone-05), and every silence card shows "No speech detected here" as visible text (phone-05 Scene 7, desktop-05).
F2 [defect] R16 F5, blocking: the export breaks the 0.1 s criterion on both fresh runs. Phone "File is 0:33.56 long; the edit is 0:33.35" (+0.21 s, phone-12). Desktop "0:33.39 ... 0:33.19" (+0.20 s, step 12). I do not reopen the tolerance; this is a measured breach. M40 logged a 0.088 s spread with the cause unmeasured, and these runs widen it.
F3 [defect] R16 F2 open: phone-02 cuts the nature.webm row at the monitor top (y 573), and the 20 px fade at line 147 sits under the monitor.
F4 [defect] R16 F3 open: phone-05 and status-speech-390 leave "sections." alone on line 2.
F5 [defect] R16 F6 open: phone-08 cuts Overlay 2's chip row at the lanes foot with no scroll cue; the M38 capture still cuts Overlay 1's third chip row.
F6 [defect] R16 F7 measured: at 390, four waiting names are cut (433 of 366); at 360, three are cut (358 of 336). The full list is on hover only (line 2276), which touch cannot reach.

Verdict: OBJECT. Blocking: F2 (export length outside the stated 0.1 s criterion on both viewports). F3 to F6 are non-blocking.

Requested change:
- Find the cause of the 0.2 s overrun (recorder start or the per-scene hold in exportVideo), re-measure both viewports to 0.1 s, and record the cause.
- Reword the 390 Find speech status so no word stands alone on line 2.
- Let the waiting line wrap, or show a count with names in the queue row, so three or more names are readable at 360.
- Keep the queue list above the monitor at 390, and give the lanes pane a scroll cue.
