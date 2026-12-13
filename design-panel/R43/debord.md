# Critic: Debord, round R43

Observed:
- HEAD c2ae546, tree clean. Served app http://127.0.0.1:8767/site/index.html. Read-only puppeteer probes; outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/:
- geo.txt (probe-r43-geo.js) reproduces M91's geo-after.txt exactly at HEAD.
- band.txt (probe-r39-band.js); seg.txt (probe-r43-seg.js); draft.txt (probe-r43-draft.js).
- final-desk.txt, final-phone-clean.txt, final-phone-banner.txt, final-caps.txt (probe-debord-r43.js: 60 controls per size, elementFromPoint at rest, clipped by overflow ancestors, and after scrolling).
- final-rect.txt (rect-debord.js); outhandle-debord.js output in the session (trim handle hit points at 1280x850).
- Shots: /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/bandB.png (1280x850), /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/p.png.tracks.png (390x640 Tracks), /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/t390x844.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/s320x568.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r43/debord/d1150x600.png.
- Code: site/index.html:207, :214 (grids), :257-260 (stage caps, 300 px lanes minimum, tools mask at 720 to 1199).

Findings:
F1 [praise] R42 F1 and F2 hold. Lanes pane is 300 px at 720 to 1099 (band.txt). reachFail is empty at every size in final-desk, final-phone-clean and final-phone-banner.
F2 [praise] R42 F3 ADAPT holds at HEAD. lanesH is 218 at 1100x540, 1280x540 to 923, 1440x900 and 1536x864 (final-desk.txt, geo.txt). Overlay 2 is 100% visible at 850 to 923 (geo.txt tracks). The blocking part is closed.
F3 [defect] Non-blocking. The Captions lane shows 57% at 1280x850, 1280x923 and 1440x900 (geo.txt tracks; bandB.png). M91 records 57% only as DEFERRED "in the band". Its own desktop numbers show the same residual, so M91 should name it.
F4 [defect] Non-blocking, new. Trim handles at the track ends: In handle box 952 to 996 and Out handle 1245 to 1289, track 973 to 1268 (1280x850). Hit points at rest: In x 952 to 972 hits lanes-inner, pane-trim and trim-body; Out x 1268 to 1289 hits trim-body. Usable width is about 22 px of 44, against the 44 px target in M3. Reach passes after scrollIntoView, which can scroll the overflow-hidden track.
F5 [defect] Non-blocking, new. Phone Tracks tab at rest. At 390x640 and 360x640, Zoom in, Toggle captions and Import captions sit under the tab bar (final-phone-clean.txt, restCov). p.png.tracks.png shows no lane row above the bar. At 390x760 and 390x844 the 62 px sticky status bar covers the same row (t390x844.png). M85 DEFERRED names only Fullscreen at 390x640 with a draft.
F6 [defect] Non-blocking. At 320x568 page top, Play sequence, Next and frame-back sit under the tab bar (final-phone-clean.txt). With the draft banner, all seven transport buttons are below the 568 px fold (final-rect.txt tops 657 to 813). This is M85's short-phone DEFERRED class, larger than the Fullscreen case it records.
F7 [claim] R42 F6's "390x560 with a draft: Mute and Loop covered" does not reproduce. In the banner state Mute and Loop are at y 555 to 599 in a 560 px viewport, below the fold, not under the bar; Fullscreen is the covered one (final-rect.txt; final-phone-banner.txt). Correction for the record.
F8 [praise] R42 F4 ADAPT holds. The tools mask applies at 720 to 1199. With captions loaded, tools are 500/573 at 1100 and 550/573 at 1150, Clear captions sits under the fade and is reachable after scrolling (final-caps.txt). No overflow at 1196 (596/596) or 1200 (600/600).
F9 [praise] Other M91 ADAPTs verified. Both overlay segments are absolute at 0 and 285 of a 570 px track (seg.txt). Emptying the stack clears the stored draft (storedAfterEmpty null). Overlay-only draft restore gives "Draft restored: 1 overlay clip restored". Phone banner is 81 px with reachable Restore and Discard (draft.txt).
F10 [claim] R42 F5 (CC and Captions outside the tools row at 720 to 800) is DEFERRED and not re-argued. The measurement still holds.

Stop test: met for this seat. No blocking defect at c2ae546. F3, F5 and F6 are owner-decision items; F4 is a small fix (let the handle overflow the track, or inset it so the 44 px box is whole).
