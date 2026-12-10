# Cairo critic, R3 verdict

Anchor used: How Charts Lie (Alberto Cairo): figures trace to source and reproduce.

Observed:
- m12-desktop/desktop-08, desktop-12: Overlay rows empty; desktop-results.json state 08 segBC 2.
- ffprobe m12-desktop/linear-edit.webm: 34.41 s; UI total 0:33.3.
- m12-phone/phone-05: status sentence cut at the tab bar.
- index.html:1353-1354: gloss shown only when silenceCount > 0.

Findings:
F1 [defect] Overlay copies counted (segBC 2) but not visible.
F2 [defect] Export 34.41 s against UI 33.3 s; gap unexplained.
F3 [defect] At 390 px the Find speech sentence is hidden under the tab bar.
F4 [defect] Silence label absent on the 0.1 s segment.
F5 [claim] Speech counts vary by run (3/2, 2/5, 3/5); not reproducible.
F6 [praise] Gloss matches its code condition; trim arithmetic reproduces.

Verdict: OBJECT

Requested change:
F1: Render overlay clips in the lanes; re-shoot state 08.
F2: Reconcile export length with UI total.
F3: Let the status line scroll so its end shows at 390 px.
F4: Show the Silence label only when it fits.
F5: Report speech counts as a range, or drop them.
F6: None.
