# R37 evidence

Probe results behind M85 (see DESIGN-LOG.md). Every file was produced on the R37 build (the working tree after the M85 changes; HEAD is the R36 commit ac57202 until this round is committed).

- verify.json (probe-r36-verify.js): selected-action reach and list heights at 390 by 640, 390 by 701, 390 by 844, 360 by 800, 800 by 600, 720 by 800, 1024 by 768 and 1280 by 800; SRT cue text kept (keptAll) for prose, CJK, unspaced 120 and 500, and URL cues at 1280 by 720, 720 by 1280 and 1280 by 2276.
- fit.txt (probe-r37-fit.js): list and bar heights at rest and with two selected, pane scroll, label overflow and reach at eight sizes.
- detail-before-specificity.txt (probe-r37-detail.js): the selected buttons before the selector fix (white-space nowrap won; "Leave selected out" 122 against 107 at 800 by 600). Kept as the diagnosis.
- caption.txt (probe-r37-cap.js): the preview caption box with a 121-character prose caption and an unspaced 120-character caption at 390 by 701, 720 by 800 and 1280 by 800.
- transport-warn.txt (probe-r37-transport-warn.js): the phone transport hit test with a draft carrying device-file scenes, at seven phone sizes.
- parse.txt (probe-r37-parse.js): cue truncation counts from parseCaptions.
- fix.json (probe-r35-fix.js) and bannerscenes.json (probe-r35-bannerscenes.js): restore then reload, desktop selection reach, Enter in Select mode, and the banner with scenes; both exit 0.
