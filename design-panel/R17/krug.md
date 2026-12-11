# Critic: Krug (anchor), round R17

Observed:
- m40-phone: phone-00-empty, phone-05-stack-two-sources-speech, phone-08-overlay-tracks-b-c, phone-12-export-done, phone-results.json (15 steps; ovf 0, under44 0, tiny 0 in every step; trackRows 64/106/106).
- m40-desktop: desktop-08, desktop-12, desktop-results.json (same zeros).
- DESIGN-LOG.md M38 to M40; site/index.html is unchanged in the lanes since R16.

Findings:
1. [praise] The empty screen reads in five seconds (phone-00: one drop target, one status line, one tab row).
2. [praise] The speech status fits: phone-05 reads two lines and names "Waiting to be added: nature.webm"; silence cards show "No speech detected here".
3. [defect, non-blocking] R16 F3 not resolved: phone-08 still cuts Overlay 2's Leave out and Remove buttons in half at the status line, with no scroll cue. Deferred in M40.
4. [defect, non-blocking] R16 F4 not resolved: the chip row still reads a bare "1" next to Leave out (phone-08, desktop-08); "not played" is not tied to a chip.
5. [defect, non-blocking] R16 F5 not resolved: desktop-08 and desktop-12 show the stack scrolled mid-list, first card off screen, with no speech step.
6. [claim] Export breaks the 0.1 s criterion in these runs: phone-12 says File 0:33.56, edit 0:33.35 (+0.21 s); desktop-12 says 0:33.39 against 0:33.19 (+0.20 s). M40 records +0.01 to +0.10 s and F56 as closed. Not reopened; reported. These two runs contradict the record.

Verdict: ACCEPT (no blocking item from my seat; item 6 is the dispatcher's to rule on, since it breaks a stated criterion twice)

Requested change:
- Show Overlay 2 whole on phone, or add a clipped-row cue.
- Show "Leave out clip 1" as visible text, or tie "not played" to its chip.
- Reset the stack scroll to the top after export and after adding a source.
- Log the +0.2 s runs in M40 and the F56 row; do not call F56 closed on them.
