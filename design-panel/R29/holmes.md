# Critic: Holmes, round R29

Observed:
- site/index.html:149 (.status, two-line clamp), :1893-1895 (tie list, no cap), :350 (cut-note), :159 (More above), :223 (filter at 719 px and under), :2948 (filter placeholder), :65, :70, :2618 (lanes window, track label, "silent" span), :2971-2972 (B and C muted).
- Renders: m71-desktop, m71-phone, m71-phone360 (desktop-results.json, phone-results.json; steps 02x, 02y, 02b, 12, 12c, ERROR); m71-probe/w360-queue-end.png, w390-tracks-lanes.png, w360-tracks-lanes.png; m71-phone/phone-08 and m71-phone360/phone-08; m71-desktop/desktop-02; evidence/M59 (two captures).
- Tie probe (Chromium, status CSS from :149, widths 336 and 366): scratchpad/r29/probe-status.html and probe-ties.html.

Findings:
F1 [praise] The filter placeholder reads "Filter scenes…" in full at 390 and 360 (m71-phone/phone-02b-queue-scrolled.png; m71-phone360/phone-02b-queue-scrolled.png). R28 F5 holds at phone widths.
F2 [praise] "More above ↑" shows at the top of the queue at scroll end, at both widths (phone-02b PNGs; :159). Overlay copies are muted: 02y b and c true in both result files.
F3 [praise] Export lengths hold: desktop 33.16 s against 33.19 s, phone 390 33.67 against 33.75, phone 360 33.71 against 33.75, each "within 0.1 s". pageErrors is empty in all three runs.
F4 [defect] Blocking. The R28 F4 fix is partial. :1893-1895 lists every tied scene with no cap, and :149 clamps to two lines. The probe (probe-ties.html, same CSS): at 336 px (360 phone) four tied scenes fit and five clip to three lines; at 366 px (390 phone) nine fit and ten clip. AGENTS.md (exportVideo bullet) says M61 renders shorten 2 to 5 scenes, so a five-way tie is reachable at 360. DESIGN-LOG.md:2067 says "scenes 6, 9, 11 or more", but the measurement (probe-tie28.js) covered two to four tied scenes. Requested: cap the list (for example "scenes 6, 9 and 3 more") or measure ten ties at 336 and 366 px and fix what clips.
F5 [claim] No render shows the tie phrase. No M71 export shortened a scene: the export status has no tie clause (phone-results.json, step 12-export-done), and step 12c returns n 0 then ERROR ".cut-note" at all three widths. R28 F2 (phone 360 cut tags under load) stays OPEN, and the R28 F4 check rests on the probe alone.
F6 [defect] The desktop filter placeholder is cut to "Filter scene" at 1280 (m71-desktop/desktop-02-import-second-dropped-while-modal-open.png; :2948 in the 280 px pane). R28 F5 was fixed at phone widths only. Non-blocking.
F7 [defect] Overlay 1's "silent" line is cut at the lanes window's bottom edge at 390 and 360 (m71-probe/w390-tracks-lanes.png; phone-08 PNGs at both widths). DESIGN-LOG.md:2069 puts the label at 659 to 701 px and the window at 584 to 693 px, so the label is not "inside the first lanes window" for its second line. Non-blocking; move the label up or the window down by about 10 px.
F8 [claim] On phone at rest, the "More below ↓" cue (02x: cueTop 503; first row ends at 513) covers the lower edge of the first row's buttons at 390 and 360 (phone-02 PNGs). The render matches the DEFERRED note at DESIGN-LOG.md:2071. Non-blocking.
F9 [praise] A 41-character waiting name fits two lines at 360 px, two-line status and waiting text inside the 70 px bar (m71-probe/w360-queue-end.png).

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: cap the tie list or fix the clip for five or more ties at 336 px; check with a height probe and a render of a forced tie.
- F7: keep the "silent" second line inside the lanes window at 390 and 360.
- F6: widen the desktop filter or shorten its placeholder.
