# Critic: Mace, round R32

Observed:
- Code (HEAD f5a67c6): site/index.html:193 (Scenes-tab monitor is now flex 0 0 auto; R31's 18vh is gone), :223 (max-width 719 px block: body overflow auto, workspace flex none, monitor flex auto, preview-stage min-height 180 px, pane-scenes clamp(220px,calc(100vh - 430px),320px), pane-lanes 260 px, tabbar sticky). AGENTS.md:95 (largest cut 0.03 to 0.13 s); AGENTS.md is 29993 bytes.
- Final-build renders (index.html last written 22:22:39): scratchpad r0/m89-stack640/w390-stack-with-waiting.png (390 x 640), r0/m94-phone-final/phone-03-stack-after-split.png and phone-02b-queue-scrolled.png (390 x 844), r0/m95-phone360-final/phone-03-stack-after-split.png (360 x 844).
- Not final-build evidence: r0/m80-phone-load-final/phone-12h-tagged-card.png (dated 21:53, 35 px preview).
- Data: design-panel/evidence/M62/probe-results.json keys p31c.stack640, p31final.stack640, p31final.stack844, floorP31e; r0/m94-phone-final/phone-results.json and r0/m95-phone360-final/phone-results.json.

Findings:
F1 [praise] R31 F3 (blocking) is adapted and holds in the render. At 390 x 640 the preview is 219 px in flow (p31c.stack640 preview 533-752). At rest about 50 px shows above the sticky tab bar (m89 render, strip about y 532-582). No longer blocking.
F2 [praise] R31 F4 holds. At 390 x 844 the preview shows at 633-787, about 154 px, above the tab bar (m94 phone-03). Unloaded metrics give a 336 px monitor at 390 (219 px video plus 117 px transport) and 320 px at 360 (m94 and m95 results, step 03).
F3 [praise] R31 F5 holds: AGENTS.md:95 now reads 0.03 to 0.13 s, and the 29993-byte figure matches.
F4 [defect] Non-blocking, evidence hygiene. probe-results.json p31final.stack640 reports paneScenes [313,633] and preview [633,852] at vh 640. The clamp gives 220 px at 640 (index.html:223), p31c.stack640 gives paneScenes [313,533], and m89 shows the list ending at 533. The p31final row matches the 844 layout, so it is not a valid 640 measurement. M62's Floor PASS and 640 figures should cite p31c, or the row should be re-measured.
F5 [defect] Non-blocking. Both unloaded final runs end with ERROR at step 12c (no .cut-note; m94 and m95 results). Steps 12x, 12y and 12g never run, and 02x and 02y carry no metrics, so 17 of 24 steps have metrics. The overlay-remove and largest-card checks are untested on this build. M62's "24 steps, zero page errors" should say so.
F6 [claim] Non-blocking, residual, not re-argued. At 640 the scene list is a 220 px scroll box inside a scrolling body (index.html:223). The preview is about 50 px at rest (m89), and the transport sits behind the sticky tab bar until the user scrolls (transport 752-869 at 640 in p31c; 852-969 at 844 in m94 results). M62 accepted the preview; the owner should know the transport is off the first screen at both heights.
F7 [claim] R31 F7 is moot as written. The 760-px height rule is gone; the only phone media rule is max-width 719 px (index.html:223), so height enters only through the clamp, which is monotonic. DESIGN-LOG M62 still lists F7 as DEFERRED; it can be closed with that reason.
F8 [claim] R31 F8 stays open. No loaded run exists on the final build. The loaded card in m80 phone-12h predates the final CSS, so it cannot support the final build. Rerun a loaded export before the stop test.
F9 [claim] M62 deferred items (Overlay 1 at the lanes edge at 844; the empty meter box beside Fullscreen, m94 phone-06) were not re-measured here. They are deferred with reasons and are not re-argued.

Verdict: no blocking defect on the final build. Non-blocking: F4, F5, F6, F8.
