# Critic: Krug, round R32

Observed:
- site/index.html:193, :223 (monitor, transport wrap, body scroll, sticky tab bar, pane-scenes clamp, pane-lanes 260 px), :272 (default pane is scenes), :1891-1898 (export copy, tie text, block-start scroll), :2975 (transport).
- AGENTS.md:95 (largest cut 0.03 to 0.13 s).
- design-panel/evidence/M62/probe-results.json: phone31.844_scroll_css, phone31.844_base, p31c.stack640, p31final.stack640, rest640css.
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final: phone-results.json steps 03, 05, 05a, 08, 12b, ERROR.
- PNGs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-03-stack-after-split.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-08-overlay-tracks-b-c.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-12b-export-scenes.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-05-stack-two-sources-speech.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-05a-nature-waiting-in-queue.png.

Findings:
F1 [praise] R31 F5 preview adapted at 844: mainVideo is 390x219 at y 633 (m94 step 03), with 154 px above the tab bar at 787 in m94 phone-03-stack-after-split.png. Base was 35 px (probe 844_base preview [565,600]). The 360 run holds at 203 px (m95 step 03).

F2 [defect] Blocking. The R31 F5 symptom that Prev, Play and Next start at the fold is not fixed, and at 844 the M62 change moved them off screen. The Scenes tab is the default (index.html:272). At rest the transport sits at 852-969 under the 787-844 tab bar (probe 844_scroll_css transport and tabbar; m94 step 03 trans 852,969). Base had it at 600-717, visible (probe 844_base). At 640 it is at 752-869, below the fold (p31c.stack640). No Play button shows in m94 phone-03-stack-after-split.png. The M62 record calls this "in the scroll flow" and gives it no disposition. Fix: keep a transport row above the tab bar on the Scenes tab, then re-measure.

F3 [claim] The 640 floor is not verified on the final build. p31final.stack640 reports paneScenes [313,633] and preview [633,852], which is the 844 layout. index.html:223 clamp(220px, 100vh-430px, 320px) gives 220 px at 640, matching p31c.stack640 ([313,533]). No final 640 render exists, so the "about 50 px visible" figure rests on p31c.

F4 [defect] Non-blocking. On Tracks at 844 the 260 px lanes pane starts at 650 inside the body scroll. The tab bar covers 787-844, so Overlay 1's bc-row buttons are clipped at rest (m94 phone-08-overlay-tracks-b-c.png). At 640 the lanes start at 650, below the fold (rest640css, window t 650). R31 F4's "labels inside the window" holds only after scrolling.

F5 [defect] Non-blocking. R31 F6 has no disposition in M62. After export, the scrolled card's header line is cut at the top edge of the list (m94 phone-12b-export-scenes.png); index.html:1898 scrolls the card to block start.

F6 [claim] The tagged-card header (R31 F2) and the tie copy are not re-measured on the final build. m94 stops at step ERROR ('.cut-note' not found), because an unloaded export has 0 cut notes (step 12c, n 0). The tagged-card render (m80 phone-12h) predates the f5a67c6 CSS. A loaded run on the final build is needed.

F7 [defect] Non-blocking. R31 F7 is still open at 360. m95 phone-05 and phone-05a PNGs are byte-identical (md5 3eb3caac...), but step 05 reads "Finding speech ... 0%" and step 05a reads "Find speech: 3 scenes split". The 390 run has distinct files.

F8 [praise] AGENTS.md:95 now records the 0.03 to 0.13 s band (R31 F10). The tie copy at index.html:1894 names at most two scenes and counts the rest; this is code-level only, since no render shows a tie.

F9 [praise] Overlay 1's label sits in the first lanes window at 390 and 360 (m94 and m95 phone-08), so R31 F4's rest-state overlay point holds at 844.

Verdict: OBJECT. Blocking: F2.
