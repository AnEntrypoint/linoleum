# R43 evidence

Measurements behind M92 (DESIGN-LOG.md). Built on c2ae546; the R43 changes are committed with M92.

- seam-and-banner.txt: probe-r44.js. The seam between two overlay clips: 5 px inside clip 1's right edge hits clip 1 (0), 5 px inside clip 2's left edge hits clip 2 (1). The banner at 320 by 568 and 340 by 600 is full width and unclipped (spanW 304 and 324); at 360 by 640 and 390 by 640 the row is unchanged and unclipped, and Restore and Discard are reachable at every size.
- caption-cue-style.txt: probe-r44-cap.js. Caption cues are 12 px with an ellipsis. At 1280 by 800 a cue is 69 px wide. At 720 by 540 a cue is 9 px wide, so its label does not show (the title holds the full text).
- battery-exit-codes.txt: the twelve regression probes on the final tree, all exit 0.
- geo-after-r43.txt: probe-r43-geo.js on the final tree (desktop unchanged from R42; phone rows read 0 because the lanes sit under the Tracks tab).
- The draft, overlay segment, caption and export probes are the R42 probes (see design-panel/evidence/R42/README.md); their outputs are unchanged by the R43 edits.
