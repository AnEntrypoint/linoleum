# Critic: Mace, round R36

Observed:
- HEAD 1862dc3. The served app at http://127.0.0.1:8767/site/index.html answered 200. Fixture: harness/labels-project.json (two scenes).
- Harness probes reproduce the R35 record. probe-r35-fix.js gave /config/tmp/claude-1000/s/584290413727/scratchpad/r36/mace/fix.json (selectReach1280, selectReach1024, keyboardSelectMode, phoneList390x640/844, restoreThenReload). probe-r35-reach.js gave r36/mace/reach.json and probe-r35-bannerscenes.js gave r36/mace/bannerscenes.json. probe-r35-srt.js on site/index.html: eight of eight cases fitsFrame true, two lines each.
- In reach.json and bannerscenes.json a "covered" entry with by null means the element centre lies below the viewport (elementFromPoint returns null). Those are partly off-screen controls, not chrome.
- My read-only probe mace-probe.js (r36/mace/mace-probe.json) clicks by pointer and hit-tests the centre with elementFromPoint. mace-probe2.js (r36/mace/mace-probe2.json) repeats 390 by 844 and 390 by 720 after a 200 px scroll, with two scenes selected.
- Two scenes selected, mace-probe.json: 1280x800 bulkH 211, listH 200 (rest 250), group right 271 against pane right 280 (selectedBulk). 1024x768 bulkH 261, group 194 tall, listH 101 (rest 201). mace-probe2.json at 390 by 844 and 390 by 720: bulkH 161, listH 90 (rest 190, fix.json phoneList390x844).
- PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r36/mace/selected-1024x768.png (one card visible under a 194 px group), selected-1280x800.png (group clean, one card visible), banner-390x701.png (draft text ellipsised; Restore and Discard hit).

Findings:
F1 [praise] R35 F3 is fixed. The four selected actions hit-test ok by pointer click at 1280x800 and 1024x768 (mace-probe.json selectedReach; fix.json selectReach1280 and selectReach1024). index.html:237 (.bulk-bar>.bulk-selected flex 0 1 100%) bounds the group to the pane.
F2 [defect] Blocking. M83 measured the scene list only at rest. With a selection the bar grows and the list collapses: 90 px at 390 wide (bulkH 161) and 101 px at 1024x768 (bulkH 261). This is the R35 Debord F2 symptom (90 px list) returning in the state the M83 selection fix serves. The "list at least 320" and 190 px figures hold only at rest. Fix: bound the bar's height or move the selection actions out of the list column, then re-measure the list with two selected.
F3 [claim] Non-blocking. At 390 the draft bar's text span is ellipsised (mace-probe.json banner.spanTruncated true; index.html:257). The device-file skip note is appended after the date (index.html:4062), so the bar hides it on phones. The status line still reports it after restore (index.html:3096-3099). Not recorded in DESIGN-LOG.
F4 [claim] Non-blocking. At 390 by 844 after restore, at rest, Select scenes is covered by the sticky status (mace-probe.json 390x844.restoredRestReach; selectClick covered). The 200 px scroll makes it reachable (mace-probe2.json). This is the DECLINED item in M83; I do not re-argue it. The record should state the scroll condition and name 720 as well as 844.
F5 [claim] Non-blocking. Restore then reload: fix.json restoreThenReload has cardsAfterReload 0, bannerAfterReload true, savedKey 2. The scenes return on a second Restore click, not on reload. The M83 ADAPT accepts this; the record should say so.
F6 [praise] The SRT wrap holds: all eight probe-r35-srt.js cases fit the frame at both ratios.
F7 [praise] Enter in Select mode toggles: fix.json keyboardSelectMode selectedCount 2.

Verdict: F2 blocks the stop test, so S2 is not met on HEAD 1862dc3.
