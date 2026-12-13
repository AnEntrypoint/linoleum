# Critic: Aristotle, round R44

Observed:
- HEAD fbf355e, tree clean, app served at http://127.0.0.1:8767/site/index.html. Outputs and probes: /config/tmp/claude-1000/s/584290413727/scratchpad/r44/aristotle/ (out-*.txt). No repository file changed.
- probe-audit.js, two-overlay draft restored: 76/76 controls reach after scrollIntoView at 1280x540, 1280x600, 720x540, 720x600, 800x600, 923x700, 1024x700, 1099x700, 1280x700, 1280x923, 1024x768; 0 covers, 0 offscreen. Phones 390x640, 360x640, 390x844, 320x568: 46/46 (out-audit.txt).
- probe-audit2.js: no button or leaf label overflowing without ellipsis at seven sizes (overflowN 0).
- probe-r43-geo.js rerun: lanesH 218 at 720x540 to 1280x923 (1280x800 reads 254 with this fixture).
- probe-r44.js: banner at 320x568 span 304 px, unclipped; Restore and Discard reachable (out-r44-banner.txt).
- probe-copy.js: out-copy.txt; copy status reads "its chip says whether it plays"; copies 3 and 4 show "not played"; label "1 not played".
- probe-seam-reversed.js and probe-seam-moveup.js: out-seam-reversed.txt, out-seam-moveup.txt; probe-seam-moveup-noext.js: out-seam-moveup-noext.txt.
- probe-overlap-720.js: Remove scene 1 at x 124 to 222, Zoom timeline out at x 298 to 342; the 720x540 overlap in probe-audit.js was a scroll artifact.

Findings:
F1 [praise] R43 F1, F2, F8 and F9 hold on HEAD (lanes floor, phone banner wrap, phone reach, overlay draft round trip). R43 F6 is fixed: index.html:1168 no longer claims the source-time overlap, and the chip (index.html:3760) matches the label count (index.html:3732), per probe-copy.js.

F2 [defect] Blocking. The seam fix holds only in list order. The extension at index.html:94 (.seg-bc::before, right:-22px) belongs to each clip, and a later DOM clip paints over an earlier clip's extension. One click on "Move overlay clip 2 up on Overlay 1" (index.html:3762) reverses DOM order (probe-seam-moveup.js). Clip 1 now spans 663 to 948 px; 3 px inside its left edge, elementFromPoint returns clip 2 (before the click it returned clip 1). probe-seam-reversed.js gives the same at 1280x800 (rightClipLeftEdge3px: clip 2). With the extension set to right:0, the same point returns clip 1 (probe-seam-moveup-noext.js). M92's ADAPT measured only ascending order (probe-r44.js, clip1NearSeam 0, clip2NearSeam 1). This is the R43 blocking class (Shklovsky F3) in a reachable state. Fix: emit seg-bc spans in start-time order, so the earlier clip's extension always sits under its later neighbour, or drop the extension. Re-open the M92 ADAPT.

F3 [defect] Non-blocking. The last clip's extension overhangs the track: at 1280x540, 1099x700 and 1280x923, the point 10 px past its right edge returns .seg-bc (probe-audit2.js, beyondLastSegRight10: "seg"). .timeline-bc is overflow visible (index.html:91). Fold this into the F2 fix: extend only where a later-in-time neighbour exists.

F4 [defect] Non-blocking, record gap. R43 F6 asked for the record to be extended. AGENTS.md:109 still names only the no-own-source case. The shared taken list (index.html:3722-3729) also marks a later overlapping clip "not played", as probe-copy.js shows for copies 3 and 4. M92 does not record this. Separately, "its chip says whether it plays" (index.html:1168) is wording only: the chip never says "plays"; a playing clip shows no chip text (probe-copy.js chips "1" and "2").

F5 [praise] Short heights and the 700 to 923 band hold: reach, label fit and lanes floor as in Observed. At rest the sticky tab bar covers transport at 320x568 (probe-audit.js overlaps). That is the DEFERRED M92 item, not re-argued.

F6 [claim] Not reproduced: the caption cue at 12 px with ellipsis (probe-r44-cap.js returned null on my fixture, which has no captions). The 9 px cue width at 720x540 rests on design-panel/evidence/R43/caption-cue-style.txt. AGENTS.md is 29977 bytes (wc -c), as M92 says.

F7 [claim] Stop test not met: F2 is Blocking. Fix F2, then the next round can count as quiet.
