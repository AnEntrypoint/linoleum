# Critic: Shklovsky, round R36

Observed:
- Build HEAD 1862dc3. The served site/index.html (md5 a2719c2d) matches the working tree, and git diff against HEAD is empty for site, AGENTS.md and DESIGN-LOG.md.
- fix-behaviour.json (probe-r35-fix.js): selectReach1280 and selectReach1024 reach 4 of 4; bulkH 211 and 261; restoreThenReload cardsAfterRestore 2, bannerAfterReload true; keyboardSelectMode selectedCount 2.
- sel-desk.json (probe-sel-reach.js, my read-only run; elementFromPoint at each button centre): 1280x800, 1024x768, 1440x900, 1920x1080, 800x600, 1280x720 with two selected: 4 of 4 reachable and clipped 0 at every size.
- sel-phone.json (same probe): 390x640, 390x701, 390x720, 390x844, 360x800. At rest the list is 190 px and the bulk bar 61 px (390x640 listTop 688, cardsFullyInList 0). With two selected the list is 90 px and the bar 161 px; all four actions reachable; transport ok 7 at each size.
- sel-4scenes.json (probe-sel-4scenes.js, Split of kitchen.webm): two selected, 1280x800 list 200 px; 1024x768 bar 261 px, list 16 px; 390x640 list 90 px. PNG: /config/tmp/claude-1000/s/584290413727/scratchpad/r36/shklovsky/sel-1024x768-4scenes.png shows one partial card above "More below".
- draft-reach.json (probe-draft-reach.js): draft bar 53 px on phones and 61 px on desktop; Restore and Discard reachable and inside the viewport at seven sizes; restore, reload, banner, restore again gives 2 cards each time.
- units3 (probe-r34-units3.js): scene caption keeps 120 of 120 characters in prose, unspaced, CJK and URL cases at both ratios; a 2 s trim clamps fades to 1 s.
- SRT (probe-srt-drop, drop2, drop3: drawCaptionOnCanvas extracted from site/index.html:3458-3494, run at the export canvas sizes; index.html:2021-2022 gives 1280 by 2276 at 9:16). probe-r35-srt.js counts fit only.
- probe-caption.js and probe-labels.js pass.

Findings:
F1 [claim] R35 F3 (desktop selected actions covered) is closed: fix-behaviour.json and sel-desk.json. The wrap is index.html:237. R35 F5 (111 px bar) is superseded by 211 px at 1280x800; the first card stays visible (sel-desk.json card top 391 under list top 383).
F2 [claim] R35 F1 (phone transport) stays closed, and the draft bar is reachable at every size tested. Restore-then-reload (Cairo F3) holds: draft-reach.json restore 2, reloadBanner true, Restore again 2.
F3 [defect] Blocking. The SRT burn-in drops cue text without a sign at 9:16. index.html:3472 empties the line when a second line overflows, and the ellipsis test at :3479 counts whitespace tokens, so unspaced text never gets one. At 1280 by 2276, a 30-character CJK cue keeps 20 characters and a 37-character Japanese cue keeps 20, neither with an ellipsis. A 41-character English cue keeps 33 and a 70-character one keeps 36, both with one. The preview (:3401) shows the full text. M83's "fits ... ellipsis where a long cue is cut" tests fit only and fails for unspaced text. Fix: ellipsis on every cut, and a dropped-cue count in status.
F4 [defect] Non-blocking. The M83 phone list fix (190 px) holds at rest only. With two selected the list is 90 px at all five phone sizes (sel-phone.json two.list). No phone list shows a whole 271 px card.
F5 [defect] Non-blocking. The selected bar takes the list at short desktop sizes: 1024x768 with four scenes, bar 261 px and list 16 px (sel-4scenes.json; PNG above). At 800x600 the list is 16 px at rest and with selection, and the pane content overflows (sel-desk.json paneScrollH 485 against 351). M83 measured height only at 1280x800.
F6 [claim] R35 F6 stays DEFERRED (owner's layout order): at 390x640 at rest the list starts at 688 and no card is fully visible (sel-phone.json). Not re-argued.
F7 [praise] The scene caption wrap, the fade clamp and Enter toggling in Select mode hold (units3; keyboardSelectMode).
