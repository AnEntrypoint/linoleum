# R41 evidence

Measurements behind M89 (see DESIGN-LOG.md). Built on the working tree after the M89 changes (HEAD a9745ad until committed).

- captions-under-banner.txt (probe-r42-caps.js and its captions-only block alone, probe-r42-caps-b2.js): a caption import with the restore banner up shows the pending note; Restore dismissed keeps the 2 cues and the banner; accepted shows 2 cards and clears the banner, the confirm names 2 items. The captions-only draft stored 2 cues, the reload offered it, and Restore brought the cues back. In the combined run the same block stored nothing; that did not reproduce in a fresh browser, and its cause is not known.
- band-lanes-pane.txt (probe-r39-band.js): page, lanes pane and transport at 15 sizes, no draft. The lanes pane is 300 px in the band.
- band-draft-scroll.txt (probe-r39-band-draft-scroll.js): the transport with a device-file draft, each control scrolled into view; 7 of 7 at each size.
- fit.txt (probe-r37-fit.js): selected-group reach and list heights at eight sizes.
- lanes-window.txt (probe-r41-lanes.js): the lanes scroll window is 218 px at 720 to 740 wide (the tools row is 57 px); the tools row is 200 to 280 px wide.
- pending-note.txt (probe-r41-s3.js and probe-r41-note.js): the pending note inline on desktop (518 px at 1280 by 800) and on its own row on phones (374 px at 390 by 640).
- autosave-restore.txt (dbg-s1.js and probe-r38-restore.js): the device-file overwrite scenario and the guard.
- lanes-fade.txt and lanes-800x600.png, lanes-1280x800.png (probe-r42-fade.js): the fade on the tools row is applied at 800 by 600 (scrollWidth 486, clientWidth 280) and not at 1280 by 800, where the row fits. The screenshot shows the fade and the Overlay 2 and Captions lanes inside the pane.
- verify.json (probe-r36-verify.js): selected-group reach and SRT cue text.
