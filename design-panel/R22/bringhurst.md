# Critic: Bringhurst (anchor), round R22

Observed:
- Phone renders /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m52-phone-20261211172017/ (phone-02, 06, 08, 09, 10, 12) and desktop renders /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m52-desktop-20261211172017/ (desktop-08, 09, 12); both results JSON show zero overflow and zero under-44 targets.
- /config/linoleum/design-panel/evidence/M50/1280-partial-0s-lanes.png, 1280-partial-2s-lanes.png, 1280-partial-0s-monitor.png, 1280-partial-2s-monitor.png, 390-partial-0s-lanes.png.
- /config/linoleum/site/index.html:65 (no lanes mask), :148 (.status clamped to two lines), :156 (queue mask), :324 and :332 (undo, redo status), :880 and :920 (removal status, code only), :1750 (shortened-scene status), :2075 (bc-ticks), :2376 and :2379 (More below).

Findings:
F1 [praise] Item 1 holds: no lanes mask; phone-08 labels and chips at full strength. R21 F7 resolved.
F2 [praise] Item 2 holds: phone-02 queue ends at y 413, above the monitor at 565. R21 F5 resolved.
F3 [praise] Items 3 and 4 hold: "More below" on phone-06; each clip's tick matches its bar (desktop-08, phone-08). R21 F6 is cued, not fixed: Preview clip stays below the fold.
F4 [praise] Item 5 holds: phone-09 and phone-10 name the clip. R21 F3 holds.
F5 [defect, blocking] Item 6: the status shows two lines and the full text only as a hover title, absent on touch. At 390, phone-12 stops at "Shortened to hold the edit length:...", so the named scenes, the only disclosure of cut content (up to 0.87 s, M50), are unreadable. desktop-12 lists "by 0.00 s" for unchanged scenes.
F6 [defect] The playhead line covers the first chip number in each row (phone-08, desktop-08). Non-blocking.
F7 [claim] Item 7: monitor timecodes read 0.280 s and 2.280 s, against recorded 0.093 s and 2.019 s; both layers show one frame, so the monitor captures cannot show the overlay drawn. The lanes captures show the span. Non-blocking.
F8 [claim] R21 F4 (360 waiting line) not re-measured; renders are 390 and 1280.

Verdict: OBJECT. Blocking: F5.

Requested change:
- F5: let the export status expand or scroll at 390, or list shortened scenes on their cards; drop the "by 0.00 s" entries.
- F3: move Preview clip above the fold, or fade the Trim pane's bottom edge.
- F6: start the chip row clear of the playhead.
- F7: re-capture the partly covered clip with an overlay source that differs from Main, and show sequence time beside the timecode.
