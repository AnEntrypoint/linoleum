# R42 evidence

Measurements behind M91 (DESIGN-LOG.md). HEAD 8872d13 before the change; the change is committed with M90.

- geo-before-8872d13.txt: desktop geometry at 22 sizes before the change. Lanes window, preview height, track visibility (Main, Overlay 1, Overlay 2, Captions, as a percentage of the lanes window), reach of the transport and tools buttons after scrolling, page height, and status row top. Probe: probe-r43-geo.js.
- geo-after.txt: the same probe after the change. The lanes window is 218 px at every height from 540 to 923, where it was 118 to 191 px at 1280 wide at 850 to 923 tall. The preview is 120 px at 1280 by 600 (was 360, pushing the transport off the fold). Reach is 11 of 11 at every desktop size. Phone rows read 0 here because the lanes sit under the Tracks tab; the phone probes cover them.
- draft-probe.txt: probe-r43-draft.js. Stored draft after Ctrl+A and Delete: null, no banner after reload (before: the draft stayed). Overlay-only draft: banner "1 overlay clip", Restore gives "Draft restored: 1 overlay clip restored". Phone banner at 390 by 640: the line wraps, not clipped, Restore and Discard reachable.
- seg-probe.txt: probe-r43-seg.js. Two overlay clips over Main scenes: both segments are position:absolute at 0 and 285 px of a 570 px track (before the change the second sat at its offset from the first).
- band-draft-scroll.txt: probe-r39-band-draft-scroll.js on the final tree. Draft band at 720 to 1280 wide: 7 of 7 controls reach at each size. (Before the empty-stage fix, 720 by 560 showed 2 blocked on the empty-hint.)
- band-lanes-pane.txt: probe-r39-band.js. The band lanes pane is 300 px at every band size.
- phone-stage-draft.txt: probe-r43-phone-stage.js. Phone preview with a draft: 96 px at 390 by 640, 760; 180 px at 390 by 844; 96 px at 360 by 800.
- banner-transport-phone.txt: probe-r37-transport-warn.js (phone with draft, 7 sizes). The one block is the tab bar over Fullscreen at 390 by 640 (M85).
- caps-under-banner.txt: probe-r42-caps.js. Caption import under the banner: the note shows, Restore dismissed keeps 2 cues, accepted gives 2 cards and clears the banner, and the confirm reads "Restoring replaces 2 caption cues". The captions-only draft shows as a block alone (stored 2) and is offered on reload; in this combined run it stores nothing, as before (the boot-time banner blocks saves while it is pending).
