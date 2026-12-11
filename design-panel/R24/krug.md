# Critic: Krug (anchor), round R24

Observed:
- m55-phone-24: phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b; phone-results.json.
- m55-phone360-24: phone-12-export-done.png, phone-02.
- m55-desktop-24: desktop-08, desktop-12.
- site/index.html: 892-911 copySceneToTrack; 954-986 syncTracksBC; 1535-1540 export B/C audio at gain 1; 1603-1609 gains into audioDest; 2369-2372 mainVideo and trackVideoB/C, unmuted; 2422-2441 drawOverlayCanvas.

Findings:
F1 [praise] R23 F1, F2, F5 and F7 hold or resolve: whole status lines at 390 and 360, "More below" cues, chip number 6 px clear of the 0 s playhead, 360 status and card tag rendered (phone-12, phone360-12, phone-08, phone-12b, desktop-08).
F2 [defect, blocking] Overlay B/C repeats Main and doubles its sound. copySceneToTrack copies source, times, trim and fit, so each overlay frame equals the Main frame under it. B/C play unmuted in preview (973-983) and export (1540), summed into the same destination (1609): +6 dB, with echo up to 0.3 s. Not rendered; the code path is certain. The M52 OVERRULE on R23 F8 rests on canvas alpha, which cannot show that an overlay does anything.
F3 [defect, non-blocking] The cut-floor OVERRULE holds only in part. Sub-frame cuts (under 0.033 s at 30 fps) sit inside the export spread (-0.079 to -0.017 s), so "Shortened 0.01 s" and "9 shortened" overstate precision.
F4 [claim] Status names scene 4 (phone-12b); the only tagged card captured is Scene 3.
F5 [defect, non-blocking] Queue cue is translucent, so row edges show through (phone-02); at 360 "Add all as" text is cut (phone360-02).
F6 [claim] R23 F6 unrendered: no capture shows the queue's file rows scrolled into view.
F7 [defect, non-blocking] Overlay-only edits clear Main cut tags (phone-13b) though Main cuts did not change.
Dispositions: ADAPT accepted; the 5 s OVERRULE accepted (overlapsOnA); DEFERRED concurrent band and carryOverrun accepted as owner items.

Verdict: OBJECT (blocking: F2).

Requested change:
1. Mute trackVideoB/C in preview and set the B/C gain to 0 in export, or give overlay clips a picture or sound Main does not repeat.
2. Re-export with one overlay and compare the overlap with the same span without it; expect 0 dB difference.
3. Say on the chip or lane that a copy repeats Main, or drop the claim that overlay draw is shown.
4. Count and tag only cuts of at least one frame (0.033 s); capture scene 4's card at 390 and confirm the status number.
