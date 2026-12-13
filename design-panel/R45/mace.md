# Critic: Mace, round R45

Observed:
- HEAD dcf32c8. The R44 build change is site/index.html (10 lines) plus M93. All probes were read-only against http://127.0.0.1:8767/site/index.html; outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r45/mace/.
- Seam: probe-r45-seam.js and probe-r45-seam720.js (seam-1280.txt, seam-720.txt); probe-mace-r44-seam.js (seam-phone.txt, default order at 720x800, 1099x700, 390x844, 320x568).
- Banner: probe-r44.js (r44.txt): draft bar 89 px at 320x568, text 304 px, unclipped; 340x600 text 324 px; Restore and Discard reachable.
- Bulk reach and height: probe-r37-fit.js (fit.txt): reach 4 of 4 at eight sizes, bulk 134 px with two selected. probe-mace-r45-fit.js (fit-small.txt): 15 sizes from 320x568 to 1280x923, reach 4 of 4 at each.
- Label fit: probe-mace-r45-remove.js (remove.txt) and bulk-800x600-12.png.
- Rest reach: probe-mace-r44-rest.js (mace-r44-rest-plain.json, mace-r44-rest-draft.json); probe-r43-geo.js (geo.txt); probe-mace-r45-lanes.js (lanes.txt).
- Source: index.html:91 (timeline-bc overflow hidden), :119 (12 px bulk label), :1168 (copy status), :3735 (sorted spans), :3760 (not-played chip).

Findings:
F1 [praise] The R44 seam defect is fixed. Spans are sorted by start (index.html:3735). After Move overlay clip 2 up, a point 5 px inside clip 1's right edge hits clip 1 and 5 px inside clip 2's left edge hits clip 2, at 1280x800 and 720x540 (seam-1280.txt, seam-720.txt: hitRightEdgeOfFirst 0, hitLeftEdgeOfSecond 1, lanesOverflow 0). The default order also holds at 720x800, 1099x700, 390x844 and 320x568 (seam-phone.txt).

F2 [praise] The banner and reach hold. The draft bar is 89 px at 320x568 with unclipped text (r44.txt). Every bulk-selection button is reachable at all 15 sizes (fit-small.txt, reach true).

F3 [praise] R44 F7 is fixed. The copy status reads "a not-played chip marks it if it does not play" (index.html:1168), which matches a chip that names only unplayed clips (index.html:3760).

F4 [defect] Non-blocking. The M93 12 px bulk label (index.html:119) overflows "Remove" by 3 px of scroll width in its 51 px cell at 720x540, 720x600, 800x540, 800x600, 1024x768 and 1099x540 (fit-small.txt). At 800x600 the button spans 123 to 174 px and the text 128 to 175 px (remove.txt), so the word runs over the right border (bulk-800x600-12.png). An 11 px override gives 0 overflow (remove.txt). The R44 evidence already printed fitOverflow ["Remove"] at 720x800, 800x600 and 1024x768 (fit-and-verify.txt), but M93 reports only height and reach. Fix: 11 px in the 720 to 1099 band, or padding 0 2px, then measure overflow and record it.

F5 [claim] The recorded deferrals match the build and are not re-argued. Plain: 390x640 lanes tools under the Trim tab (y 611), 1280x820 to 1280x923 Out point handle under trim-track (y 665), 430x932 Move scene 1 down under Trim (y 883) (mace-r44-rest-plain.json). Draft: 390x640 Preview speed, Mute and Loop at y 613 (mace-r44-rest-draft.json). M93's DEFERRED list names these.

F6 [claim] Short heights: pane-lanes is 300 px or more at 720 to 1440 widths (the AGENTS.md floor). At 720x540, 720x600, 1099x540 and 1280x600 it starts at y 364 to 584, below the fold, so the lanes are reached by page scroll; the inner lane box is 218 px and scrolls (lanes.txt, geo.txt). M91 and M92 record this. No new defect.

F7 [claim] Stop test: no Blocking item. F4 is the only new defect: a 3 px label overflow in one width band. R45 can count as quiet (1 of 2) if the owner records F4 in the log or fixes it.
