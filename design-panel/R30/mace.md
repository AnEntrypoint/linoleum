# Critic: Mace, round R30

Observed:
- Loaded runs, read from results JSON: m73-phone360-load/phone-results.json and m74-phone-load/phone-results.json (30 results each, pageErrors 0, downloaded linear-edit.webm 33.722476 s and 33.721910 s).
- Renders: m74-phone-load/phone-02-import-second-dropped-while-modal-open.png, phone-08-overlay-tracks-b-c.png, phone-12-export-done.png, phone-12h-tagged-card.png; m73-phone360-load/phone-08-overlay-tracks-b-c.png; evidence/M60/w390-tracks-lanes-label-fixed.png, w360-tagged-card-load.png; m75-desktop-filter/w1280-queue-end.png.
- Code: site/index.html:63 and :2985 (level meter), :70 (.track-label, no padding), :89 (.timeline-bc 44 px), :159 (More above), :213 and :223 (filter 140 px; queue flex 0 0 auto under 719 px), :1893-1895 (tie text), :2618 (silent label). AGENTS.md:27 and :95.

Findings:
F1 [praise] R29 F3, the blocking item, holds. The Overlay 1 "silent" line renders whole at 390 px (evidence/M60/w390-tracks-lanes-label-fixed.png; m74 phone-08) and at 360 px (m73 phone-08). Padding removal at index.html:70.
F2 [praise] R29 F6 holds. With two files at rest, row 1 is whole and the cue sits below the scroller: 02x cueTop 518, firstRowTop 432, rowsUnderCue 1 (the second row). Same at 360 (m73 02x). See m74 phone-02.
F3 [praise] R29 F9 is closed at 390 px. m74 12-export-done status reads "largest planned cut 0.08 s on scenes 5 and 6." and fits two lines (phone-12-export-done.png). The 360 px tie phrase is not rendered (m73 reads "on scene 4"); its two-line fit rests on harness/probe-tie29.js, and no probe output is on disk. [claim] Non-blocking.
F4 [praise] Cut tags measured under load at both widths: 12c n 7 (m73) and n 8 (m74), 12y and 13x unchanged, 12h tagged card (phone-12h-tagged-card.png, "Planned cut 0.06 s"), 30 steps, zero page errors. Deviations from the 33.75 s status are -0.0275 s (360) and -0.028 s (390), inside the band.
F5 [praise] Desktop filter placeholder reads "Filter scenes..." whole at 1280 px (m75 w1280-queue-end.png; index.html:213).
F6 [defect] Overlay 1 bar is clipped at rest. The bar is 44 px (index.html:89); the label top is 659 px and the lanes window ends at 693 px (DESIGN-LOG M60, ADAPT 1), so about 10 px of the bar sits under the scroll edge. The bar's lower edge is missing in m74 phone-08 and m73 phone-08. Text stays readable. Non-blocking.
F7 [defect] AGENTS.md:95 contradicts itself: it says "Twenty exports lie between -0.060 and -0.018 s" and then "M71 phone gave -0.077 s". The band was not restated (DESIGN-LOG M60, R29 F8 still open). Non-blocking; restate the band over the 21 runs or name the excluded run and why.
F8 [defect] The idle level meter is still an empty bordered box beside Fullscreen (index.html:2985; m74 phone-02, phone-12h; m75). R29 F7 was deferred as an owner decision. Non-blocking.
F9 [defect] Overlay 2 is absent from the resting phone Tracks view while the status reads "Copied to Overlay 2 as clip 1" (m74 phone-08; m73 phone-08). R29 F4, owner item. Non-blocking.
F10 [defect] The tagged card's time line is clipped at the scroller top in phone-12h-tagged-card.png and evidence/M60/w360-tagged-card-load.png. index.html:1898 uses scrollIntoView block "nearest", which puts the card's top at the edge. Minor.
F11 [claim] index.html:223 sets flex 0 0 auto on the queue, so it no longer shrinks. Every phone measurement is at 844 px tall (m73 and m74 "h": 844). Shorter phones are untested, and the fixed 186 px queue could squeeze the lanes or stage there. Non-blocking until measured.

Verdict: ACCEPT. Blocking: none. Non-blocking: F6, F7, F8, F9, F10, F11.
