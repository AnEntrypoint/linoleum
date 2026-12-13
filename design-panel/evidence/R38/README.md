# R38 evidence

Probe results behind M86 (see DESIGN-LOG.md). Every file was produced on the R38 build (the working tree after the M86 changes; HEAD is the R37 commit 01f39b6 until this round is committed). Every probe exited 0.

- verify.json (probe-r36-verify.js): selected-group reach and list heights at 390 by 640, 390 by 701, 390 by 844, 360 by 800, 800 by 600, 720 by 800, 1024 by 768 and 1280 by 800; SRT cue text kept (keptAll) for the cases in the R37 list.
- fit.txt (probe-r37-fit.js): list and bar heights at rest and with two selected, pane scroll, label overflow and reach at eight sizes.
- short-layout.txt (probe-r38-short.js): the page height, stage, transport, status and every transport control's hit test at 800 by 600, 800 by 540, 760 by 600, 720 by 560, 1024 by 768 and 1280 by 800, with no draft.
- transport-desk-draft.txt (probe-r38-transport-desk.js) and transport-phone-draft.txt (probe-r37-transport-warn.js): the transport hit test with a draft carrying device-file scenes, at desktop and phone sizes.
- restore-guard.txt (probe-r38-restore.js): the draft banner and status before and after Restore, with a draft that has no restorable scenes.
- parse.txt (probe-r37-parse.js): cue truncation counts, including the emoji cut.
- caption.txt (probe-r37-cap.js): the preview caption box at 390 by 701, 720 by 800, 800 by 600 and 1280 by 800.
- fix.json (probe-r35-fix.js) and bannerscenes.json (probe-r35-bannerscenes.js): restore then reload, selection reach, Enter in Select mode and the banner with scenes; both exit 0.
