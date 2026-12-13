# Critic: Debord, round R36

Observed:
- HEAD 1862dc3, clean tree; the 8767 server serves it. Read-only probes, output in /config/tmp/claude-1000/s/584290413727/scratchpad/r36/debord/: probe-r36-reach.js (reach-desk.json, reach-phone.json: two scenes selected by mouse taps, elementFromPoint at each button centre, pane containment, Enter toggle at 1280 by 800); probe-r36-desk2.js (reach-desk2.json: child heights of .pane-scenes at 1024 by 768 and 1099 by 800, 3 s settle); shot-r36b.js (two-selected-390x640-b.png, two-selected-1024x768-b.png, MEAS lines); probe-r35-fix.js (fix-rerun.json, reproduces R35 fix-behaviour.json exactly); probe-r34-select.js (select-1280x800.json, select-390x640.json).
- Code: site/index.html:117 (.bulk-selected wraps), 237 (selected group flex 0 1 100%), 257 (phone .pane-scenes min-height 320), 2974 (Enter toggles in Select mode), 4103-4111 (selected group markup).
- One early desktop run read a 16 px list at 1024 by 768 (pane 484 px). The settled run read 101 px (pane 571). Only settled figures are reported here.

Findings:
F1 [praise] R35 F5 holds. reach-desk.json "desk 1280x800".two.buttons: Enable selected, Leave selected out, Remove selected and Clear selection are hit at their centres and inside .pane-scenes. The same four pass at 1280x720, 1099x800, 1024x768 and 720x800 in the same file.

F2 [praise] R35 F3 and F4 hold. reach-phone.json two.buttons hit at 390x640, 390x701, 390x844 and 360x800. select-390x640.json and select-1280x800.json: 4 cards before, 2 after Delete. reach-desk.json kbEnterOnSelected0: Enter on a selected card in Select mode gives "1 scene selected" (toggled off). fix-rerun.json keyboard: selectedCount 2 (Enter toggles on).

F3 [defect] Blocking. The phone fix covers only the rest state: reach-phone.json "phone 390x640".rest.list 190, bulk 61 (also fix-rerun.json phone640). With two selected the list is 90 px at 390x640, 390x701, 390x844 and 360x800 (reach-phone.json two.list, bulk 161). two-selected-390x640-b.png shows a single card's top sliver above "More below". R35 F2 blocked at 90 px, and the selected state is that same height. M83 measured only the rest state.

F4 [defect] Blocking. Desktop with two selected: the list is 20 px at 1099 by 800 (reach-desk2.json "1099x800".kidsTwo stack-list; rest 120) and 101 px at 1024 by 768 (rest 201). The bar is 261 px at both widths. M83 records the bar height "for the next round" with no DEFERRED reason for the list loss, and R35 F2 judged the same list-height measure blocking.

F5 [claim] M83's restore-and-reload result reproduces: fix-rerun.json restoreThenReload has cardsAfterRestore 2, cardsAfterReload 0, bannerAfterReload true, savedKey 2. The DEFERRED and DECLINED items (R35 F6, F7, F9; M82 hit claims) are not re-argued or re-run. R35 F1 and F8 are not re-run.

Stop test at 1862dc3: not met. F3 and F4 are blocking. R35 F5 and F4 are closed, and R35 F3 holds.
