# Critic: Holmes, round R42

Observed:
- HEAD 8872d13; git status shows only design-panel/R42/. Served tree at http://127.0.0.1:8767/site/index.html.
- Folder /config/tmp/claude-1000/s/584290413727/scratchpad/r42/holmes/ holds the outputs: caps.txt (probe-r42-caps.js), caps-b2.txt (probe-r42-caps-b2.js, fresh browser), boot.txt (probe-holmes-boot.js), reach.txt (probe-holmes-reach.js), tools.txt (probe-holmes-tools.js), phone.txt (probe-holmes-phone.js), overflow.txt (probe-holmes-overflow.js), plus tools-720x560.png and lanes-720x560.png.
- Not re-run: probe-r41-s3.js (R41 F1 is cited from R41, not measured again).

Findings:
F1 [praise] R41 F2 (blocking) is closed. caps.txt: the pending note shows after the caption import; Restore dismissed keeps the banner and 2 cues; accepted clears the banner and shows 2 cards. Gate: index.html:3035-3036, 3047, 3106. caps-b2.txt (fresh browser): 2 caption cues stored, the reload offers them, Restore brings them back.

F2 [claim] The null capOnlyStored in caps.txt is a probe artefact, not a product defect. boot.txt: bannerAtBoot true after the project draft was stored, and a caption import under that banner stores nothing (storedAfterCapsUnderBanner false). saveDraftNow returns while state.draftOffer is set (index.html:3045), and the probe's removeItem runs after boot. The M89 "cause unknown" line can be closed.

F3 [defect] Non-blocking. The confirm counts mixed units: index.html:3106 says "Restoring replaces the 2 items" when both items are caption cues (caps.txt dialogs). Accepting also discards the imported cues (afterAccept caps "No captions imported"). The confirm gives a count, not what is lost.

F4 [defect] Non-blocking, visibility. tools.txt: at 720x540 to 740x600 CC and Captions have restVisibleFrac 0; at 800x600 Captions is 27 percent visible. The 28 px fade sits over the + button (inFadeZonePx 28 at 720). reach.txt: all four tool buttons reach true after scroll at every desktop size, so this is not a cover. The fade reaches no control from 860 up except Captions at 860 (34 px).

F5 [defect] Non-blocking. The phone banner timestamp is cut to "Autosaved draft from 12/". overflow.txt: the span has scrollWidth 288 against clientWidth 85 at 360x800 and 115 at 390x640. Ellipsis rule: index.html:260; span: index.html:4077. The date is the only clue to which draft is offered.

F6 [claim] Lanes window. tools.txt: the pane is 300 px from 720 to 923 wide (reach.txt lanesPane). Overlay 2 (top 148) and Captions (top 201) start inside the 242 px window with no banner; R41's lanes-window.txt gives 218 with one. The Captions lane is 60 px and ends at 261, so about 19 px sit below the window at 720x560 until scrolled.

F7 [claim] The Main readout still runs together at 720 (lanes-720x560.png: "0:000:04.00:08.0", "total" wrapped). M89 records it as DEFERRED (Debord F5, Bringhurst F4); not re-argued.

F8 [praise] Phone and short heights hold. phone.txt: at 390x640, 375x667, 390x701, 360x800 and 390x844 the note is 374, 359, 374, 344 and 374 px wide, 34 px tall, not clipped. Restore (122x44) and Discard (121x44) reach true. The five lanes buttons reach true in a 107 px wrapped row. Statusbar is static at heights up to 760 and sticky above (index.html:261). Fullscreen reaches true after scroll; its at-rest position under the tab bar (R41 F8) is not re-measured.

F9 [praise] Desktop reach passes at 720x540, 720x560, 720x600, 720x701, 740x600, 800x600, 860x700, 923x700, 1024x768, 1099x700 and 1280x800, with and without a draft (reach.txt). The fade is off at 1100 and 1280 where the row fits (tools.txt mask false).

Stop test: no blocking defect at HEAD 8872d13. F3 to F5 are non-blocking; F4 is the one to fix first.
