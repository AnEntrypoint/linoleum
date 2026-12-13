# R40 evidence

Measurements behind M88 (see DESIGN-LOG.md). Built on the working tree after the M88 changes (HEAD c76c721 until committed).

- s3-pending-and-confirm.txt (probe-r41-s3.js): with a restore offer pending, a device-file add shows the pending-edits note; the stored draft keeps its 2 scenes; Restore dismissed keeps the 4 cards and the banner; Restore accepted shows 2 cards and clears the banner. The confirm text names the 4 scenes.
- lanes-window.txt (probe-r41-lanes.js): the lanes tools are one row (57 px) and the timeline window is 158 px at 720 by 560, 720 by 701, 740 by 600, 760 by 600 and 800 by 600 (R39 measured 35, 85 and 108 px). Four of four tool buttons are in the tools row.
- phone-note.txt (probe-r41-note.js): the restore note is 374 px wide at 390 by 640 (was 54 px, clipped) and 1256 px at 1280 by 800.
- band-lanes-pane.txt (probe-r39-band.js): page, lanes pane and transport at 15 sizes, no draft; transport clear at all 15.
- band-draft-scroll.txt (probe-r39-band-draft-scroll.js): the transport with a device-file draft, each control scrolled into view; 7 of 7 at each size.
- fit.txt (probe-r37-fit.js): selected-group reach and list heights at eight sizes.
- banner-buttons.txt (probe-r39-banner.js): banner buttons reachable at six sizes.
- verify.json (probe-r36-verify.js): selected-group reach and SRT cue text.
- autosave-restore.txt (dbg-s1.js, dbg-s2.js) and restore-note.txt (probe-r38-restore.js).
