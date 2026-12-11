# Critic: Debord (anchor), round R11

Observed:
- m31-desktop-20261211112737/desktop-12-export-done.png and desktop-results.json: "File is 0:33.25 long; the edit is 0:33.19" (probed 33.249 s, +0.06 s).
- m31-phone-20261211112737/phone-12-export-done.png and phone-results.json: "File is 0:33.44 long; the edit is 0:33.35" (probed 33.441 s, +0.09 s).
- site/index.html:1597-1601 (holdLastFrame, runs on performance.now) and 1643-1644 (status).
- site/index.html:1917-1925 (unplaced clips skipped, track label title); 2258-2262 (overlay drawn only over its own loaded source).
- desktop-05, desktop-08, desktop-12 PNGs: the selected first card's title sits above the stack top.
- m31-two-1280-20261211112223.png and m31-two-390-20261211112223.png: Overlay 1 under Main 5, Overlay 2 under Main 1, clip hue matches its source.
- AGENTS.md:96: old 0.2 s / 0.3 s sentence replaced by the hold rule.
- Both results JSON files, 15 states each: zero overflow, zero under 44 px, zero tiny text, zero input under 16 px, zero page errors.

Findings:
F1 [praise]: R8 F1 holds across all 30 states.
F2 [claim]: R10 F2 is resolved by measurement, the route R10 allowed. Both new exports sit inside 0.1 s (+0.06 and +0.09). The nine M31 runs range from -0.003 to +0.071. The hold is measured on the wall clock, which is a likely source of the two-sided spread, but the spread is recorded as unmeasured, not claimed as explained.
F3 [praise]: R10 F3 holds. AGENTS.md:96 states the hold rule, not a range.
F4 [defect, non-blocking]: R10 F4 persists. In desktop-05, -08 and -12 the first card's title is cut above the stack top. Deferred as polish.
F5 [praise]: R10 F5 and F6 hold. desktop-05 reads 3 speech and 2 silence sections with SCENES (9/9). Overlay 1 sits at Main 2 and Overlay 2 at Main 3 at both viewports; the two-source fixture places them correctly at both sizes.
F6 [claim, non-blocking]: The status now shows a 0.09 s surplus as a plain mismatch with no stated tolerance, so a correct file reads as an error to the user.

Verdict: ACCEPT. No blocking item. R10 F2 is resolved; R10 F4 stays open as non-blocking.

Requested change:
- F4: keep the selected card's title in view when the stack scrolls (desktop-05, -08, -12).
- F6: either name the 0.1 s tolerance in code and let the status say when a gap is inside it, or add a run count to the record so the +0.09 phone run is watched for drift toward 0.1.
