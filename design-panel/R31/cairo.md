# Critic: Cairo, round R31

Verdict: OBJECT. Blocking: F5.

Observed:
- site/index.html:149 (.status two-line clamp), :185-196 (phone one-pane rule and tab bar), :209 and :223 (phone bulk bar and short-height rule), :1894 (tie wording), :1898 (post-export block start).
- Renders: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m80-phone-load-final/phone-03-stack-after-split.png, phone-12h-tagged-card.png, phone-12-export-done.png, phone-02b-queue-scrolled.png, phone-08-overlay-tracks-b-c.png; /config/linoleum/design-panel/evidence/M61/w390x640-stack-with-waiting-fixed.png and w390x640-tracks-lanes-fixed.png.
- Results: m80 phone-results.json (30 steps, pageErrors empty); m79 phone-results.json; evidence/M61/probe-results.json keys fixedStack390, short640.stackFixed, fixedRestQueue390.
- Standalone probe, not the app: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/cairo-r31-status-probe.html (chromium dump-dom; .status CSS from index.html:149; 24 worst-case strings at 336 and 366 px).

Findings:
F1 [praise] Tie wording holds. index.html:1894 gives "N scenes" for three or more and names only two. The probe fits every two-name and count form in two lines at 336 and 366 px, so the R30 F4 fault is gone.
F2 [praise] Scene-list sliver fixed. probe-results fixedStack390 gives the stack list 453 to 565 (112 px) at 390 by 844, and phone-03 shows Scene 1's header and arrows whole. The bulk bar is one row and the pane footer is hidden under 719 px (:223).
F3 [praise] Post-export card holds. phone-12h-tagged-card.png shows "Scene 4 · kitchen.webm, 0:04.0, Planned cut 0.13 s" with its header and thumbnail.
F4 [praise] Overlay "silent" label (phone-08) and the queue's first row (phone-02b; fixedRestQueue390 firstRowRest 433-514) hold at 390 px.
F5 [defect] Blocking. At 390 by 640 the phone tab bar (Scenes, Trim, Tracks; index.html:194) is below the fold. The short-height rule (:223) lets the body scroll, but the 313 px header, the 300 px scene pane and the monitor and transport push the bar down. In w390x640-stack-with-waiting-fixed.png the transport is cut at the bottom and no tab bar shows; by the 844 layout offset (transport top 600, tab bar 787 in phone-03) it sits about 160 px under the 640 fold. The tab bar is the only pane switch on phones (:185-189), so a 640-tall phone cannot see how to reach Trim or Tracks. DESIGN-LOG M61 item 4 records "Floor PASS" for 640 px but measures the stack, the label and the transport only.
F6 [claim] AGENTS.md:95 says the largest cut was "0.03 to 0.08 s (M50 to M61)". The final-build loaded run shows "largest planned cut 0.13 s on scene 4" with four shortened scenes (m80 phone-results 12c and 12g-largest-card; phone-12h). DESIGN-LOG M61 records this as OPEN, so the band should carry 0.13 s until it is explained. Export durations are in band: m80 33.3147 s and m79 33.3267 s against the 33.35 s edit.
F7 [defect] Non-blocking. The phone bulk bar scrolls sideways (:209, :223) and its "Remove left-out" button is clipped at the right edge with no cue (phone-03-stack-after-split.png; m80 offRightCount 1 in 8 of 30 steps).
F8 [defect] Non-blocking. The 112 px list at 844 shows one card with its chips cut (phone-03). The "More below" cue was deferred to the owner, so the cramped single-card view stays until that call is made.
F9 [claim] Non-blocking. No 360 px render of the final build is on disk: m80 and evidence/M61 cover 390, 640 and 844 px. The 360 px overlay row (161 px against 113 px at 390, DESIGN-LOG M61 deferred list) remains OPEN.
