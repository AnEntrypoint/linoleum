# Critic: Bringhurst (anchor), round R15

Observed:
- /config/linoleum/site/index.html: 63 (track rows, flex-shrink 0), 137-138 (status clamp), 146 (queue cap and fade), 1840 and 1902 (silence explanation as title only), 2274 (status bar).
- Renders: m38-phone phone-02, phone-05, phone-12; m38-desktop desktop-08 and desktop-12; evidence/M38 status-speech-360, status-speech-390, lanes-duplicate-390; evidence/M37 lanes-silence-1280, lanes-put-back-390. Both results files: 15 of 15 states, zero overflow, zero under 44 px, zero tiny text, pageErrors empty.

Findings:
F1 [praise] R14 F1, F4, F6 to F9 hold: queue folds (phone-05), "Scenes 0 / 2 waiting" on one line (phone-02), desktop-08 overlay starts, zero targets under 44 px, put-back and silence states (lanes-put-back-390, lanes-silence-1280).
F2 [defect] R14 F2 open, deferred in M38. phone-02: the queue cap ends near y 688, below the stack's bottom at y 573, so the fade at line 146 is never seen and the nature.webm card is cut hard. Non-blocking.
F3 [praise] R14 F3 resolved: phone-05, status-speech-360 and status-speech-390 show the full status in two lines. New [defect]: phone-05 leaves "sections." alone on line 2. Non-blocking.
F4 [defect] The silence explanation is now a hover title only (lines 1840, 1902). Touch users never see what "silence" means (phone-05 scene 7). Non-blocking.
F5 [claim] phone-12 is +0.09 s and desktop-12 +0.07 s, both inside 0.1 s. The phone margin is 0.01 s and read +0.09 in M36, M37 and M38. The record now separates the phone runs from the old "+0.067" line, so R14 F5 is closed in the record. Criterion not reopened.
F6 [claim] lanes-duplicate-390: the Overlay 1 bar now sits in its row (line 63). The third chip row is cropped at the pane edge, so "full row" holds only with the pane scrolled.

Verdict: ACCEPT. No blocking defect. Open and non-blocking: F2, F4, and the widow in F3.

Requested change:
- Line 146: fold the queue list while scenes exist, or cap it so the fade sits above y 573.
- Give the silence meaning visible text on touch, for example in the silence card's meta line.
- Rephrase the phone status so it does not end on one word.
- Recapture lanes-duplicate-390 with the Overlay 1 row scrolled fully into view.
