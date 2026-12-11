# Critic: Bringhurst (anchor), round R18

Observed:
- Renders m46-phone phone-02, phone-05, phone-06, phone-08, phone-12 and m46-desktop desktop-05, desktop-08. Both results files: zero overflow, zero under-44 targets, zero tiny text, no page errors.
- Export, step 12: phone "File is 0:33.31 long; the edit is 0:33.35" (probed 33.310 s); desktop "0:33.14 ... 0:33.19" (probed 33.143 s).
- Code, site/index.html: 65 (lanes fade, data-more), 111 (trim panel scrolls), 144 (waiting line, two-line clamp), 151 (queue list, 30vh, 20 px mask), 1889 (silence note), 2019 (not played chip), 2314 (status bar).
- Probe, scratchpad r18/probe-waiting.cjs (four queued files, headless Chromium): 360 px waiting line 336 of 336 px, 34 px tall; 390 px 366 of 366. At 390 the queue runs from y 411 to 664 under a monitor at y 565 (r18/waiting-390.png).

Findings:
F1 [praise] R17 F2, blocking, is resolved. Export is inside 0.1 s on both R18 renders (-0.04 s phone, -0.05 s desktop). Cause measured in M43 (main-thread draw load, 30 Hz gate); M44 absorbs late ends. One run per viewport here; the concurrent desktop plus phone condition of R17 is not in this set.
F2 [praise] R17 F6 is resolved: four names wrap to two lines at 360 and 390 (probe above). R17 F5 is resolved as a cue: the lanes fade shows over Overlay 2 (phone-08).
F3 [defect] R17 F3 is open, non-blocking. The queue runs under the monitor at 390: the nature.webm row is cut at y 565 (phone-02, waiting-390.png), its 20 px fade is hidden, and the street and long rows are reached only by scrolling the list.
F4 [defect] R17 F4 is open, non-blocking. The Find speech status leaves "sections." alone on line 2 at 390 (phone-05).
F5 [defect] New, non-blocking. On Trim at 390 only the In row shows above the status line; Out, Reset trim and Preview clip sit below the fold in a scroll pane with no cue (phone-06, line 111).
F6 [praise] Find speech now brings the active Trim scene into view (desktop-05, phone-05). The silence card is no longer scrolled to, and the status gives the counts.
F7 [claim] The not played chip (line 2019, M45 measured) appears in no R18 render; the fixtures have no unplaced clip. Not seen by me.

Verdict: ACCEPT. No blocking defect. Open non-blocking: F3, F4, F5.

Requested change:
- Keep the queue above the monitor at 390: stop the stack pane at the monitor top, or give the queue its own scroll inside the pane (F3).
- Reword the Find speech status so "sections." does not stand alone on line 2 (F4).
- Give the Trim pane a scroll cue, or bring Out and Preview clip above the fold (F5).
- Capture the four-name and not played states in the next round so they have screenshots (F7).
