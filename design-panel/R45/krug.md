# Critic: Krug, round R45

Observed:
- HEAD dcf32c8. Served app (127.0.0.1:8767) carries the start sort and right-only extension. Code: site/index.html:94 (.seg-bc::before right -22px), :3735 (overlay spans sorted by start), :119 (bulk-selected buttons 12px).
- Seam, probe-krug-r45-seam.js, seam-HEAD.out.txt, 1280x800 and 720x540, variants rev, narrowFirst, wideFirst: centre, 5 px and 2 px points all hit the clip under the pointer. The 11 px (1280) and 2 px (720) first clip hits itself at its centre.
- Bulk buttons, probe-krug-r45-bulk.js, bulk-HEAD.out.txt, and bulk11-cmp.out.txt (same probe with 11 px injected): at 720x540, 720x600, 720x800, 800x600 and 1024x768 "Remove" is 48 px text in a 51 px button (overW true, textOverRight +2). At 11 px it is 44 px and fits. At 1280x800 the button is 61 px and fits. "Leave out" has textH 31 (two lines) against 17 for the other three at 720 to 1280. Screenshot: r45/krug/bulk-720x540.png.
- R44 evidence fit-and-verify.txt already lists fitOverflow ["Remove"] at 720x800, 800x600 and 1024x768. M93 reports reach only.
- Layout probes on HEAD: probe-krug-r44-draft.js (draft-HEAD.out.txt): empty stage 197 px at 720x540, phone stage 96, 180, 96; transport 7 of 7 at seven sizes. probe-krug-r44-phone-tracks.js (phone-tracks-HEAD.out.txt): 7 of 7. probe-r43-geo.js (geo-HEAD.out.txt): 720x540 lanesTop 642; 1280x800 lanes 278 px, reach 11 of 11 at desktop sizes; phone reach 7 of 11 with lanes on the Tracks tab. probe-krug-r44-overlap.js (overlap-HEAD.out.txt): 390x640 sticky tab bar overlaps 5 px of Select scenes, Enable all, Trim and Tracks; 1280x800 has 12 pairs with scroll-clipped cards. probe-r39-band.js (band-HEAD.out.txt), 720x540 to 720x700: lanes 300 px, statusbar below the fold, no new issue.
- Probe note: my scrollIntoView moved the overflow hidden overlay track by 22 px. No in-app scrollIntoView targets overlay segments (grep of index.html), so this is not a user path I can show.

Findings:
F1 [praise] R44 F3 and F4 are fixed. Spans sort by start (index.html:3735), so a seam goes to the later clip after a reorder (seam-HEAD.out.txt, 1280x800 and 720x540). Narrow first clips are hit at their centre. The M93 ADAPT matches the build.
F2 [praise] R44 F1 and F2 hold: empty stage with draft 197 px at 720x540; phone stage 96 to 180 px; transport reach 7 of 7 at seven sizes; phone Tracks reach 7 of 7.
F3 [defect] Non-blocking. The M93 bulk change from 11 px to 12 px (index.html:119) makes "Remove" overflow its button at 720 to 1024 px wide: 48 px text in a 51 px box, 2 px past the border (bulk-HEAD.out.txt; bulk-720x540.png). It fits at 11 px and at 1280 px. M93 says reach passes at every size and does not mention label fit, though fit-and-verify.txt lists the overflow. Fix: padding 0 2px for the 720 to 1099 band, or 11 px there. Record it in M93.
F4 [defect] Non-blocking. "Leave out" wraps to two lines from 720 to 1280 px while Enable, Remove and Clear stay on one line, so the four row buttons do not share a line (bulk-HEAD.out.txt, textH 31 against 17). A craft defect, not a reach defect.
F5 [claim] The copy status "a not-played chip marks it if it does not play" is circular. Say "check its chip for not played". Non-blocking.
F6 [claim] Phone 390x640 sticky tab bar covers 5 px of top controls (overlap-HEAD.out.txt). M93 DEFERRED correction 6 covers it. Not re-argued.
F7 [claim] Stop test: no blocking item in the R44 list or the build. R45 can count as quiet only after M93 records the "Remove" overflow as fixed or DEFERRED with a reason. Without that, the round is quiet on function, not on label fit.
