# Critic: Krug, round R37

Observed:
- HEAD ac57202, tree clean. Judged at http://127.0.0.1:8767/site/index.html. Reach is elementFromPoint at the element centre; "under tab" means the centre lies below the .tabbar top.
- Probe outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r37/krug/. Re-runs of the R36 harness: probe-r36-verify.js (verify.json), probe-r35-bannerscenes.js (bannerscenes.json, identical to design-panel/evidence/R36/bannerscenes.json), probe-r35-fix.js (fix.json), probe-r36-children.js, probe-r36-capwrap.js, probe-r35-srt.js. My read-only probes: probe-r37-krug.js (m-WxH.json), probe-r37-transport.js (tb-WxH.json), probe-r37-srtv.js (stdout).
- index.html:118 and :239 (selected button height); :258 (.pane-scenes min 420 px, draft-bar rules); :2917-2919 (split); :3266 (applyProjectData clears draftOffer); :4054-4061 (draft bar markup).

Findings:
F1 [praise] R36 F5 is closed. The warning fits its own row: m-390x640m.json banner.draftInfo.warn sw 374 = cw 374, sh 34 = ch 34; 360x800 344/344; 412x915 396/396.

F2 [defect] Blocking. With the draft offer and its device-file warning shown, the phone transport is covered at rest. tb-390x640.json "banner 390x640": Mute and Loop hit another BUTTON (tab bar, tabTop 583) and Fullscreen centres at y 647 on a 640 px viewport. "banner 390x701": Fullscreen hits the tab bar's "on" button (tabTop 644). "banner 390x844": Fullscreen hits "statusbar" (tabTop 787). 360x800 and 412x915 are clear, and the plain state is clear at all four. This is R35 Bringhurst F3 returning: the warning row takes the bar from 53 px to 95 px (children-warn.txt). M84's transport claim rests on bannerscenes.json, but probe-r35-bannerscenes.js never reloads after the split, so its bar has no warning row. A reload with a local file already imported is the normal return visit.

F3 [claim] M84 says the selected buttons are 36 px. Measured 44 px (m-390x640m.json selectedTop.sel.buttons h 44, minH 44px). index.html:118 sets 36 px, but .bulk-bar button at :239 sets 44 px with equal specificity and comes later. The touch size is right; the record is wrong.

F4 [praise] Selection grid and reach hold. The list is 290 px at rest and 167 px with two selected at 390x640, 390x701, 390x844 and 360x800; 201/178 at 1024x768 and 250/227 at 1280x800 (verify.json selection). All four actions hit themselves after centring (verify.json reach; m-*.json selectedCentred). Enter in Select mode gives "2 scenes selected" (fix.json keyboardSelectMode).

F5 [praise] The pane label stays on one line: "Scenes (2/2)" is 17 px tall at 720, 1024 and 1280; at 720 the filter label ends at x 231 inside the head's 239 (m-720x800d.json head). Bringhurst F4 closed.

F6 [praise] Every SRT case keeps its characters at both sizes and at 1280x2276 (verify.json srt, 22 of 22 keptAll). Lowest baselines are 647 of 720 (prose, 1280x720) and 1167 of 1280 (CJK, 720x1280) (probe-r37-srtv.js).

F7 [claim] Split at the playhead: index.html:2919 clears the first half's fade-out and :2917 gives the second half fadeInSec 0. Read from code; Cairo's unit test was not re-run here.

F8 [defect] Non-blocking. The R36 README names fix-behaviour.json, but the folder holds fix.json. It also does not say the banner probe lacks the warning state, which is why F2 was missed. bannerscenes.json marks an element "covered" with by null when its centre is below the viewport (elementFromPoint returns null), so its covered counts mix two cases.

F9 [claim] Carried and still true at HEAD: the selected bar sits under the tab bar at scroll 0 (top 685 at 390x640, 808 at 390x844; m-*.json selectedTop), reached after centring (DEFERRED, M84). Bulk rest buttons are covered at 390x844 and 360x800 (DECLINED). Restore clears the offer (index.html:3266) and the banner returns on reload (AGENTS.md:120). Not re-argued.
