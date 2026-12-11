# Critic: Bringhurst (anchor), round R13

Observed:
- /config/linoleum/site/index.html: 144 (queue max-height 40vh, no fade), 1410 and 2235 (U+00A0 bindings), 1649 (export status), 2144 (tab label), 67 to 70 and 1965 to 1971 (overlay clip rows and chips), 1948 ("not played" note).
- m33b-phone-20261211114940: phone-02, phone-05, phone-08, phone-12; phone-results.json (15 steps, pageErrors empty, zero overflow, zero under 44 px, zero tiny text).
- m33b-desktop-20261211114940: desktop-05, desktop-08, desktop-12; desktop-results.json (same counts, pageErrors empty).

Findings:
F1 [praise] R12 F1 holds: phone-05 folds the queue to "1 waiting".
F2 [defect] R12 F2 open: line 144 still caps the queue at 40vh with no fade; phone-02 cuts the kitchen.webm card at the cap. Deferred for a second round.
F3 [praise] R12 F3 resolved: lines 1410 and 2235 bind "no speech." and "to reorder."; phone-05 shows both whole.
F4 [defect] R12 F4 open: line 2144 is unchanged; "Scenes 0 · 2 / waiting" (phone-02) and "Scenes 9 · 1 / waiting" (phone-05) still wrap at 390.
F5 [claim] R12 F5 open: line 1649 still shows both lengths and names no cause. phone-12 reads 33.35 against 33.35; desktop-12 reads 33.25 against 33.19. Non-blocking.
F6 [praise] R12 F6 holds: desktop-08 places Overlay 1 at the start of Main 2 and Overlay 2 at the start of Main 3; phone-08 matches.
F7 [praise] R12 F7 holds: overlay Leave out and Remove buttons meet 44 px (line 70).
F8 [defect] New, non-blocking: the first clip number (line 1968) sits at 0 s under the playhead; phone-08 and desktop-08 show the "1" half covered.
F9 [claim] New, non-blocking: Put back, the duplicate-clip case and the "not played" cue (lines 1948, 1969 to 1970) are checked by probe only. No capture shows them.

Verdict: ACCEPT. No blocking defect. F2, F4 and F5 stay open; F8 and F9 are new and non-blocking.

Requested change:
- Line 144: drop max-height:40vh or add a bottom fade.
- Line 2144: shorten the tab label so it stays on one line at 390.
- Line 1649: show the file length alone, or name the cause in one clause.
- Line 1968: move the clip number off the 0 s playhead.
- Add a capture of the Put back, duplicate and not-played states to the harness.
