# Critic: Cairo (anchor), round R28

Observed:
- site/index.html:156 (.import-queue max-height max(45%,170px)), :222 (719 px rule: empty-hint button hidden), :149 (.status two-line clamp), :1893 (tie phrase), :1671 (B/C export gain 0), :2969-2970 (muted={true}).
- Renders: m66-layout w390 and w360 two-files-top and scrolled-end; m68-phone and m68-phone360 phone-00-empty, phone-02, phone-02b; m66-desktop-load 12c, 12y, 12d to 12f; m67 twenty-export results.
- My probe (scratchpad/harness/probe-r28-status2.js): tie status at 360 px, scratchpad/r0/r28-status/status-360-tie.png.

Findings:
F1 [praise] R27 F3 resolved: first row at rest 433 to 514 px, cue 503 to 527 (02x); name and mode buttons visible at 390 and 360.
F2 [praise] R27 F4 resolved: scroll end shows the last row with its buttons. The closed legend is one tap away, so the ADAPT holds.
F3 [praise] R27 F5 resolved on desktop under load: 4 cut notes survive overlay Remove and undo (m66 12y, 12e). Phone and 360 tags are unmeasured; those runs planned no cuts.
F4 [defect] R27 F6 is unresolved and now visible. At 360 px the tie status wraps to three lines in the two-line clamp (scrollHeight 50, clientHeight 34), clipping to "(tie: scen...". 390 fits. M57's "fits" was a one-line width, and M55's clamp check compared horizontal widths only.
F5 [claim] M55's "single switch" is not retracted: preview is muted by attribute, so export gain alone does not unmute overlay sound.
F6 [claim] HEAD AGENTS cites -0.074 to -0.021 s; the twenty m67 exports read -0.060 to -0.018 s. An uncommitted working-tree edit corrects this.

Verdict: OBJECT. Blocking: F4 (tie clause clipped at 360 px).

Requested change:
1. Fit the tie-bearing export status in two lines at 360 px (shorten the tie clause, or drop "within 0.1 s." when a tie is named). Verify scrollHeight <= clientHeight at 360 and 390 with a screenshot.
2. Commit the band correction; retract M57's "fits" and M55's "single switch".
3. Render a real tie, and a cut-note run with planned cuts at 390 and 360 px.
