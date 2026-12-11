# Critic: Holmes (anchor), round R24

Observed:
- Phone 390 (m55-phone-24): phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b. Desktop (m55-desktop-24): desktop-08, desktop-12. 360 (m55-phone360-24): phone-02, phone-12.
- site/index.html:954 syncTracksBC, :1588-1609 export audio, :2030 overlapsOnA, :2371 trackVideoB (no muted attribute), :1757 largest-cut status.
- DESIGN-LOG.md, M52 record.

Findings:
F1 [praise] R23 F4 and F5 resolved: the status fits without the file name, chip numbers clear the playhead, and the queue cue shows at 390 and 360.
F2 [defect] Blocking. Overlay audio doubles: export routes B and C at gain 1 into the same mix (:1588, :1609); preview plays trackVideoB unmuted (:2371). Overlaps sum one source's audio (+6 dB) or echo it by up to 0.3 s. Unmeasured.
F3 [defect] Blocking. R23 F6 OVERRULE: the reason holds. overlapsOnA (:2030) plays clips only over same-source Main scenes, so the overlay frame equals track A's, and all assets are 16:9. Overlays change no picture but fit; the probe shows the code runs, not that overlays add anything.
F4 [praise] R23 F7 DEFERRED, accepted: status text only.
F5 [claim] M52's phone figure of -0.072 s is -0.025 s (33.325 against 33.35).
F6 [claim] Non-blocking: at two decimals the largest cut is indistinguishable (0.08 s on Scene 3 and scene 4).
F7 [defect] Non-blocking: nine of ten cards carry a cut tag per export (phone-12b); noise until F56 is ruled.
F8 [claim] Non-blocking: at 390 the cue covers the second file's mode buttons; at 360 "Add all as" is cut mid-glyph.

Verdict: OBJECT (blocking: F2, F3). R24 is not quiet.

Requested change:
- F2: mute trackVideoB and trackVideoC in preview and keep them out of the export mix. Then measure export mean volume over an overlap against the same span with no overlay.
- F3: owner rules whether an overlay may show a different source. If yes, lift the same-source rule and capture one. If no, label overlays as a fit layer in the UI.
- F5: correct M52 to -0.025 s.
- F6 to F8: optional.
