# Critic: Bringhurst (anchor), round R4

Observed:
- desktop-05-stack-two-sources-speech.png: the queue (capped at 34vh) ends at "loads over the"; "network the first time it runs." is hidden in the default 1280 x 800 view.
- phone-05-stack-two-sources-speech.png: the same gloss is complete ("time it runs."); the status line is whole above the tab bar.
- desktop-05 and desktop-08 timeline: the playhead line sits on the "0" of the "0:00" label.
- desktop-05 queue: "Split + speech" stands alone on row two; "cuts." and "scenes." are one-word last lines.
- desktop-05 footer: key phrases stay whole (M13 f holds).
- site/index.html lines 128, 135: status and mode text at 12 px; no body line-height set, leading measured near 1.4.
- Phone Tracks view is not in the phone screenshots (phone-08 shows the Scenes tab); phone overlay lanes are unseen.

Findings:
F1 [defect] The desktop queue cuts the Split + speech gloss mid-sentence in the default view. This is the class of R3 F1, which M13 closed on the phone. The network-load clause is hidden until scroll, and nothing signals more text.
F2 [defect] The playhead covers the first glyph of the "0:00" label in every state at zero; it reads ":00".
F3 [defect] Ragged button row: "Split + speech" stands alone; "cuts." and "scenes." are orphans.
F4 [claim] One count, several forms: "Scenes 9 +1" (phone tab), "SCENES (9/9)", "1 waiting", "SCENE 1 OF 9". The decline in M13 holds for the desktop heads. The phone "+1" has no word, so it still reads as a stray glyph.
F5 [claim] Running text (mode glosses, status, foot) is 12 px, the floor for a phone. Leading is adequate; the size is the remaining issue.
F6 [praise] The phone status is whole; footer phrases bind; trim figures are tabular; the silence card names itself.

Verdict: OBJECT (blocking: F1; F2 and F3 are non-blocking and should ship with it)

Requested change:
F1: Let the queue fit its gloss at 1280 x 800, or fade its lower edge with a visible scroll cue, so the mode text ends on its last word in the default view.
F2: Offset the "0:00" label past the playhead (about 4 px left padding).
F3: Bind "cuts." and "scenes." with non-breaking spaces; keep the bulk button group on one row.
F4: Give the phone tab its word, such as "1 waiting".
F5: Running text to 13 px.
