# Critic: Bringhurst (anchor), round R14

Observed:
- /config/linoleum/site/index.html: line 67 (bc-clips padding), 94 (silence label container query), 146 (queue 30vh with mask fade), 1661 (export status), 1960 and 1981 (not played, Put back), 2156 (tab label), 2245 (nbsp in "to reorder."), 2273 (status clamp).
- phone-02, phone-05, phone-08, phone-12; desktop-08; evidence/M37 lanes-put-back-390, lanes-duplicate-390, lanes-silence-1280. phone-results.json and desktop-results.json: 15 of 15 states each, zero overflow, zero under 44 px, zero tiny text, pageErrors empty.

Findings:
F1 [praise] R13 F1 holds: phone-05 folds the queue to "Waiting files (1)".
F2 [defect] R13 F2 partly resolved: the cap is now 30vh with a 20 px fade (line 146), but the fade falls below the stack edge, so phone-02 still cuts the nature.webm card hard. Non-blocking.
F3 [defect] New, non-blocking: the phone-05 status clamps to two lines and ends "scored...", hiding the sentence's end at 390.
F4 [praise] R13 F4 resolved: "Scenes 0 / 2 waiting" (phone-02) and "Scenes 9 / 1 waiting" (phone-05) each sit on one line.
F5 [claim] R13 F5 open by choice: phone-12 shows both lengths (33.44 against 33.35) and no cause. +0.09 s is inside 0.1 s. The M35 line "largest +0.067" is stale.
F6 [praise] R13 F6 holds: desktop-08 puts Overlay 1 at the start of Main 2 and Overlay 2 at Main 3.
F7 [praise] R13 F7 holds: zero targets under 44 px in 30 states.
F8 [praise] R13 F8 resolved: line 67 pads the clip row; the phone-08 "1" sits clear of the playhead.
F9 [praise] R13 F9 resolved by capture: lanes-put-back-390 (Put back), lanes-duplicate-390 ("1 not played"), lanes-silence-1280 ("Silence" at 58 px; labels hide under 56 px, line 94).

Verdict: ACCEPT. No blocking defect. Open and non-blocking: F2, F3, F5.

Requested change:
- Line 146: bring the fade inside the visible stack, or drop the cap while the queue is folded.
- Line 2273: let the phone status show its full sentence, or move the last clause to the waiting line.
- M35 record: replace "largest +0.067" with the +0.09 phone run from M36 and M37.
