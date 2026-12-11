# Critic: Debord, round R32

Observed:
- site/index.html:54 (.monitor flex 0 0 32vh), :193 (scenes monitor flex 0 0 auto), :223 (719 px block: body scrolls, workspace flex none, preview-stage min-height 180px, pane-scenes clamp(220px, 100vh - 430px, 320px), pane-lanes 260px, tabbar sticky bottom 0).
- AGENTS.md:95 (largest cut now 0.03 to 0.13 s, M50 to M61).
- design-panel/evidence/M62/probe-results.json: phone31.844_scroll_css; p31b.stack640 (preview 483 to 702, pane 170 px); p31c.stack640 (533 to 752, pane 220 px); p31final.stack640 (633 to 852, pane 320 px, tabbar 583 to 640); phone31b.rest640css.
- r0/m94-phone-final/phone-results.json and r0/m95-phone360-final/phone-results.json: steps 03, 04, 08, 12b (offRightCount 1), 12g (cards []), last entry ERROR (.cut-note wait).
- PNGs: r0/m94-phone-final/phone-03-stack-after-split.png, phone-08-overlay-tracks-b-c.png, phone-12b-export-scenes.png, phone-02b-queue-scrolled.png; r0/m95-phone360-final/phone-03-stack-after-split.png, phone-08-overlay-tracks-b-c.png; r0/m80-phone-load-final/phone-12h-tagged-card.png; r0/m83-640/stack/w390-stack-with-waiting.png (pre-fix 640).

Findings:
F1 [praise] R31 F4 holds at 844 and 360. The stage keeps 180 px minimum (index.html:223); the final render m94 phone-03 shows the picture from y 633 to 787, above the sticky bar (154 px visible). Same in m95 phone-03 at 360 (preview h 320).
F2 [praise] The sticky tab bar holds (probe 844_scroll_css tabbar 787 to 844). At 390 and 360 the Tracks tab shows the Overlay 1 "silent" label whole, with the transport at rest (m94 phone-08, m95 phone-08).
F3 [defect] Blocking. The 640 px preview claim is not reproduced by the final file. The M62 record cites p31c (preview 533 to 752, about 50 px above the bar at 583). The same JSON holds p31b (pane 170 px) and p31final (preview 633 to 852, pane 320 px). With clamp(220px, 100vh - 430px, 320px), a 640 px viewport gives 220 px, so only p31c matches the CSS. In p31final the preview starts under the sticky bar, so no picture shows at rest. No final-build 640 render exists; r0/m83-640 is pre-fix. R31 F5 is therefore unverified. Re-measure at 640 on the final build, save the render, and reconcile the three rows.
F4 [claim] Non-blocking. On the Scenes tab at 844 and 360 the Prev/Play/Next row sits at 852 to 969 (phone31.844_scroll_css transport), under the sticky bar at 787 to 844. It is not reachable at rest (m94 phone-03). The M62 dispositions do not list it; add it as an accepted trade or a cue.
F5 [claim] Non-blocking. R31 F1 (post-export tagged card, "Planned cut 0.13 s") rests on m80 phone-12h, a loaded run from before the M62 CSS. The final unloaded runs never reach it: step 12g cards is [] and the last entry is ERROR ".cut-note" (m94 and m95 phone-results.json). The M62 log's "24 steps, zero page errors" counts that aborted step. Say so in the log.
F6 [claim] Non-blocking. The scene-list "More below" deferral cites "no room at 640 px". At 844 the pane is now 320 px and the list spans 453 to 633 (phone31.844_scroll_css stackList), so the stated reason covers only 640 px. Reconsider the cue at 844.
F7 [claim] Non-blocking, deferred with reason. "Remove le" is still clipped with no cue (offRightCount 1 on steps 03 to 12b; m94 phone-03, phone-12b). The M62 deferral stands, but the render confirms it.
F8 [claim] Non-blocking, unchanged. R31 F9 (Overlay 2 row height at 360) is still unmeasured. m95 phone-08 cuts the Overlay 2 row at the tab bar (about y 770 to 787), so no bc-row height exists.
F9 [praise] R31 F6 holds. AGENTS.md:95 now gives the largest cut as 0.03 to 0.13 s (M50 to M61).
