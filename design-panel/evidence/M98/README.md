# M98 evidence: responsive sweep, first adaptation (queue item 7)

- sweep-grid-M98.json: grid sweep, 408 configs (widths 280–3840, heights 300–2400), on the M98 working tree. Fields per config: transport, status and preview (centerIn, visibleFrac), coveredAtRest and coveredCount (loose), coveredStrict and coveredStrictCount (every scroll ancestor, both axes), unreachable and unreachableCount, smallTargets, docOverflowX.
- probe-sweep.js: the probe that wrote it. Run as: node probe-sweep.js grid <url> <two-overlay.json> <cues.srt> <out.json>.

Summary (2059cf9 → M98):
- transport out 46 → 8; status out 234 → 0; preview out 22 → 1; docOverflowX 0 → 0.
- unreachable 0 → 61 (heights 300–400 px only).
- coveredStrict 74 (phones 360–900 px tall); coveredLoose 296 → 349 (reported only).
- smallTargets 0 → 0.

Regression probes (all passing on the M98 tree): probe-r47-focus (three-overlay), probe-r48, probe-r48-fit, probe-r46c, probe-r45-seam, probe-r45-seam720, probe-labels.

Not complete: see DESIGN-LOG M98 (DEFERRED list). Item 7 is not done.
