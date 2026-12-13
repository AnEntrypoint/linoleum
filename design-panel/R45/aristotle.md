# Critic: Aristotle, round R45

Observed:
- HEAD dcf32c8, http://127.0.0.1:8767/site/index.html. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r45/aristotle/. No repository file changed.
- probe-r45-seam.js (harness): 1280x800 before and after "Move overlay clip 2 up": 5 px inside the earlier clip's right edge hits clip 1 (0); 5 px inside the later clip's left edge hits clip 2 (1). At 720x540 both read null: below the fold, not a cover.
- probe-r45-seam-scroll.js (seam-scroll-r45.txt): track scrolled into view first. After the move, the earlier clip's right edge and the later clip's left edge hit their own clips at 720x540, 720x600 and 1280x540.
- probe-audit2.js (audit2-r45.txt): overflowN 0 at all nine sizes. beyondLastSegRight10 is lanes-inner at 1280x540, 1099x700 and 1280x923 (R44 read seg).
- probe-audit.js and probe-r45-audit-cap.js with the SRT captions imported (audit-cap-r45.txt): reach 76/76 and 77/77 at 540 to 923 px and 1024x768; 46/46 at phone sizes; coverN 0, offscreenN 0.
- probe-copy.js (copy-r45.txt): status "Copied to Overlay 1 as clip 3 (Main scene 1); a not-played chip marks it if it does not play"; chip "3not played"; label "1 not played".
- probe-r44-cap.js: cue 12 px, ellipsis; clientWidth 9 at 720x540, 69 at 1280x800.
- probe-r45-labels.js (labels-r45.txt): status two lines at 360 and 390 px (scrollHeight 34 = clientHeight); track labels and bc-note do not overflow. Selected bulk "Remove" scrollWidth 52 over clientWidth 49 at 720x540, 720x600 and 800x600.
- probe-r45-focus.js (focus-r45.txt): 1280x800, Enter on "Move overlay clip 2 up": focus stays on the button in row 2, whose label now names the other clip; row 1 reads "clip 1 up (disabled)"; status "Overlay 1 clip 1 — moved up in the overlay order".

Findings:
F1 [praise] R44 F2 holds. index.html:3735 sorts spans by start; index.html:94 extends the hit area right only.
F2 [praise] R44 F3 fixed. index.html:91 sets overflow hidden on .timeline-bc; a point 10 px past the last clip no longer returns .seg-bc.
F3 [praise] R44 F4 fixed. AGENTS.md:109 names the fully covered case; index.html:1168 says the chip marks a clip that does not play; chips and label match.
F4 [praise] Reach and overflow hold with captions: 77/77 desktop, 46/46 phone.
F5 [claim] R44 F6 verified only in part. The 12 px ellipsis is present, but the 9 px cue at 720x540 still shows no label (M92 DEFERRED). Not re-argued.
F6 [defect] Non-blocking, keyboard only. The .bc-row list at index.html:3753 has no key, so the row slot is reused. After Enter on the up arrow, focus stays on row 2's up arrow, which now moves the other clip; a second Enter reverses the user's move. Fix: key rows by clip id, or refocus the moved clip's arrow.
F7 [defect] Non-blocking, cosmetic. Selected bulk "Remove" text runs 1 px past its button at 720 and 800 px wide (probe-r45-bulk.js).
F8 [defect] Non-blocking, known class. With a draft at 390x844 the sticky tab bar covers the bottom 14 px of "Enable all" and "Leave all out" (audit-cap-r45.txt); at 390x640 it covers 5 px; at 320x568 the transport row is under it. Reach passes after scroll. M93 correction 6 names 390x844 only for "Move scene 1 down"; the owner should add these rows to DEFERRED.
F9 [claim] probe-audit.js overlap pairs are measured at different scroll states. The 720x540 pair "Remove scene 1" and "Zoom timeline out" is disjoint in x (124 to 222 and 298 to 342, probe-overlap-720.js). Treat the overlap count as unreliable until pairs are measured together.

Stop test: no item is Blocking. R45 is quiet by this lens if the owner accepts F6 and F7 as non-blocking. R46 must also be quiet.
