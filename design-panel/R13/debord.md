# Critic: Debord (anchor), round R13

Observed:
- site/index.html:1587-1606 (holdLastFrame resolves on the wall clock); 1649 (status); 1913-1948 (overlapsOnA, "not played"); 1965-1970 (per-clip controls).
- phone-results.json and desktop-results.json, step 12: phone "0:33.35" against "0:33.35"; desktop "0:33.25" against "0:33.19" (+0.06).
- desktop-05, desktop-08, desktop-12 PNG: first card's title above the stack top. phone-08 and desktop-08 PNG: Tracks with the per-clip controls.
- m32-overlap-1280-20261211112223.png: timecode 2.68 s (0.68 s into the 2.0 s in-point); playhead about 0.96 s.

Findings:
F1 [praise]: R12 F1 holds. 15 of 15 states per viewport, no overflow, targets or tiny text, no page errors.
F2 [defect, blocking]: R12 F2 not resolved. The hold still ends on the wall clock, so length follows machine timing. Phone 0.00 and desktop +0.06 (M33); phone +0.13 on the same export code (M32). The media-time tie and five runs per viewport were not done.
F3 [defect]: R12 F3 not resolved: first card's title is above the stack top in desktop-05, -08 and -12.
F4 [praise]: R12 F4 holds: at 1280 Overlay 1 starts at Main 2 (x=432), Overlay 2 at Main 3 (x=501).
F5 [defect]: R12 F5 not resolved: the status shows 0.06 s surplus as a mismatch, with no tolerance wording.
F6 [praise]: R12 F6 holds: one segment per overlap, visible "not played", per-clip controls wired and shown.
F7 [claim]: R12 F7 unmeasured. M33 calls the 0.28 s playhead-timecode gap a capture artefact with no measurement.
F8 [defect]: control rows are not bound to their clips. Chips sit at the track's left edge, and clip number "1" falls under the playhead (desktop-08, phone-08).

Verdict: OBJECT. Blocking: F2 (export length criterion; S1 unmet).

Requested change:
- F2: resolve the hold on media time (currentTime reaching trimOut), not the wall clock; then five runs per viewport against 0.1 s. Or the user amends the 0.1 s criterion in writing.
- F3, F5, F7, F8: keep the selected card's title in view after a stack scroll; name the tolerance in code and show "matches" inside it; measure the playhead-to-frame lag; bind each control row to its clip.
