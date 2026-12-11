# Critic: Bringhurst, round R32

Observed:
- Code: /config/linoleum/site/index.html:55, :73, :76-79, :145, :149-150, :185-197, :223 (phone rules, pane-scenes clamp), :1894-1898, :2881, :2996, :3001. /config/linoleum/AGENTS.md:95, :110.
- Probes: /config/linoleum/design-panel/evidence/M62/probe-results.json (phone31.844_base, phone31.844_scroll_css, p31c.stack640, p31final.stack640, phone31b.rest844css, phone31b.stack640css, unloaded.v390, unloaded.v360).
- Runs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-results.json (390) and m95-phone360-final/phone-results.json (360), steps 03, 08, 12b, ERROR.
- Renders: m94-phone-final/phone-03-stack-after-split.png, m94-phone-final/phone-08-overlay-tracks-b-c.png, m95-phone360-final/phone-08-overlay-tracks-b-c.png. Pre-M62: m80-phone-load-final/phone-12h-tagged-card.png, m83-640/stack/w390-stack-with-waiting.png.

Findings:
F1 [praise] The phone preview fix holds at 844. Preview 633-852 under a sticky bar at 787-844 (phone31.844_scroll_css), a 154 px visible strip against 35 px at 844_base. m94 phone-03 shows it. index.html:223 sets preview-stage min-height 180 px and the sticky tab bar.

F2 [praise] The filter placeholder reads "Filter scenes..." whole at 390 (m94 phone-03), so R30 F2 holds.

F3 [defect] The fix's cost is not counted. Base transport was 600-717 at 844, visible above the bar (844_base). Now it is 852-969 (844_scroll_css), 752-869 at 640 (p31c.stack640), and 836-953 at 360 (m95 step 12b, m.transport). On the Scenes tab Play, Prev and Next are off screen at rest at every tested height. They show on the Tracks tab (m94 step 08, transport 532-649). DESIGN-LOG says "in the scroll flow" but does not weigh the loss. Non-blocking; owner call.

F4 [defect] The 640 floor rests on rows that disagree. index.html:223 gives the scene pane clamp(220px, 100vh-430px, 320px), so 220 px at 640. p31c.stack640 agrees (pane 313-533, preview 533-752, bar 583-640). p31final.stack640 reports pane 313-633 and preview 633-852, which is the 844 layout. phone31b.stack640css errored (Emulation.setDeviceMetricsOverride). No M62 render exists at 640; the only 640 render, m83-640, predates M62. Non-blocking, but re-shoot at 640 before PASS is restated.

F5 [defect] The final-build runs never reached the post-export steps. Both phone-results.json files end in ERROR "failed to find element matching selector .cut-note" after step 12b. Steps 12c, 12x/12y and 12g have no shots. The tagged-card praise (R31 F2) rests on m80 phone-12h-tagged-card.png, from the pre-M62 build, and the overlay-remove path is unmeasured on the final build. Non-blocking.

F6 [claim] R31 F6 now has a measurement, although the record still says none exists. Overlay rows are 161 px at 360 (m95 step 08, trackRows [64,161,161]) against 113 px at 390 (m94 step 08, [64,113,113]). m95 phone-08 shows Overlay 1's controls under the sticky bar and Overlay 2 outside the 260 px window (index.html:73, :77-79). Non-blocking; size is still an owner call.

F7 [defect] Unchanged from R31: the overlay note and clip buttons are 12 px (index.html:76, :78-79) against 14 px trim and fit buttons (:141, :145). "Remove le" is still clipped at the bulk-bar edge (m94 phone-03; :223 overflow-x auto). Non-blocking; deferred.

F8 [claim] The R31 F7 geometry has changed. phone31b.rest844css (PROBE29, provenance not stated in the record) puts the lanes window at 650-909, with the Overlay 1 label at 725-759 and Overlay 2 at 838-872, both inside it. DESIGN-LOG still cites M61's 584-693 window. Non-blocking; re-measure with the M62 probe.

F9 [praise] The text fixes are in the code. Tie text is a count at three or more (index.html:1894-1895), status clamps to two lines (:149), "Waiting to be added:" is two lines (:150), the post-export card scrolls to block start (:1898), AGENTS.md:95 reads 0.13 s, and :110 carries the two-line wording.

F10 [claim] R31 F5 stands. cmp of m83-640 and m84-844 rest/w390-queue-end.png prints nothing, so they are identical, and the 640 queue image is the 844 one.

Verdict: ACCEPT WITH NOTES. Blocking: none. F3 and F4 must be answered before the 640 floor is restated.
