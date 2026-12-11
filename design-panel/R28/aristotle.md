# Critic: Aristotle (anchor), round R28

Observed:
- Queue scroll end, 390 and 360 px: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m66-layout/w390-two-files-scrolled-end.png and m68-phone360/phone-02b-queue-scrolled.png. Cap at site/index.html:156 and 222; closed legend at 2871.
- Cut tags: m68-desktop, m68-phone and m68-phone360 each record 12c = 0 cut notes, 12g cards [], and end with ERROR ".cut-note" at step 12h. m66-desktop-load: 4 notes, no tie. Tie phrase at index.html:1893; card tag at 349.
- Twenty exports, m67-desktop-1 to 10: -0.060 to -0.018 s; m67-phone-1 to 10: -0.048 to -0.018 s.
- Overlay label, label probe (harness/r28-label-probe2.js): Overlay 1 at y 703 (390) and 727 (360); lanes window 584 to 693.
- Mutes: index.html:2969-2970 (B and C muted), gain 1671. audit-report.json:148 names a 30720 guide for AGENTS.md.

Findings:
F1 [praise] R27 F1 holds: B and C muted (index.html:2969-2970), export gain 0 (1671).
F2 [praise] R27 F2 resolved: at 390 and 360 px the scroll end shows the last file's name and buttons; the legend is closed (2871).
F3 [defect] R27 F3 unresolved: no forced tie renders. All three unloaded m68 runs stop at the card-tag step, so the card, undo, redo and overlay-Remove tag rule are unrendered unloaded. Blocking.
F4 [defect] R27 F4 unresolved: M58 retracts the DECLINED reason and leaves 30000 OPEN, yet audit-report.json:148 names a 30720 guide for AGENTS.md. Blocking.
F5 [defect] Not addressed. The repo copy evidence/M57/lanes-390-not-played.png is valid; the stale scratch copy remains. Non-blocking.
F6 [defect] Now explained: the label sits below the visible lanes window at 390 and 360, so overlay bars go unnamed until scrolled. The DEFERRED reason no longer holds. Non-blocking.
F7 [praise] R27 F7 holds: the 41-character status line is complete at 360 px.
F8 [claim] Resolved: ten phone exports lie from -0.048 to -0.018 s. The edit-length gap stays unexplained. Non-blocking.
F9 [claim] AGENTS still cites M57's band (-0.074 to -0.021). The uncommitted M59 edit gives -0.060 to -0.018, matching m67.

Verdict: OBJECT. Blocking: F3, F4.

Requested change:
1. Render a forced tie at 360 and 390 unloaded: status line and card tag. Make the card-tag step conditional so the run does not stop at ".cut-note". Render the overlay-Remove tag rule unloaded too.
2. Name the 30720 guide at audit-report.json:148 as the AGENTS limit, restore the condensed bullets within it, and record the source. Or drop the limit and its reason.
3. Bring the overlay label into the default lanes window at 390 and 360 px, or record the scroll cause in AGENTS. Replace the scratch capture.
4. Commit the M59 band correction with its record.
