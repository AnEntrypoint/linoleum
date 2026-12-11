# Critic: Bringhurst (anchor), round R28

Observed:
- site/index.html 156 and 222 (queue cap at 719 px and under), 2871-2876 (closed "What the modes do"), 222 (.empty-hint .btn hidden under 719 px), 66-68 and 70 (.scroll-cue as a flex sibling, .track-row centres, .track-label), 2616 (label with "N not played"), 1892-1893 (tie phrase).
- m68-phone phone-00-empty, phone-02, phone-02b, phone-08 (390); m68-phone360 phone-02 and phone-08 (360); m68-desktop desktop-08 (1280, labels visible).
- Probe harness/r28-label-probe2.js on the phone-08 flow: lanes window 584 to 693 css at 390 and 360; Overlay 1 label top 703 (390) and 727 (360); Overlay 2 at 816 and 888.
- Results JSON: m68 phone, phone360 and desktop all end in ERROR at step 12c (".cut-note" not found); pageErrors empty.

Findings:
F1 [claim] R27 F1 resolved: the first waiting row's name and mode buttons show whole at 390 and 360 (phone-02, 360 phone-02); the legend is closed at scroll end (phone-02b).
F2 [claim] R27 F2 resolved: line 222 hides the stage button; phone-00-empty shows Next and the readout clear.
F3 [praise] Overlay copies are muted (02y, b and c true); exports land within 0.1 s at 390, 360 and 1280.
F4 [defect, blocking] The phone Tracks view leaves lanes unnamed. Labels centre in 113 to 161 px rows (line 68), below the lanes window (ends 693): Overlay 1 sits at 703 or 727, Overlay 2 at 816 or 888. The "N not played" note is in the same label, so it is hidden at rest too. The R27 Aristotle F6, deferred in M58 as unexplained, is this layout.
F5 [claim] R27 F4 tie: the deferral ("no render ties") does not justify it; line 1892 names only the first tied scene. Non-blocking.
F6 [claim] R27 F5 sound cue: deferral accepted as an owner choice.
F7 [claim] R27 F6 left-out render: no disposition, no render. Open, non-blocking.
F8 [claim] R27 F7: the withdrawal is honest. The 30000 figure appears only in DESIGN-LOG; audit-report.json line 148 names 30720. Non-blocking.
F9 [claim] R27 F8: M58 is silent. No valid not-played render exists, so none is cited. Open, non-blocking.
F10 [defect] Non-blocking: all three runs stop at step 12c, so no cut-tag check ran on this build at any width. The desktop load run (m66) is the only tag evidence; phone tags are unmeasured.

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: align the track label to the top of its row (align-items:flex-start on .track-row, or align-self on .track-label), so "Overlay 1", "Overlay 2" and "N not played" show in the first lanes window at 390 and 360 px. Recapture phone-08 at both widths.
- F5: name every tied scene in the status line.
- F6, F7, F9: capture a left-out Main scene and a valid not-played chip at 390 px.
- F8: name the 30000-byte source, or restore the text if the 30720 guide applies.
- F10: let the cut-tag step accept zero tags, then rerun the 390, 360 and desktop builds.
