# Critic: Bringhurst (anchor), round R6

Observed:
- m24-phone/phone-01, phone-05, phone-08, phone-12 (390 x 844); m24-desktop/desktop-01, desktop-05 (1280 x 800); both results JSON files.
- index.html lines 50, 87-89, 133, 139, 140, 2107, 2178.
- design-panel/R5/f52-probe.json is saved; harness/probe-speech-stack.js has no saved output.

Findings:
F1 [praise] R5 F1 holds: the gloss folds once scenes exist (phone-05, desktop-05).
F2 [claim] R5 F2 open: desktop-01 cuts the kitchen.webm row at the 40vh queue cap (line 139), with no fade.
F3 [defect] R5 F3 open: "Split + speech" sits alone on row two (desktop-05); "cuts." and "scenes." are orphans (desktop-01); "reorder." is alone in the phone footer (phone-05).
F4 [claim] R5 F4 overruled: running text stays at 12 px (lines 50, 133, 140). I accept the overrule; 12 px is a floor, not a target.
F5 [praise] R4 F2 holds: "0:00" clears the playhead (desktop-05).
F6 [defect] The phone tab wraps: "Scenes 4 · 2 / waiting" (phone-05). Cairo's F6 is the same defect.
F7 [claim] R5 F7 is closed in code (lines 87-89), but no silence card appears in the M24 renders to show it.
F8 [claim] R5 F8 open: phone-08 shows the Scenes tab; no phone Tracks render exists.
F9 [defect] phone-12 reads "File is 0:33.7 long; the edit is 0:33.4." The 0.3 s gap has no reason on screen. Desktop-12 reads 29.2 and 29.2.

Verdict: ACCEPT. No blocking defect in the typographic and copy anchor. F2, F3, F6, F8 and F9 stay open and are non-blocking.

Requested change:
- Bind "cuts.", "scenes.", "reorder." and "Split + speech" with non-breaking spaces; keep "Add all as" and its buttons on one row at 1280 px.
- Add a bottom fade to the queue (line 139).
- Keep the phone tab's count and word on one line.
- Replace the two export lengths with one length within 0.1 s, or state the cause in one clause.
- Save the Tracks tab capture and a 390 px silence-card render to disk.
