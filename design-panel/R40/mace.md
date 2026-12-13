# Critic: Mace, round R40

Observed:
- HEAD c76c721; site/ and AGENTS.md match HEAD (no repo file changed; git status shows only design-panel/R40). Server http://127.0.0.1:8767/site/index.html. Reach = scrollIntoView then elementFromPoint at centre.
- Harness probes at HEAD (outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/mace/): probe-r39-band.js (c76-band.txt), probe-r39-band-draft-scroll.js (c76-bandDraft.txt), probe-r39-banner.js (c76-banner.txt), boot-check.js (c76-boot.txt), dbg-s1.js (c76-dbg-s1.txt), dbg-s2.js (c76-dbg-s2.txt), probe-r38-restore.js (c76-restore.txt), probe-mace-r39-empty.js (empty-draft-720x560.png).
- New probes in the same folder: probe-reach-c76.js (reach-c76.json: 88 controls, 14 desktop sizes), probe-phone-c76.js (phone-c76.json: 3 tabs, 6 phone sizes), probe-layout-c76.js (layout-c76.json), probe-lanes-c76.js (lanes-c76.json, lanes-720x600.png), probe-trade2-c76.js (stdout only).
- Code: site/index.html:260 (band rule: 720-1099 px wide at any height, or under 700 px tall; contain:size on panes; lanes minmax(240px,1fr)), :261 (status static with draft bar at 760 px or less), :259 (96 px rule); AGENTS.md:116.

Findings:
F1 [praise] M87 fixes hold at HEAD. Reach 88/88 at all 14 desktop sizes (reach-c76.json); phone 66/42/31 controls reachable on each tab at six phone sizes (phone-c76.json). Transport 7/7 with a draft at 720x560 to 1280x800 (c76-bandDraft.txt). Banner Restore and Discard hit at six sizes (c76-banner.txt). Device-file-only draft: note shown in banner, no cards (c76-restore.txt). Autosave holds the 4 stored scenes after a device-file add (c76-dbg-s1.txt, storedAfterAdd 4). R39 F6 resolved: at 720x560 the hint starts at the bar edge (y 292) and Choose files (about 421 to 465) clears Play (about 498 to 540) (empty-draft-720x560.png).

F2 [defect] Blocking. Tracks are unusable at 720 to 780 px wide. The side panes leave the lanes column 200 px wide at 720 px (240 at 760, 280 at 800). The lanes toolbar (Zoom, CC, Captions) wraps to 180 px tall at 720 (130 px at 740 to 780). The visible Tracks area (.lanes-scroll) is 35 px at 720, 85 px at 740 to 780, 108 px at 800 to 840, 158 px at 1024 and up (lanes-c76.json; layout-c76.json at 720x540 and 720x600). lanes-720x600.png shows only a sliver of Main and no Overlay lanes. Reach passes only because scrollIntoView scrolls that 35 px box. The 240 px floor in M87 is met at the pane, but the lanes content it was meant to protect is not. Fix the toolbar wrap or give the lanes column width in the band.

F3 [defect] Non-blocking. The band rule applies at every height from 720 to 1099 px wide, so 701 to 923 px tall windows now scroll. At 760x800 the page is 924 px tall with the status at 854 to 924; at 800x800 the page is 868 px with status at 798 to 868 (c76-band.txt). Before M87 (index.html:257 at 5ad4dcd) the grid fitted the status in these windows. DEFERRED names only 600 px, so this extent is not recorded.

F4 [defect] Non-blocking. AGENTS.md:116 says the status line is static "at 700 px or less". index.html:261 also makes it static with a draft bar at 760 px or less. Add the clause.

F5 [claim] Non-blocking. The trade-off recorded in M87 has no signal. Under the banner, adding kitchen.webm puts 4 cards in the stack, while the stored draft still holds the 4 project scenes (c76-dbg-s1.txt). The status says only "4 scenes in the stack" (probe-trade2-c76.js). A reload loses the new cards without warning. Restore replaces them with "Draft restored: 4 scenes restored", and Undo brings them back. Suggest a status line saying autosave waits for Restore or Discard.

F6 [claim] Non-blocking. The banner at 720x560 wraps Discard draft onto its own row, making a 113 px bar (empty-draft-720x560.png). Cosmetic.

Stop test: not met. F2 is blocking; F3 to F5 are for the owner. DEFERRED items F4, F5 and F7 of R39 are unchanged and not re-argued.
