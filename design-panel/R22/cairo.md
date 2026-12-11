# Critic: Cairo (anchor), round R22

Observed:
- Fresh renders m52-phone-20261211172017 (phone-05a, -06, -08, -09, -12) and m52-desktop-20261211172017 (desktop-08, -12). pageErrors [] in both results files.
- ffprobe: phone 33.290 s against the status edit 0:33.35 (-0.062 s); desktop 33.169 s against 0:33.19 (-0.023 s). One export per viewport; the twenty-run band in M50 is not re-run here.
- site/index.html:65 (no fade on .lanes-scroll), :148 (.status two-line clamp), :155 (queue max-height 45%), :1669 (shortened entry for any overrun), :2376 and :2379 (More below cues).
- design-panel/evidence/M50: eight captures.

Findings:
F1 [praise] Items 1, 2, 3 and 5 hold. phone-08 shows the More below line with no dimmed label; phone-05a folds the queue above the monitor; phone-06 has the Trim cue; phone-09 reads "Undid adding Overlay 2 clip 1 (kitchen.webm)."
F2 [defect] Item 6, blocking at 390. The status is clamped to two lines (:148), so phone-12 cuts off at "Shortened to hold the edit length:" and no shortened scene is visible. The text is in the aria-live region and a hover title, but a phone user never sees it. desktop-12 shows all nine.
F3 [defect] Item 6 wording: :1669 lists any nonzero overrun, so both fresh runs name nine scenes, three of them "by 0.00 s".
F4 [claim] Item 7 is captured, but the monitor frames cannot show the overlay: both sources are kitchen.webm. 1280-partial-2s-monitor shows timecode 00:00:02.280 where M50 records a freeze at 2.019 s. The cut at 4 s is not captured.
F5 [defect] Non-blocking: the playhead covers the clip number in the chip row (phone-08, desktop-08).
Against R21: F1 and F5 hold; F2 resolved (F1 here); F3 resolved as a cue, not checked at 360 in these renders; F4 partly (F4 here); F6 holds, one run per viewport.

Verdict: OBJECT. Blocking item: F2 (item 6 at 390; the clamp hides the shortened scenes).

Requested change:
1. Show the export's shortened list in full at 390 (its own wrapped line, or no clamp for this message) (F2).
2. Leave out scenes whose shortening rounds to 0.00 s, and state the list only when it has a visible entry (F3).
3. Re-capture item 7 with a second source for the overlay, and reconcile the 2.280 timecode with the 2.019 s record (F4).
