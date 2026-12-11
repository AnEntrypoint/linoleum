# Critic: Cairo, round R29

Verdict: OBJECT. Blocking: F2, F3, F5.

Observed:
- site/index.html:1893-1895 (tie list, no cap), :149 (.status clamp, 2 lines), :70 and :2618 (Overlay label, "silent" note), :156 and :223 (queue cap, 186 px on phones), :159 (More above), :2971-2972 (B and C muted attribute).
- Probe scratchpad/r29/tie29.js run on file:///config/linoleum/site/index.html, Chromium at 2x: TIE29 output for 360 and 390 px.
- Renders: scratchpad/r0/m71-phone/phone-02-import-second-dropped-while-modal-open.png and m71-phone360 (same name); m71-phone/phone-02b-queue-scrolled.png; m71-phone/phone-08-overlay-tracks-b-c.png and m71-phone360 (same name); design-panel/evidence/M59/w390-tracks-lanes-overlay1-silent.png; scratchpad/r0/m70-phone-load/phone-12h-tagged-card.png.
- Results: scratchpad/r0/m71-desktop/desktop-results.json, m71-phone/phone-results.json, m71-phone360/phone-results.json (steps 02x, 12, 12c, ERROR).

Findings:
F1 [praise] The tie status fits two lines for two to five tied scenes at 360 and 390 px (TIE29: lines 2, scrollHeight 34 equal to clientHeight 34, for "one" to "five"). index.html:1894 names each tied scene, so the R28 F4 wrap holds at these counts.

F2 [defect] Blocking. The fix fails for six or more. At 360 px "scenes 1, 2, 3, 4, 5, 6" takes 3 lines (scrollHeight 50 against 34) and is clipped by index.html:149. At 390 px twelve ties clip too. DESIGN-LOG M59 says "scenes 6, 9, 11 or more" fits, and AGENTS.md:95 says "the status lists all tied scenes". Both are false. Fix: cap the list (say, three scenes and "N more") and measure six ties at 360 px.

F3 [defect] Blocking. The "silent" note of the Overlay 1 label is cut by the lanes window's lower edge at 390 and 360 px: phone-08 PNGs above, and evidence/M59/w390-tracks-lanes-overlay1-silent.png show the word half-hidden above the "More below" band. M59's "label 659 to 701 px, inside the first lanes window (584 to 693)" is false for the bottom 8 px. AGENTS.md:27 repeats the claim. See index.html:70 and :2618.

F4 [defect] The first queue row at rest is clipped by the "More below" cue. results 02x: cueTop 503, firstRowTop 432 at 390 px. In phone-02 PNGs at 390 and 360 the "As is" and "Split" buttons are cut flat along the cue. AGENTS.md:96 says the cap makes "a row and its buttons fit", which this render contradicts. M59 deferred it to the owner; not blocking, but the AGENTS sentence must change or the cap must.

F5 [defect] Blocking. The R28 request for a planned-cut run at 390 and 360 px is unmet. The m71 exports had no shortened scene (status "File is 0:33.67 long; the edit is 0:33.75, within 0.1 s."), so step 12c reads n 0 and each run ends with ERROR on ".cut-note" (desktop, phone and phone360 results). The only 390 px tag evidence is older: m70-phone-load step 12c n 2, and phone-12h-tagged-card.png shows "Planned cut 0.04 s" legible. m70-phone360-load also ERRORs at 12c. The 360 px tag path is unmeasured on 0177315.

F6 [claim] Export band: phone 12-export-done reads 33.67 s file against 33.75 s edit, -0.08 s, with no scene shortened. That is outside the phone band in M59 (-0.048 to -0.018) and the combined band in AGENTS.md:95 (-0.060 to -0.018). Single run; desktop (-0.03) and 360 (-0.04) fall inside. Rerun before the band is repeated.

F7 [claim] DESIGN-LOG.md:1996 (M55) still calls the export gain "the single switch" for overlay sound. B and C preview is muted by attribute (index.html:2971-2972), so changing export gain alone would not unmute preview. M59 does not retract it.

F8 [praise] "More above ↑" shows at scroll end (phone-02b PNGs, 390 and 360; index.html:159), and "Filter scenes…" reads in full at 360 and 390 (index.html:223). pageErrors is empty in all three results files.
