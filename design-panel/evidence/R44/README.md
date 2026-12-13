# R44 evidence

Measurements behind M93 (DESIGN-LOG.md). Built on fbf355e; the R44 changes are committed with M93.

- seam-reorder.txt: probe-r45-seam.js and probe-r45-seam720.js. Before and after "Move overlay clip 2 up": the DOM stays in time order (domTimeOrder true), 5 px inside the first clip's right edge hits it (0), 5 px inside the second clip's left edge hits it (1), at 1280 by 800 and 720 by 540. The lanes overflow is 0.
- fit-and-verify.txt: probe-r37-fit.js and probe-r36-verify.js on the final tree. The two-selected bulk height is 134 px, unchanged by the 12 px change; the four selection buttons reach at every size.
- battery-exit-codes.txt: the regression probes on the final tree, all exit 0.
- The R44 seam failure before this change: five seats (Debord F1, Aristotle F2, Holmes F3, Shklovsky F2, Bringhurst F4) saw a point 5 px inside the time-left clip's edge hit the neighbour after a reorder. Measured in their scratch folders (design-panel/R44/).
