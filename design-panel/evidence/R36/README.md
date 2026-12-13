# R36 evidence

Probe results behind M84 (see DESIGN-LOG.md). Every file was produced on the final code of the R36 commit; all probes exited 0.

- fix-behaviour.json (probe-r35-fix.js): restore then reload, desktop selection reach, Enter in Select mode, phone list heights at 390 by 640 and 844.
- bannerscenes.json (probe-r35-bannerscenes.js): transport and bulk-control hit tests with scenes and a draft bar, at 390 by 701 to 1024 by 768, at rest and after a 200 px scroll.
- selection-srt.json (probe-r36-verify.js): SRT cue text kept (keptAll) and line counts for prose, CJK, unspaced 120 and 500, and URL cues at 1280 by 720, 720 by 1280 and 1280 by 2276; selected-action reach and list heights at 390 by 640, 390 by 701, 390 by 844, 360 by 800, 1024 by 768 and 1280 by 800.
- children-warn.txt (probe-r36-children.js): the draft bar's children at 390 by 701 and 1280 by 800, with the warning on its own row on phones.
- capwrap.txt (probe-r36-capwrap.js): the preview caption at 390 by 701 and 1280 by 800 with an unspaced 120-character caption.
