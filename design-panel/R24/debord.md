# Critic: Debord (anchor), round R24

Observed:
- site/index.html: 265 and 269 (captureHistoryIfChanged), 282-291 (applyHistorySnapshot), 1540, 1580, 1588, 1603-1609 (audio), 1678 (0.005 floor), 1761 (status scene index), 1953 and 2362 (card index), 2033-2037 and 2437 (overlay draws only over same-source Main), 2371-2372 (B and C not muted), 77 (bc-clip margin-left 8px), 156-158 (queue cue).
- Captures: phone-02, phone360-02, phone-08, phone-09, phone-12, phone-12b, phone-13, phone-13b, phone360-12, desktop-08, desktop-12. Results JSON: playhead right edge 100 against chip number x 106 at 390, 380 against 386 at 1280; cut-note count 0 after Remove.

Findings:
F1 [praise] R23 F1 and F2 hold: status wraps in full (phone-12, phone360-12), More-below cues and chip rows (phone-08), undo and redo name the clip (phone-09, phone-10). R23 F6 removal status resolved (phone-13).
F2 [praise] R23 F3 resolved: playhead clears the chip number by 6 px at 390 and 1280 (phone-08, desktop-08).
F3 [defect] R23 F5 partly resolved. Edit and Remove clear the tags (line 269). Undo and redo do not: restore sets restoringHistory, so line 265 returns before the clear. An export followed by Undo leaves "Shortened ... at export" on cards whose trim has reverted. From code trace, not rendered.
F4 [defect] Status and card numbers differ. Status counts enabled scenes only (1761); cards count all scenes (1953, 2362). phone-12 names scene 4 for the 0.08 s cut, while phone-12b tags Scene 3 with 0.08 s. A left-out scene or a tie explains it; the capture does not say which.
F5 [defect, blocking] Overlay audio is summed with Main audio. B and C are unmuted in preview and export and feed the destination at gain 1. An overlay plays only over same-source Main at the same time, so two copies of one track sum over every overlay span. No audio was measured.
F6 [claim] M52 OVERRULE on the monitor (item 4) holds: all three assets are 640 by 360, and overlays draw only over their own source. The overlay's frame therefore equals the Main frame. Record that.
F7 [claim] M52 errors: the floor drops any cut under 0.005 s, not only exact zeros (1678). The phone figure of -0.072 s does not follow from 33.325 against 33.35, which is -0.025 s.
F8 [defect, minor] phone360-02: the queue cue clips the last description line, and the Add all as row shows as half glyphs.

Verdict: OBJECT. Blocking: F5.

Requested change: (1) Mute overlay audio in preview and export, or measure the summed level over an overlay span and record it. (2) Clear exportCuts on the undo and redo path. (3) Number the status scene by the card numbering. (4) Correct the M52 floor wording and the phone seconds figure. F8 is non-blocking.