# Critic: Krug (anchor), round R16

Observed:
- m39-phone: phone-00-empty, phone-05-stack-two-sources-speech, phone-08-overlay-tracks-b-c, phone-12-export-done, phone-results.json (15 steps; ovf 0, under44 0, tiny 0).
- m39-desktop: desktop-05, desktop-08, desktop-12, desktop-results.json (same zeros).
- site/index.html:1980-1984 (bc-clips rows, aria-label on overlay buttons); DESIGN-LOG.md M39.

Findings:
1. [praise] Empty screen still reads in five seconds (phone-00: one drop target, one status line).
2. [praise] Overlay rows hold at 390: trackRows 64/106/106; Overlay 1's row ends before Overlay 2 (phone-08).
3. [defect, non-blocking] R15 F3 not resolved: phone-08 is unchanged. Overlay 2's Leave out and Remove buttons are cut in half at the status line, with no scroll cue. M39 defers it.
4. [defect, non-blocking] R15 F4 partly resolved: overlay buttons now carry aria-labels "Leave out overlay clip 1 on Overlay 1" (index.html:1984). The visible chip is still a bare "1", and "not played" is still not tied to a chip.
5. [defect, non-blocking] R15 F5 not resolved: desktop-08 and desktop-12 still show the stack scrolled mid-list, first card off screen, after no speech step. desktop-05 is the intended speech scroll.
6. [praise] Status fits: phone-05 names nature.webm waiting; phone-12 two lines; silence cards show "No speech detected here".
7. [claim] Export: phone 33.37 v 33.35 (+0.02 s); desktop 33.29 v 33.19 (+0.10 s). The desktop run is on the 0.1 s limit, up from +0.07 s in R15; rounding to 0.01 s could put it over. Reported, not reopened.

Verdict: ACCEPT (no blocking item)

Requested change:
- Show Overlay 2 whole on phone, or add a clipped-row cue.
- Show "Leave out clip 1" as visible text, or tie "not played" to its chip.
- Reset the stack scroll to the top after export and after adding a source.
