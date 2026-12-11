# Critic: Debord, round R29

Observed:
- site/index.html:70-71 (.track-label top-aligned; .track-note block), :2618 (overlay label "silent"), :159 (More above cue), :350 (Planned cut tag), :1894 (tie text), :508 (EXPORT_DRAW_INTERVAL_MS).
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m71-desktop, m71-phone, m71-phone360: desktop-results.json and phone-results.json (keys 02x-queue-cue, 02y-overlay-muted, 12-export-done, 12c-cut-notes-after-export, ERROR).
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m70-phone-load/phone-results.json, m70-phone360-load, m66-desktop-load (keys 12c, 12g-largest-card, ERROR).
- PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m71-phone/phone-02b-queue-scrolled.png, m71-phone360/phone-02b-queue-scrolled.png, m71-phone/phone-08-overlay-tracks-b-c.png, m71-phone360/phone-08-overlay-tracks-b-c.png, m71-probe/w390-tracks-lanes.png, m71-probe/w360-tracks-lanes.png, m71-probe/w390-queue-end.png, m71-probe/w360-queue-end.png, m71-desktop/desktop-08-overlay-tracks-b-c.png, m70-phone-load/phone-12h-tagged-card.png; /config/linoleum/design-panel/evidence/M59/w390-tracks-lanes-overlay1-silent.png.

Findings:
F1 [praise] The queue scroll-end cue holds at 390 and 360 px. At scroll end "More above" shows and the last row's name and buttons are in view (phone-02b PNGs above). At rest no cue shows. The filter placeholder reads in full at both widths. Floor metrics are clean: inputsUnder16, tiny, under44 and ovf are 0 on all 17 measured steps of each run; pageErrors empty.

F2 [praise] Desktop overlay labels read whole ("Overlay 1 / silent", "Overlay 2 / silent", desktop-08 PNG). Step 02y-overlay-muted reports b:true, c:true.

F3 [defect] Blocking. The phone sound cue is clipped. "silent" sits in a block span (:2618, :71) and the lanes window ends through the lower half of the word at 390 and 360 px (phone-08 PNGs, w390-tracks-lanes.png, w360-tracks-lanes.png, evidence/M59 capture). M59 places the label at 659 to 701 px "inside" a window ending at 693 px: the bottom is 8 px outside it. On phones this is the only sound cue the R28 fix provides, and it reads as a fragment.

F4 [defect] Blocking. No cut tag has been rendered on this build. In all three m71 runs no scene was shortened (12c-cut-notes-after-export n:0; exports 0:33.16 of 0:33.19, 0:33.67 of 0:33.75, 0:33.71 of 0:33.75), so the tag steps never ran and each run ends in ERROR ".cut-note" not found. R28 asked for a forced shortened scene at 390 and 360 px; none was made. Older runs show tags at 390 and desktop (m70-phone-load phone-12h-tagged-card.png: "Planned cut 0.04 s"; m66-desktop-load 12g cards), while m70-phone360-load has cards [] and the same ERROR. The 360 path remains unmeasured.

F5 [claim] The export band does not cover m71. AGENTS.md:95 and M59 state that twenty exports lie between -0.060 and -0.018 s. The m71 phone 390 export is 0:33.67 against 0:33.75 (-0.08 s; 12-export-done statusText) with no shortened scene, so the cut path does not explain it. Record it or give the exclusion.

F6 [claim] The tie text (:1894) has no render in this set. No m71 run ties, and probe-tie28.js output is not in the evidence folder. M59's "fits two lines at 360" is unverified this round.

F7 [praise] The 41-character case fits: both status lines wrap to two lines each and the last line clears the tab bar by about 10 px (w390-queue-end.png, w360-queue-end.png). Tight, not clipped.

Verdict: OBJECT. Blocking: F3, F4. R28 items 1 and 5 are partly met (F1, F2, F3). Item 4 (phone and 360 tags with a forced shortening) is not met (F4). The band (F5) is not updated. Not quiet; the quiet count stays at 0 of 2.
