# Critic: Mace, round R42

Observed:
- HEAD 8872d13. No repository file edited. Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r42/mace/ (probe-a.js, probe-b.js, probe-c.js, probe-d.js; outputs probe-a.out, PROBEA/PROBEB/PROBEC/PROBED keys). Reach is scrollIntoView then elementFromPoint at the centre.
- PROBEA (probe-a.js): 720 to 1099 wide, 12 sizes from 540 to 923 tall. Keys: overflowPx, mask, reachStart, reachEnd, fadeAtEnd, labels, scrollerH, statusTop.
- PROBEB (probe-b.js): bar visFrac; tools-end-1099x700.png and lanes-720x560.png in the same folder.
- PROBEC (probe-c.js): device-file draft with caption import under the banner, 320x568 to 1280x800. Keys: barH, kids, reachOk.
- PROBED (probe-d.js): phone lanes with captions, 320x568 to 430x932; phone-lanes-320x568.png in the same folder.
- index.html:255 (phone lanes pane 260 px), :260 (band tools nowrap, overflow-x, mask at 720 to 1099 with no overflow test), :4169 to :4179 (tools markup), :4079 (note).

Findings:
F1 [praise] R41 F3 reach is fixed as M89 says. All five tools controls pass reach at scroll start and end at all 12 band sizes (PROBEA reachStart, reachEnd). The row overflows by 93 to 373 px at 720 to 1000 wide (overflowPx), so the sideways scroll is needed there.

F2 [praise] R41 F6 holds. At 320x568, 360x640, 390x844 and 430x932 the draft bar is 105 to 122 px, the note and warning are unclipped, and all 14 controls reach (PROBEC reachOk 14 of 14).

F3 [defect] Non-blocking. The fade is permanent. index.html:260 applies the tools mask at every 720 to 1099 width, with no overflow test. At 1099x700 nothing overflows (sw 579 = cw 579) but the mask is still on: the last button's right edge sits 18 px inside the row at alpha 0.63 (PROBEA fadeAtEnd). At 720x540, scrolled to its end, the same edge is at alpha 0.42, so the cue never clears. M89 says the fade is absent where the row fits; that was measured at 1280, outside the rule. Fix: apply the mask only while more content lies past the scroll position.

F4 [claim] Non-blocking. M89 says Overlay 2 and captions "sit in the window" at 720. Overlay 2 is fully visible (PROBEB 720x560, bar top 153, visFrac 1). The Captions bar starts at 206 and only 27% shows at 720x560 and 720x800 (PROBEB visFrac 0.27); at 1099x700 it is 100%.

F5 [defect] Non-blocking. On a 320-wide phone with captions imported, the tools row wraps to four rows: 157 px of the fixed 260 px pane (index.html:255). The lanes window is 78 px and shows only the Main lane (PROBED 320x568 toolsH 157, scrollH 78, mainBarVisFrac 1; phone-lanes-320x568.png). At 360 to 430 wide the row is 107 px and the window 128 px. Reach stays 5 of 5 at each size. Fix: let the phone lanes pane size to its content, or move the caption controls out of the timeline row on phones.

F6 [claim] The DEFERRED Discard-wrap entry also covers 1099x700 (bar 113 px, PROBEC). Cosmetic; no new defect.

F7 [claim] Stop test. Nothing here blocks it. R41 F1, F2 and F6 hold. R41 F3 is fixed by the cue, leaving F3 as a residual; R41 F4 is partly met (F4 above). R41 F5 is unchanged and DEFERRED: at 720x560 the lanes scroller starts at y 642, below the fold (PROBEB scrollerTop), and the status row is at 571 at 600 tall (PROBEA statusTop). If the owner accepts F3 to F5 as non-blocking, this round is quiet (1 of 2).
