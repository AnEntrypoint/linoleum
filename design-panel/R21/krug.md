# Critic: Krug (anchor), round R21

Observed:
- m50-phone: phone-08, 09, 12, phone-results.json (15 steps; ovf 0, under44 0, tiny 0, offRightCount 0, pageErrors none; trackRows 64/106/106). m50-desktop: desktop-08, desktop-results.json (same zeros, pageErrors none).
- ffprobe on both linear-edit.webm files; DESIGN-LOG M48.

Findings:
1. [praise] R20 F7 holds. phone-08 and desktop-08 read "Copied to Overlay 2 as clip 1".
2. [praise] Undo and redo now speak. phone-09 reads "Undid the last change." with Overlay 2 empty (trackRows 64/106/53); step 10 reads "Redid the last change." (106 again). The stale copy line is gone.
3. [praise] R20 F6 holds. Phone file 33.292 s against edit 33.352 (-0.060); desktop 33.158 against 33.192 (-0.034). phone-12 says so in the status line. No run breaks 0.1 s.
4. [praise] R20 F1 and F2 hold: Remove sits inside the pane on phone-08 and desktop-08, no overflow anywhere.
5. [defect, non-blocking] R20 F3 still open, declined in M48 with a reason. In phone-08 and phone-12 the "Overlay 2" label sits under the fade and the new clip is half faded; only the fade says there is more. Desktop-08 shows both rows whole.
6. [claim] R20 F4 (ragged not-played chip) is not checkable: no m50 step reaches that state. At 390 the normal chip row is one tidy line.

Verdict: ACCEPT (no blocking item)

Requested change:
- Optional: scroll the lanes pane to the newest chip row after a copy, or shorten the fade.
