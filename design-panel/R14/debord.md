# Critic: Debord (anchor), round R14

Observed:
- site/index.html:1595-1609 (endScene, wall-clock timer), 1661 (status), 1415 (scrollIntoView to silence card), 1925-1986 (overlapsOnA, bc-clips).
- phone-results.json and desktop-results.json, step 12: phone "0:33.44" against "0:33.35" (+0.09); desktop "0:33.20" against "0:33.19" (+0.01).
- desktop-05, desktop-08, desktop-12, phone-03, phone-08 PNG; lanes-put-back-390 and lanes-silence-1280 PNG.

Findings:
F1 [praise] R13 F1 holds: 15 of 15 states per viewport, no overflow, small targets, tiny text or page errors.
F2 [claim] No longer blocking: every run since M35 is within 0.1 s (six probes, max +0.067; harness phone +0.09 in M36 and here). The hold still ends on a wall-clock timer (line 1607); the phone run has 0.008 s of margin. Five runs per viewport are not done.
F3 [defect] Partly resolved. Phone-03 shows the first card whole. Desktop-05, -08, -12 do not: line 1415 scrolls to the silence card, so the trim panel's Scene 1 is off-screen. Recorded as intended; non-blocking.
F4 [praise] R13 F4 holds: Overlay 1 starts at Main 2 (x=432), Overlay 2 at Main 3 (x=501).
F5 [defect] Not resolved: line 1661 still reads "File is 0:33.20 long", with no tolerance or "matches" wording.
F6 [praise] Holds: one segment per overlap, "1 not played", Put back and Remove wired.
F7 [claim] Unmeasured: playhead (sequence time) and burned-in timecode (source time) are not reconciled.
F8 [defect] Partly resolved: the "1" chip clears the playhead (desktop-08). Rows still start at the track's left edge; binding is by number only.
F9 [praise] Silence labels: the 58 px label shows, narrower ones hide (lanes-silence-1280).

Verdict: ACCEPT. No blocking item. R13 F2 was the blocker; the 0.1 s criterion now holds on every measured run.

Requested change:
- Log five harness runs per viewport; the phone run has sat at +0.09 in two builds.
- F3: keep the selected card in view after the speech scroll, or drop the scroll.
- F5: say "matches" when the difference is within 0.1 s.
- F7: measure the playhead-to-frame lag.
- F8: place each control row under its clip.
