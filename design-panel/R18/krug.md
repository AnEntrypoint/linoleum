# Critic: Krug (anchor), round R18

Observed:
- m46-phone: phone-05, 08, 12, phone-results.json (15 steps; ovf 0, under44 0, tiny 0 each; trackRows 64/106/106; pageErrors none).
- m46-desktop: desktop-05, 05b, 08, 12, desktop-results.json (same zeros).
- site/index.html lines 65 (data-more fade), 1435 (scrollIntoView on the active card), 1999 and 2019 (not played note, chip row). evidence/M45 does not exist on disk.

Findings:
1. [praise] The fixed-height lanes pane at 390 now fades its foot (phone-08): the Overlay 2 row reads as continuing, not broken.
2. [defect, non-blocking] R17 F3 partly resolved: phone-08 still shows Overlay 2's controls out of reach under the fade. A tap-sized cue, not a fix; the pane scrolls.
3. [claim] R17 F4 is resolved only for the unplaced case (line 2019). Every capture shows only placed clips, so the new "not played" chip is unseen in M46; M45 captures are missing. Placed chips still read a bare "1" beside Leave out (phone-08, desktop-08); aria-labels carry the name.
4. [praise] R17 F5 resolved for adding a source: desktop-05b shows Scene 1 at the top of the stack. desktop-08 and 12 stay mid-list because the harness pressed To Overlay 2 on Scene 3; that is expected, not a fault.
5. [praise] R17 F6 resolved: phone-12 file 33.310 s against edit 33.35 (-0.04); desktop-12 33.143 against 33.19 (-0.05). Both inside 0.1 s.

Verdict: ACCEPT (no blocking item)

Requested change:
- Save the M45 captures, including a "not played" chip, so finding 3 can be checked.
- Optional: scroll the lanes pane so Overlay 2's controls show at 390.
