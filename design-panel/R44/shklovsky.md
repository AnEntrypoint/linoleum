# Critic: Shklovsky, round R44

Observed:
- HEAD fbf355e. Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r44/shklovsky (probe-rev-hit.js, probe-rev-ui.js, rev-two.json); other results from the harness probes named per line.
- probe-r44.js (two-overlay): seam 663/663; inClip1NearSeam 0, inClip2NearSeam 1; banner 320x568 spanW 304, 340x600 spanW 324, unclipped, reach true.
- probe-rev-hit.js, forward list: label 1 hitRightMinus5 0, label 2 hitLeftPlus5 1. Reversed list [cB, cA]: label 1 (leftRel 285) hitLeftPlus5 = 1 (label 2), at 1280x800 and 1100x700.
- probe-rev-ui.js: one click on "Move overlay clip 2 up on Overlay 1" (index.html:3762) yields the reversed state; label 1 hitLeftPlus5 = 1.
- probe-r43-geo.js: reachOk 11/11 at 720x540 to 1600x900. Phone 7/11; the four misses are tools on the unselected Tracks tab. Captions 100% at 1280x800, 57% at 1280x850; lanesH 278, 218, 244, 276 at 1280x800, 850, 1000, 1600x900.
- probe-r44-cap.js: .cc-seg 12px, ellipsis; 1280x800 clientW 69 = scrollW 69; 720x540 clientW 9, scrollW 37.
- lbl.js at 720x560: labels rowW 90, scrollW 96; "0:08.0 total" wraps to two lines.
- phone-shot.js at 390x640: tab bar 583 to 640; lanes tools 583 to 663; Main top 673. Screenshot r44/shklovsky/phone-tracks-390x640.png shows preview and transport only.
- probe-r41-lanes.js: 4 of 4 lanes tools visible in the scroller at 720x560 to 1024x768.
- probe-r43-draft.js: overlay-only draft restores ("1 overlay clip restored"); phone banner 390x640 unclipped, reach true.

Findings:
F1 [praise] R43 F1, F2 and F8 hold: segments at 0 and 285 px; the draft and banner fixes; reach 11/11 at every desktop size and 4 of 4 lanes tools.
F2 [defect] Blocking. The R43 F3 seam fault returns once overlay list order differs from time order. In the reversed state the first 22 px of the right-hand clip go to its left neighbour, so a press, drag or drop there acts on the wrong clip (draggable at index.html:3738; drop handler at 3742 names the hit clip). Cause: .seg-bc::before extends right 22 px (index.html:94) and segments follow list order (index.html:3737), so the later sibling wins. The state is one button press away (index.html:3762). M92 says "a seam goes to the clip the pointer is over" and that a narrow clip loses 22 px; both are wrong, since the loss falls on whichever clip lies right of its list predecessor. AGENTS.md:80 ("a seam goes to the later clip") and DESIGN-LOG R4-14 (line 1046, assuming document order equals time order) record the same fault. Fix: resolve the clip by pointer x in the timeline's own handler, or remove the extension and meet the 44 px target another way (M21).
F3 [defect] Non-blocking. The label row overflows at 720x560 with two overlay clips (rowW 90, scrollW 96). Not recorded; it sits under the M91 lane-column DEFERRED entry.
F4 [defect] Non-blocking. Phone Tracks opens with no lane in view at 390x640: the tools row starts at the tab bar (583) and Main at 673. M92's DEFERRED sticky-bar entry names the draft case, not this no-draft opening. Reach passes after scrolling.
F5 [claim] The M92 correction (3) holds: 218 px is the floor (lanesH above).
F6 [praise] The caption-cue ADAPT holds at 1280x800; the 720x540 cue label is still absent, as the DEFERRED entry says.
F7 [claim] R43 F5 reproduces (preview 150 to 360 px at 800 to 850; Captions 100% to 57%). Recorded as DEFERRED in M92; not re-argued.

Stop test: F2 is Blocking. F3 and F4 are non-blocking. The round is not quiet.
