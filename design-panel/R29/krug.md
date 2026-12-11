# Critic: Krug, round R29

Observed:
- site/index.html:70 (.track-label), 156 and 223 (.import-queue cap; phone max(45%,186px)), 159 (More above), 1891-1895 (export status), 1898 (scrollIntoView), 2618 (silent note), 3019-3027 (syncScrollCues).
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m71-phone/phone-02-import-second-dropped-while-modal-open.png and m71-phone360 twin (rest queue); m71-phone/phone-02b-queue-scrolled.png; m71-probe/w360-queue-end.png; m71-phone/phone-08-overlay-tracks-b-c.png; m71-phone/phone-12b-export-scenes.png; m71-desktop/desktop-02-import-second-dropped-while-modal-open.png.
- Results JSON: m71-phone key 02x-queue-cue, 12-export-done, downloaded.
- /config/linoleum/design-panel/evidence/M59/w390-tracks-lanes-overlay1-silent.png (zoomed 4x).
- Load runs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m70-phone-load/phone-12h-tagged-card.png and phone-12-export-done.png; m70-phone360-load results.

Findings:
F1 [praise] R28 F3 holds at scroll end: "More above ↑" shows at 390 and 360 with the nature.webm row and its buttons whole (m71-phone/phone-02b-queue-scrolled.png; 02b moreAttr "1"; index.html:159).
F2 [praise] The phone filter placeholder reads "Filter scenes…" in full at 390 and 360 (phone-02 PNG; index.html:223). The two-line waiting status fits at 360 (m71-probe/w360-queue-end.png).
F3 [defect] Blocking. At rest the "More below ↓" cue covers the first row's buttons. 02x-queue-cue: cueTop 503, firstRowTop 432, rowsUnderCue 2, boxBottom 528; DESIGN-LOG M59 puts the buttons' bottom at 513, so about 10 px is hidden at both widths (phone-02 PNGs). The box is 171 px, under the 186 px phone cap, so the cap does not bind. AGENTS' import-queue bullet says the cap makes "a row and its buttons fit"; the render contradicts it. M59 defers this as a header question, but the claim it rests on is false.
F4 [defect] Blocking. The Overlay "silent" label is cut at 390. M59 places the Overlay 1 label at 659-701 px in a lanes window ending at 693 px. The zoomed capture (evidence/M59 w390-tracks-lanes-overlay1-silent.png) shows the word cut through at the window's bottom edge; the same cut is in m71-phone/phone-08-overlay-tracks-b-c.png, m70-phone-load/phone-12-export-done.png and the 360 probe (m71-probe/w360-tracks-lanes.png). index.html:70 and 2618. "Inside the first window" (M59) does not hold.
F5 [claim] Phone-360 cut tags remain unmeasured. m70-phone360-load and m71-phone360 both stop with ERROR at ".cut-note"; the 360 export shortened no scene, so no tag was checked. The 390 path is measured (m70-phone-load results, 12g cards "Planned cut 0.04 s" and "0.06 s"). Non-blocking; S1 stays unmet.
F6 [claim] m70-phone-load/phone-12h-tagged-card.png shows the queue's "Waiting files" line ghosted behind the card strip. It predates 0177315, and no current-build run has a tag (m71 12c n:0). Non-blocking.
F7 [defect] The phone export ended 0.08 s short with no scene shortened. m71-phone 12-export-done: "File is 0:33.67 long; the edit is 0:33.75, within 0.1 s"; downloaded duration 33.669480. That is -0.08 s, outside the -0.060 to -0.018 s band in M59 if the band is file minus edit (M59 does not define it). The status says "within" because index.html:1891 uses 0.1 s. The desktop run (m71-desktop, -0.03 s) is in band. Non-blocking; cause open.
F8 [defect] After export on phone, the Scenes tab shows only the lower edge of the active card: "To Overlay 1 / To Overlay 2" sits under the toolbar and the title is above the scroller (m71-phone/phone-12b-export-scenes.png). index.html:1898 (scrollIntoView, block nearest). The user cannot see which scene is active. Non-blocking.
F10 [claim] No 0177315 run renders the tie phrase, and the probe-tie28 output M59 cites is not in the evidence set. Non-blocking.

Verdict: OBJECT. Blocking: F3, F4.

Requested change:
1. Make the rest queue show whole buttons (let the cap bind, or give the scenes pane the height), and correct the AGENTS bullet until it does.
2. Bring the Overlay "silent" line inside the lanes window at 390 and 360, then re-capture.
3. Re-run the phone flow at 360 with a shortened scene (the m66 load method) so the cut-tag path is measured on 0177315.
