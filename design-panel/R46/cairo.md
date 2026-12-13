# Critic: Cairo, round R46

Observed:
- HEAD 583310c. Served site/index.html matches HEAD (sha1 7f1476d7). Probes and outputs are under /config/tmp/claude-1000/s/584290413727/scratchpad/r46/cairo/ (*.txt results, *.png shots). No repository file changed.
- ovl-loaded-bulk.txt (ovl.js): 16 sizes, loaded and bulk states. No overlap, cover or document overflow at any desktop size from 720x540 to 1366x700, nor 1280x820 and 1280x821.
- reach-after-scroll.txt (reach.js): every control scrolled to centre, then elementFromPoint. Desktop 720x540, 800x600, 1099x540, 1280x923: 77 controls each. Phone 390x700, 390x844, 360x640, 320x568: 46 each. fails [] in all eight.
- r46c.txt (probe-r46c.js): selected bulk buttons, scrollWidth equals clientWidth at seven sizes, 720x540 to 1280x800.
- r37-fit.txt (probe-r37-fit.js): fitOverflow [] and reachOk 4 of 4 at eight sizes, 360x800 to 1280x800.
- r45-seam.txt (probe-r45-seam.js) at 1280x800 and seam720-scroll.txt (r45-seam720-scroll.js): after Move overlay clip 2 up, labels [2,1], right-edge hit on clip 1 and left-edge hit on clip 2 (0 and 1).
- r46.txt and r46b.txt: disabled arrow colour rgb(139, 147, 163); at 800x600 the Captions centre hits INPUT.trim-input; at 1024x768 Clear captions hits pane-trim.
- copy-status.txt (copy.js): status scrollHeight equals clientHeight at 360x640 (34), 390x844 (34), 720x540 (17), 1280x800 (17).
- focus.txt: focused Move-up arrow, solid 2px rgb(169, 196, 255) on focus-visible.
- Shots: full-720x540.png, full-800x600.png, full-923x700.png, full-1024x768.png, full-1099x540.png, full-1280x923.png, full-390x844.png, full-360x640.png, bulk-720x540.png, bulk-923x700.png.

Findings:
F1 [praise] R45 F4 holds. r46c.txt: Enable, Leave out, Remove and Clear each sw equal to cw at every size. r37-fit.txt fitOverflow is empty.
F2 [praise] R45 F1 seam holds after a reorder at 1280x800 and, scrolled, at 720x540 (r45-seam.txt, seam720-scroll.txt).
F3 [praise] Reach and overlap clear at desktop heights 540 to 600 and the 700 to 923 band, 1280x820 and 1280x821 included (ovl-loaded-bulk.txt; reach-after-scroll.txt). Phone reach passes after scroll at 390x700, 390x844, 360x640 and 320x568.
F4 [praise] R45 F6 holds: the copy status fits at all four sizes (copy-status.txt).
F5 [praise] The disabled arrows and the 2px accent focus ring compute as M94 says (r46.txt, focus.txt).
F6 [defect] Non-blocking. At 390x844 at rest the sticky status line (index.html:256, bottom 57px, 62px tall) covers the scenes header and the bulk row. ovl-loaded-bulk.txt key 390x844:loaded lists Select scenes, Enable all, Leave all out and Remove silence as covered by status-waiting, and full-390x844.png shows SCENES (2/2) cut under the line. Reach after scroll passes. M94's DEFERRED list names tab-bar covers only; DESIGN-LOG.md:2279-2284 measured the transport clear of the status, not the scenes header. Owner disposition needed.
F7 [claim] Deferred and unchanged: Captions and Clear captions sit past the tools row. r46b.txt: 800x600 Captions and Clear captions hit INPUT.trim-input; 1024x768 Clear captions hits pane-trim. full-1024x768.png and full-923x700.png show "Clear c" and "2 cues" cut at the trim edge. M91 and M94 DEFERRED; not re-argued.
F8 [claim] The idle level meter, a 70 by 14 px unlabelled canvas (index.html:65, index.html:4190), reads as an empty control beside Fullscreen (full-1280x923.png, full-390x844.png). Owner item (DESIGN-LOG.md:2162, 2203). Not re-argued.
F9 [claim] Phone covers under the sticky tab bar at 390x700, 360x640 and the 320x568 transport (ovl-loaded-bulk.txt). The M93 and M94 DEFERRED entries. Not re-argued.
F10 [claim] Bulk "Leave out" wraps to two lines at 720x540 and 923x700 (bulk-720x540.png, bulk-923x700.png). The text is whole (r46c.txt). M94 DEFERRED.
F11 [claim] R45 F5 (the 22 px hit extension) stays DECLINED in M94. Not re-measured.

Stop test: no Blocking defect at HEAD 583310c. F6 is a non-blocking owner question. Quiet status on R46 depends on the owner's F6 disposition.
