# Critic: Bringhurst (anchor), round R27

Observed:
- m65-phone/phone-00-empty, phone-01, phone-02; m65-phone360/phone-02 (390 and 360 px); m65-desktop/desktop-02; m65-phone/phone-08, phone-12b; results JSON (pageErrors empty).
- m65-probe/lanes-390-not-played.png (empty stack); design-panel/evidence/M57 (rows-first, scrolled-end, not-played, 41-character status).
- site/index.html 340, 300, 1669, 1890-1891, 2964-2966.

Findings:
F1 [defect, blocking] R26 F1 does not hold on this build. At 390 px with one file waiting, the As is and Split labels are cut by the More-below band (phone-01). With two files the first name is a 12 px sliver and its buttons sit under the band (phone-02; 360 phone-02). Upstream's Help, Save and Open rows pushed the queue down; the M57 rows-first capture predates them.
F2 [defect, blocking] The empty-stage "Choose files" button (line 2966) covers the Next button and the 0:00.0 readout at 390 and 360 px (phone-00-empty, phone-01). Desktop is clear.
F3 [praise] Overlay copies are muted in preview (2964-2965) and at export gain 0 (1669); step 02y reads muted at all widths. Export length is within 0.1 s at 1280, 390 and 360 px. Zero overflow and zero undersized targets in every step.
F4 [claim] The tie phrase was shortened by width only. Line 1890 still names one tie, so a three-way tie names one other scene. No run shortened a scene, so no largest-cut render exists. Non-blocking.
F5 [claim] R26 F5 (sound toggle) is DEFERRED as "silent by default; the gain line is the switch". Accepted as an owner deferral. Non-blocking.
F6 [claim] R26 F6 (left-out render) has no M57 disposition and no render. Open. Non-blocking.
F7 [claim] R26 F7 (30000-byte limit) is DECLINED as "the user's standing instructions". No CLAUDE.md or repo file states it, so the reason does not hold. Non-blocking.
F8 [claim] The m65-probe lanes capture is an empty stack, not the not-played chip. Not-played evidence rests on M57, which predates this header. Non-blocking.

Verdict: OBJECT. Blocking: F1 (queue clipping at phone widths; R26 F1 regressed) and F2 (empty-stage CTA over the transport).

Requested change:
- F1: compact the phone header, or move Help, Save and Open below the queue, so the first waiting row and its buttons clear the band at 390 and 360 px. Recapture phone-01 and phone-02 on this build, and keep the last file's name visible at scroll end.
- F2: keep the empty-stage CTA inside the stage, or hide it while the queue is open. Recapture phone-00 at 390 and 360 with Next and the readout clear.
- F4, F6: render a three-way tie and a left-out Main scene, and name every tied scene.
- F7: name the source of the 30000-byte limit, or drop the reason.
