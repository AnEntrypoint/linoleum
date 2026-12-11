# Critic: Bringhurst, round R31

Observed:
- Code: /config/linoleum/site/index.html:55 (.preview-stage), :76-79 (.bc-note, .bc-clip wrap, 12 px buttons), :141 and :145 (14 px trim and fit buttons), :149-150 (status clamp), :223 (phone rules), :1894-1895 (tie text), :1898 (post-export scroll), :2851 (Waiting files), :2881 and :2996 (More below), :3001 (waiting line). /config/linoleum/AGENTS.md:110.
- Renders: /config/linoleum/design-panel/evidence/M61/ (w390-stack-with-waiting-fixed.png, w390-tagged-card-after-export-load.png, w390x640-stack-with-waiting-fixed.png, w390x640-tracks-lanes-fixed.png); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m80-phone-load-final/ (phone-02b, phone-08, phone-12-export-done, phone-12h-tagged-card, phone-13); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m84-844/ (rest/w390-tracks-lanes.png, rest/w390-queue-end.png); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m83-640/ (stack/w390-stack-with-waiting.png, rest/w390-queue-end.png); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m73-phone360-load/phone-08-overlay-tracks-b-c.png.
- Numbers: /config/linoleum/design-panel/evidence/M61/probe-results.json (keys fixedRestQueue390, short640, tieProbe360_390, bulkRowAndFooterHidden390); m80-phone-load-final/phone-results.json and m73-phone360-load/phone-results.json (steps 00-empty, 08, 12-export-done).

Findings:
F1 [praise] R30 F4 and F8 hold. The live 390 status fits two lines ("largest planned cut 0.13 s on scene 4.", m80 phone-results step 12-export-done). Three or more tied scenes now print a count (index.html:1894); the 360 probe shows three names need three lines and the count form two (tieProbe360_390).

F2 [praise] The post-export card header shows under the bulk bar ("Scene 4 ... Planned cut 0.13 s", m80 phone-12h-tagged-card.png). index.html:1898 uses block "start".

F3 [praise] The short-phone rule holds. At 390x640 the scene list is 160 px (short640 stackFixed, [313,613]) and both overlay labels sit inside the 259 px lanes window (short640 restFixed; w390x640-tracks-lanes-fixed.png). index.html:223.

F4 [claim] R30 F2 and F3 were not re-measured; the phone filter placeholder reads whole in w390-stack-with-waiting-fixed.png.

F5 [defect] Evidence hygiene. m83-640 rest/w390-queue-end.png is byte-identical to m84-844 rest/w390-queue-end.png (cmp exit 0, 154532 bytes) and renders 844 px tall. The 640 "first row whole" claim rests on probe numbers alone (short640 restFixed firstRow 433-514). Non-blocking; re-capture at 640.

F6 [defect] The overlay row at 360 is unmeasured on this build. Step 08 trackRows are [64,161,161] at 360 (m73) against [64,113,113] at 390 (m80). The row is a number plus four 44 px-high buttons (index.html:77-79). At 390 it spans about 245 css px (m80 phone-08), and 360 is 30 px narrower, so the wrap R30 F5 names is likely. No M61 run exists at 360. Non-blocking; measure on the final build.

F7 [defect] At 844 px tall the lanes window is 109 px (fixedRestQueue390: window 584-693). The Overlay 1 bar starts at 659, so a 36 px bar loses about 2 px (m84 rest/w390-tracks-lanes.png), not the "about 10 px" in the DESIGN-LOG item. Overlay 2 and its controls sit below the window and are reached through "More below" (index.html:2881). Non-blocking; owner item.

F8 [defect] With scenes present the preview is a 35 css px strip (w390-stack-with-waiting-fixed.png). index.html:55 (flex 1, min-height 0) gives it what the fixed 252 px pane leaves. Empty-state preview height is 152 px (m73 phone-results step 00-empty). At 390x640 the preview is gone and the transport starts below the fold (m83-640 stack/w390-stack-with-waiting.png). w390-stack-with-waiting-before.png shows the same strip, so M61 did not change it; the DESIGN-LOG does not list it. Non-blocking; owner call.

F9 [defect] At 390 the bulk bar clips "Remove left-out" to "Remove le" at the edge (w390-stack-with-waiting-fixed.png; index.html:223, overflow-x auto). The clipped word is the only scroll cue. Non-blocking.

F10 [defect] Overlay row controls and "not played" notes are 12 px (index.html:76, :78-79). The trim and fit buttons on the same screen use 14 px (index.html:141, :145). Non-blocking.

F11 [claim] R30 F7 is closed by wording. AGENTS.md:110 now says the waiting line is clamped to two lines, with no "four names". Hidden names stay in the title (index.html:3001) and the "Waiting files (N)" summary (index.html:2851).

F12 [claim] R30 F10 is unchanged. "Waiting to be added:" uses accent-ink (index.html:150) and reads as a link in w390-stack-with-waiting-fixed.png. Non-blocking.

Verdict: ACCEPT. Blocking: none. F5 to F10 are non-blocking. F6 needs a 360 measurement, and F7 and F8 need an owner decision.
