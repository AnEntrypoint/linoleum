# Critic: Krug (anchor), round R15

Observed:
- m38-phone: phone-00-empty, phone-03-stack-after-split, phone-08-overlay-tracks-b-c, phone-12-export-done, phone-results.json (ovf 0, under44 0, tiny 0 in all 15 steps).
- m38-desktop: desktop-05, desktop-08, desktop-12, desktop-results.json (same zeros).
- evidence/M38/lanes-duplicate-390.png; DESIGN-LOG.md M38.

Findings:
1. [praise] Empty screen still passes the five-second test (phone-00).
2. [praise] R14 F6 resolved: phone-08 trackRows 64/106/106; the Overlay 1 row ends in its own border above Overlay 2. lanes-duplicate-390 shows the two clip rows clear of each lane.
3. [defect, non-blocking] New: phone-08 the lanes pane now scrolls, and the Overlay 2 buttons are cut in half at the status line with no scroll cue.
4. [defect, non-blocking] R14 F7 open (deferred): chip rows are a bare "1" or "2"; "1 not played" is not tied to a chip (lanes-duplicate-390).
5. [defect, non-blocking] R14 F8 open (deferred): desktop-05, desktop-08 and desktop-12 still show the stack scrolled mid-list, first card off screen. Desktop-08 has no speech step, so the "intended" reason does not cover it.
6. [praise] Status fits: phone-12 two lines; phone-03 names nature.webm.
7. [claim] Export: phone +0.09 s (33.44 v 33.35), desktop +0.07 s (33.26 v 33.19). Inside 0.1 s; the phone is close.

Verdict: ACCEPT (no blocking item)

Requested change:
- Let the Overlay 2 row show whole on phone, or show a clipped-row cue.
- Name chips "Leave out clip 1".
- Reset the stack scroll to the top after export and after adding a source.