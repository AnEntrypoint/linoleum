# Critic: Bringhurst, round R29

Observed:
- Evidence base: /config/tmp/claude-1000/s/584290413727/scratchpad/r0 (paths below are relative to it).
- Renders of 0177315: m71-phone/phone-08-overlay-tracks-b-c.png, m71-phone360/phone-08-overlay-tracks-b-c.png, m71-desktop/desktop-08-overlay-tracks-b-c.png; crops m71-probe/w390-tracks-lanes.png and w360-tracks-lanes.png; m71-phone/phone-02-import-second-dropped-while-modal-open.png, phone-02b-queue-scrolled.png, m71-probe/w360-queue-end.png, m71-phone/phone-00-empty.png.
- m71-phone/phone-results.json and m71-phone360/phone-results.json: steps 02x (cueTop 503, rowsUnderCue 2), 02y (b, c true), 08 (trackRows), 12c (n 0). Both runs end ERROR at ".cut-note".
- m71-desktop/desktop-results.json: 02y, 12c, same ERROR.
- m70-phone-load/phone-results.json 12c n 2; m70-phone360-load/phone-results.json 12c n 0.
- site/index.html:70 (.track-label), 159 (data-above cue), 213 (.filter-input 118 px), 223 (phone 140 px, queue max 186 px), 1893-1895 (tie phrase), 2618 (overlay label), 2971-2972 (muted).

Findings:
F1 [praise] Overlay copies stay muted at every width: step 02y b and c true in all three m71 runs; index.html:2971-2972.
F2 [praise] The empty-stage button is hidden under 719 px: m71-phone/phone-00-empty.png has no stage button, and Choose files remains in the header; index.html:223.
F3 [praise] The queue cue works at scroll end: step 02x moreAttr 1; m71-phone/phone-02b-queue-scrolled.png shows "More above ↑". The 41-character name wraps inside the 70 px status bar at 360 without clipping (m71-probe/w360-queue-end.png). The phone filter reads "Filter scenes…" in full (phone-02).
F4 [defect] Blocking. R28 F4 is only partly fixed. Overlay 1's name now shows, but its second line "silent" is sliced at the lanes window's bottom edge (window ends near 693 css). M59's own figures put the label at 659 to 701 px, so 8 px fall outside the window, contrary to its claim "inside the first lanes window". The same cut shows at 360 (m71-phone360/phone-08-overlay-tracks-b-c.png; m71-probe/w360-tracks-lanes.png). The word M59 added is unreadable on phones.
F5 [claim] Overlay 2 is still below the first window at rest at both widths (phone-08 shows "More below ↓" and no Overlay 2). M59 defers this to the owner. No m71 run renders the "not played" note, so R28's requested render is still absent.
F6 [defect] At 360, each overlay row is 161 px against 113 px at 390 (step 08 trackRows [64,161,161] vs [64,113,113]). The overlay lanes are 48 px taller at the narrower width, and this is not explained in M59.
F7 [defect] The desktop filter placeholder truncates: the input is 118 px (index.html:213) and m71-desktop/desktop-08-overlay-tracks-b-c.png shows "Filter scene" cut at the field edge. M59's placeholder fix covers phones only.
F8 [defect] The phone queue's first-row buttons still lose their bottom edge under the "More below ↓" cue at rest (phone-02 and m71-phone360/phone-02; step 02x cueTop 503, firstRowTop 432). Deferred in M59; non-blocking, but visible in the render.
F9 [claim] Cut tags at 360 px are still unmeasured (R28 F10). m70-phone360-load 12c n 0 with no shortened scene; both m71 runs also have no shortened scene. At 390 under load, tags appear (m70-phone-load 12c n 2; phone-12h-tagged-card.png shows "Planned cut 0.04 s").
F10 [claim] The tie status (R28 F5) names every tied scene in code (index.html:1893-1895), but no m71 render has a tie, so the two-line fit is not checked on this build. The left-out render (R28 F6) is also absent.

Verdict: OBJECT. Blocking: F4.

Requested change:
- F4: give the second line room inside the window (raise the label or the lanes window padding), then recapture phone-08 at 390 and 360 and check "silent" whole.
- F5, F9: take the Overlay 2 placement and the 360 cut tags to the owner or render them.
- F7, F8: fix the desktop placeholder width; state the phone queue cue deferral on the render.
