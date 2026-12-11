# Critic: Shklovsky, round R32

Observed:
- /config/linoleum/site/index.html:193 (scenes monitor now auto; no 18vh rule left), :223 (719-px block: body scrolls, pane-scenes clamp(220px, 100vh - 430px, 320px), pane-lanes 260px, tabbar sticky at bottom 0), :1898 (scrollIntoView block "start").
- Final-build runs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-results.json (390 px) and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-results.json (360 px); steps 03, 05, 08, 12b; keys m.rects.mainVideo, m.trackRows, m.preview, m.transport, m.status.
- PNG: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-08-overlay-tracks-b-c.png; .../m94-phone-final/phone-12b-export-scenes.png; .../m95-phone360-final/phone-08-overlay-tracks-b-c.png; .../m95-phone360-final/phone-12b-export-scenes.png.
- Probes: /config/linoleum/design-panel/evidence/M62/probe-results.json keys p31b.stack640, p31c.stack640, p31final.stack640, phone31b.rest640css, phone31b.rest844css, phone31b.stack640css.

Findings:
F1 [praise] The Scenes-tab preview holds on the final build: mainVideo 390x219 at y 633 (m94 steps 03, 12b) and 360x203 (m95 step 12b). R31 F5 (62x35) is closed. The frame shows above the sticky bar in m94 phone-12b-export-scenes.png.

F2 [defect] Blocking. The 640-px evidence conflicts. The CSS at index.html:223 gives a scene pane of 220 px at 640 tall. Three probes at vh 640 disagree. p31c.stack640: pane 313-533 (220 px), preview 533-752, about 50 px above the tab bar at 583. This matches the rule and is the figure M62 cites. p31b.stack640: pane 170 px, below the clamp minimum. p31final.stack640, labelled final: pane 313-633 (320 px), preview 633-852, so no preview above the tab bar. M62 does not mention p31final. phone31b.rest640css repeats the 844 numbers exactly (label window 650-909), and its 640 stack runs errored at Emulation.setDeviceMetricsOverride. S2 needs one final-build run at 390 x 640 whose numbers match the rule.

F3 [claim] Overlay 1 reads whole on the final build at 390 (m94 phone-08: label at about y 734, clear of the tab bar) and at 360 (m95 phone-08). The 640 label claim (short640.restFixed) comes from M61, before the M62 scroll change, and is not re-measured.

F4 [claim] The post-export card header shows in the unloaded final run (m94 phone-12b: "Scene 3 · kitchen.webm 0:04.0" just under the bulk bar). The largest-cut card of R30 F6 is not on disk for the final build. The m94 and m95 results end in ERROR on ".cut-note" after step 12b, so steps 12c to 12y and 12g are missing. R31 F8 (cut-note count after removing scenes) stays open. Non-blocking.

F5 [defect] The harness wait is still racy at 360. m95 step 05 was captured mid-speech: status "Finding speech in street.webm: scene 1 of 3, 0%" with 7 scenes. The 390 step 05 is final, with 9 scenes. M62 patched the import wait but not the speech wait, so the 360 step 05 PNG is not the state its name gives. Non-blocking; re-shoot.

F6 [claim] Still visible and deferred in M62 with reasons, so no change is claimed. The overlay row is 161 px at 360 against 113 px at 390 (m95 step 08 trackRows [64,161,161]), and its bc-row starts at about y 769, just above the tab bar (m95 phone-08). The bulk bar clips "Remove le" at 390 (m94 phone-12b) and "Remo" at 360 (m95 phone-12b) with no cue.

F7 [praise] The sticky tab bar (Scenes, Trim, Tracks) is visible at the bottom in every final-build tab render (m94 phone-08 and phone-12b; m95 phone-08 and phone-12b). Tab navigation is reachable at 390 and 360. On the Scenes tab the transport sits below the first screen (m94 step 03, transport y 852). That is the M62 scroll trade-off and is accepted here.

Verdict: Not quiet. One Blocking item (F2). The other findings are praise, open deferrals, or evidence hygiene.
