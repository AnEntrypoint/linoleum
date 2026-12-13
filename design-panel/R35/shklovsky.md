# Critic: Shklovsky, round R35

Observed:
- Build at HEAD fe3777e. Selected-group CSS: /config/linoleum/site/index.html:117 (.bulk-selected is flex-wrap nowrap at every width; the wrap rule sits only in the max-width:719px block, :253). Markup: :4099-4107 (five selection buttons, "Clear selection" last).
- Probe r35-sel.js (new, read-only; sel-1280x800.json, sel-390x640.json, sel-390x844.json; PNG sel2-1280x800.png): taps two cards in Select mode and reads the bar, pane and list.
- Probe r35-bulk.js (bulk-buttons-{1280x800,1024x768,1440x900,1920x1080,800x600,390x640}.json; PNG bulk-sel-1280x800.png): elementFromPoint at the centre of each selected-group button.
- probe-r34-units3.js at HEAD (stdout): prose, long-word, CJK and URL captions keep 120 of 120 characters at 1280x720 and 720x1280; a 2 s trim clamps fades to 1 s each, a 4 s scene keeps 1 s.
- probe-r34-select.js at 390x640 (select-r35-390x640.json): 4 to 2 scenes, bar 161 px.
- Harness working tree: ?? design-panel/R35/ (the only change is the untracked verdict directory).

Findings:
F1 [claim] R34 F2 (blocking, transport) stays closed: phone-stack-390.json, 390x640 transport 409-582, tab bar 583. R34 F3 (4 to 3) does not reproduce: select-r35-390x640.json afterDelete 2. The 78 px bar figure is superseded, as M82 records.
F2 [praise] Captions and fade clamps hold (probe-r34-units3.js, stdout above). The caption fit claim of R34 F8 stands.
F3 [defect] Blocking. On desktop the selected group does not fit its bar. bulk-buttons-1280x800.json: group scrollWidth 574 px inside a 279 px bar; .pane-scenes is overflow hidden. "Remove selected" (x 343-466) is covered by preview-stage; "Clear selection" (x 472-582) is covered by VIDEO; "Leave selected out" runs past the pane edge (right 337 against 280) and its label is cut to "Leave selec" (bulk-sel-1280x800.png). The same holds at 1024x768 (Remove and Clear covered), 1440x900 (Remove and Clear covered by VIDEO), 1920x1080 (Remove and Clear covered by preview-stage) and 800x600 (Leave, Remove and Clear covered). Only the phone widths wrap, and all five hit there (bulk-buttons-390x640.json). M82 checked hit tests on the restored stack with no selection (hit-probe-*.json), so it could not see this. The Delete key still works (select-after-fix.json, 4 to 2), but the pointer cannot remove the selection. Fix: let .bulk-selected wrap at desktop widths, as the phone rule at :253 already does.
F4 [defect] Non-blocking. Phone 390x640 with two selected: the pane stays at its 220 px minimum and the bar grows to 161 px, leaving the stack list 16 px high (sel-390x640.json, list h 16). At 390x844 it is 90 px (sel-390x844.json). M82 records the 161 px bar but not the list it squeezes.
F5 [claim] R34 F5 (desktop bar of 311 px cutting the first card) is closed for height: the bar is 111 px at 1280x800 (sel-1280x800.json) and the first card sits below it in bulk-sel-1280x800.png. The width fault in F3 is new, not a return of F5.
F6 [claim] Carried DEFERRED items, not re-argued, still true at HEAD: at 390x640 at rest the stack list starts at 688 px, so no card is inside the 640 px viewport (sel-390x640.json, rest, cardsInListView 0), and the status line sits at 802 (statusRect). The fade envelope is still not drawn on the lanes (R34 F7). R34 F6 (meter zero) stays OVERRULED on the M81 silencedetect evidence; I did not re-measure it.
