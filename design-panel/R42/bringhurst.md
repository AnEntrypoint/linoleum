# Critic: Bringhurst, round R42

Observed:
- HEAD 8872d13, read-only. Checked: site/index.html (lines 126, 260, 3045-3117, 4077) and AGENTS.md against a9745ad. No repository file changed.
- Probes and outputs: /config/tmp/claude-1000/s/584290413727/scratchpad/r42/bringhurst/ (bh-layout.js to layout.txt, bh-banner.js to banner.txt, bh-phone2.js to phone2.txt, bh-labels.js to labels.txt, bh-labels-tall.js to labels-tall.txt, bh-fresh-cue.js to fresh-cue.txt). Harness: probe-r39-band.js (band.txt), probe-r41-note.js (note.txt), probe-r42-fade.js (fade.txt), probe-r42-caps.js (caps.txt).
- Reach is elementFromPoint at the centre after scrollIntoView. setViewport reloads when isMobile changes (phone-note.txt lost its scenes), so phone checks start in a mobile session.

Findings:
F1 [praise] R41 F1, F2 and F6 hold. Every tools-row control reaches at 720 to 1440 wide (layout.txt, toolsReach); clipped is empty. Transport reaches 7 of 7 with and without the bar, including 390x640 and 360x800 (layout.txt, banner.txt, phone2.txt). Band lanes are 300 px at 720 to 1099 (band.txt).
F2 [defect] Non-blocking (R41 F3, partly ADAPT). At rest CC and Captions sit outside the 200 to 280 px box at 720 to 800 (layout.txt, notInBox). The 28 px fade (index.html:260) is the only cue; at 720 it dims the zoom plus button (box 156 to 200, fade from 172; lanes-plain-720x701.png). Reach passes after scroll.
F3 [defect] Non-blocking (M89 correction 5, "inline on desktop"). The note is inline only from about 1024 px: the bar is 61 px at 1024, 1099 and 1280, but 87 px at 720, 800 and 720x923 (banner.txt, barH). probe-r41-note.js measured only 1280 by 800; the record should say so.
F4 [defect] Non-blocking, not in the record. Desktop lanes height is not monotonic in viewport height: 336 px at 1280x800, 249 at 1280x923, 326 at 1280x1000, 256 at 1440x900 (labels-tall.txt). At 1280x923 Captions starts at y 189 in a 191 px window (2 px visible); at 1440x900, 9 px (lanes-tall-1280x923.png, lanes-tall-1440x900.png). The 300 px minimum is band-only (index.html:260); the desktop grid rule is unchanged since a9745ad. Reach holds through the lanes scroll.
F5 [defect] Non-blocking. More below is set only by syncScrollCues, on render and scroll (index.html:4221); no resize listener exists. A live resize from 1280x800 to 1280x923 leaves the cue off (fresh-cue.txt, staleAfterResize "0"); a fresh load shows it (more "1").
F6 [praise] R41 F6 holds in a fresh 390x640 mobile session: pending note 374 px wide on two lines, bar 105 px, both bar buttons and the transport reach (phone2.txt).
F7 [claim] R41 F7 holds: status is static at 390x640, 375x667 and 390x701 with the bar, sticky at 360x800 and 390x844 (phone2.txt), matching AGENTS.md. Its "96 px with a draft bar" clause fails above 820 px tall: 390x844 with the bar gives previewH 180 (phone2.txt), held by min-height 180 at index.html:255.
F8 [defect] Non-blocking. The offer names only a date (index.html:4077). A captions-only draft reads the same as a scene draft; counts appear only in the restore confirm.
F9 [claim] M89's residual reproduces: caps.txt capOnlyStored is null. Likely cause: saveDraftNow returns while state.draftOffer is set (index.html:3045), and the probe clears localStorage after boot, so block 1's draft is still offered. importCaptionFile does schedule a save (index.html:3389). This is a code-path reading, not a fresh-browser check. Record it as probe order, unverified.
F10 [claim] The DEFERRED ruler collision persists: lanes-plain-720x701.png reads "0:00:04.00:00:08.0". Not re-argued.

Verdict: no blocking defect. F2 to F5 are owner items; F4 is the one to log before R43.
