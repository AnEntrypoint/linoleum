# Critic: Aristotle, round R29

Observed:
- Scratch renders are under /config/tmp/claude-1000/s/584290413727/scratchpad/r0/. Results: m71-desktop/desktop-results.json, m71-phone/phone-results.json, m71-phone360/phone-results.json (keys: pageErrors [], step 12c "n":0, step ERROR ".cut-note" at 12h, 02x rowsUnderCue, statusText).
- Probe PNGs: m71-probe/w390-tracks-lanes.png, w360-tracks-lanes.png, w390-queue-end.png, w360-queue-end.png. Also m71-phone/phone-02-import-second-dropped-while-modal-open.png, m71-phone/phone-08-overlay-tracks-b-c.png, m71-phone360/phone-12-export-done.png, m71-desktop/desktop-08-overlay-tracks-b-c.png, m70-phone-load/phone-12h-tagged-card.png, r28-status/status-360-tie.png.
- Code: site/index.html:70, 149, 156, 159, 223, 1893-1895, 2618, 2881, 2971-2972, 3019-3027. Record: AGENTS.md:27, 95, 96; DESIGN-LOG.md:1955; audit-report.json:148.

Findings:
F1 [praise] R27 mute holds: 02y-overlay-muted reports b:true, c:true; index.html:2971-2972 muted={true}.
F2 [praise] More-above cue holds: w390-queue-end.png, w360-queue-end.png and desktop-02b-queue-scrolled.png show it, with the 41-character name whole.
F3 [praise] Phone filter fits: "Filter scenes…" is whole at 390 and 360 px (w390-queue-end.png, w360-queue-end.png; index.html:223).
F4 [defect] Blocking. The tie status is still unrendered. All three unloaded runs end at ".cut-note" with n:0 at 12c, so no tied status or tagged card is seen. The only tie render is r28-status/status-360-tie.png, which shows the old "(tie: scene N)" wording cut to "(tie: scen...". The probe M59 cites, probe-tie28.js, is not on disk; r28/ holds probe-tie.js and probe-tie2.js, which use the old wording. R28 F3 is unresolved.
F5 [claim] Tie-length risk, estimated not measured: at 360 px a status line holds about 58 to 60 characters (r28-status/status-360-tie.png; .status clamps to two lines, index.html:149). The new sentence is 116 to 119 characters for two to four ties and 123 for five by character count, so five or more tied scenes will likely lose the tail. Non-blocking.
F6 [defect] Blocking. The overlay label fails its own claim. M59 places Overlay 1 at 659 to 701 px "inside" the lanes window of 584 to 693 px; its bottom is 8 px past the window. "silent" is cut at the window edge in w390-tracks-lanes.png, w360-tracks-lanes.png, phone-08-overlay-tracks-b-c.png and phone360 phone-12-export-done.png. Desktop shows it whole (desktop-08). AGENTS.md:27 repeats the claim.
F7 [defect] Non-blocking. At rest, the first queue row's buttons (As is, Split, Split + speech, Remove) lose about 10 px under the scroller edge at 390 and 360 px (phone-02 PNGs; crop r29-rest-queue.png). The queue box is 171 px, below the 186 px cap (index.html:223), so the cap never applies. AGENTS.md:96 says "a row and its buttons fit", which the render contradicts. This is R28 Mace F4, still present.
F8 [defect] Non-blocking, under load only. m70-phone-load/phone-12h-tagged-card.png shows the clipped "Waiting files (1): choose how to add" summary and a "More above" fragment above the planned-cut card (crop r29-h12-strip.png). The unloaded runs never reach this step.
F9 [claim] The export band is not settled. AGENTS.md:95 gives -0.060 to -0.018 s. m71-phone phone-results 12-export-done gives file 33.67 against edit 33.75 (-0.08 s, shown as "within 0.1 s"); desktop -0.03 and phone360 -0.04. One run outside the band; restate only after ten or more runs. Non-blocking.
F10 [claim] Under load, m70-phone-load gives 12c n:2 and the card at 12h, so the tag works at 390 px; m70-phone360-load shortens nothing (n:0), so 360 px stays open.
F11 [claim] The 30000-byte limit remains unresolved. DESIGN-LOG.md:1955 says "Kept at 30000 until the owner names it"; audit-report.json:148 names 30720; AGENTS.md is 29969 bytes. Blocking, as R28 F4, until the owner rules.

Verdict: OBJECT. Blocking: F4, F6, F11.
Requested change:
1. Render a forced tie unloaded at 360 and 390 px, make the .cut-note step conditional, and keep the probe on disk.
2. Bring the Overlay 1 label fully into the first lanes window at 390 and 360 px, or raise the window, then correct AGENTS.md:27.
3. Correct AGENTS.md:96 to match the clipped row, or fix the clip.
4. Owner: name the source of 30000 or adopt 30720.
