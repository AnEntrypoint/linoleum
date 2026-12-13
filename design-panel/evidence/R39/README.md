# R39 evidence

Measurements behind M87 (see DESIGN-LOG.md). Built on the working tree after the M87 changes (HEAD 5ad4dcd until committed).

- band-nodraft.txt (probe-r39-band.js): page, stage, lanes, status and every transport control's hit test at 15 sizes from 720 by 540 to 1280 by 600, no draft. Lanes stay at 240 px in the band; the transport is clear at every size.
- band-draft-scroll.txt (probe-r39-band-draft-scroll.js): the same with a device-file draft, each control scrolled into view before its hit test. 7 of 7 at every size.
- fit.txt (probe-r37-fit.js): selected-group reach and list heights at eight sizes.
- banner-buttons.txt (probe-r39-banner.js): Restore draft and Discard draft hit tests with an empty stage and a device-file-only draft at 720 by 560 to 800 by 600.
- autosave-restore.txt (dbg-s1.js, dbg-s2.js): S1, the stored draft holds its two scenes after a device-file scene is added; S2, a restorable draft restores its two scenes, and a device-file draft restores its two scenes.
- restore-note.txt (probe-r38-restore.js): a device-file-only draft; the guard message renders in the banner (.draft-note) and no cards are added.
- parse.txt (probe-r37-parse.js): cue truncation, including the emoji cut.
- verify.json (probe-r36-verify.js): selected-group reach and SRT cue text at eight sizes.

Probe runs that did not measure the change and were skipped: probe-krug-r39.js and probe-krug-r39-k2.js (the seat's own versions wait on a file-input selector that picks the project input; replaced by dbg-s1.js and dbg-s2.js).
