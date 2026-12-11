# Critic: Bringhurst (anchor), round R7

Observed:
- m25-phone/phone-01, phone-05; m25-desktop/desktop-01, desktop-05 (phone 390 x 844, desktop 1280 x 800); crop of the desktop-01 queue; crop of the phone-05 tab; design-panel/R6/tracks-390-overlays.png; both results JSON files.
- site/index.html line 89 (56 px label query), 139 (queue cap, no fade), 154 (Remove tone), 1638 (export status), 2087 (tab label).

Findings:
F1 [praise] R6 F1 holds: the gloss and the queue fold close once scenes exist (phone-05, desktop-05).
F2 [defect] R6 F2 open: the 40vh cap cuts the Remove button at 1280 (desktop-01); no fade at line 139.
F3 [defect] R6 F3 open: "cuts.", "scenes." (desktop-01) and "reorder." (phone-05) stand alone. Remove now wraps alone and is cut.
F4 [defect] R6 F6 open in three captures: "Scenes 0 · 1 / waiting", "Scenes 9 · 1 / waiting", "Scenes 4 · 1 / waiting".
F5 [defect] R6 F9 open: line 1638 still prints two lengths with no cause. AGENTS now allows 0.3 s, which fits the run but names no cause.
F6 [claim] R6 F7 closed in code: labels hide under 56 px. No lane shows a clipped fragment, and no lane shows the word; the hatch and the card carry it. Accepted.
F7 [claim] R6 F8 closed by design-panel/R6/tracks-390-overlays.png; the m25 set has no Tracks capture.
F8 [defect] New, minor: Remove uses the sub colour (line 154), the tone of a disabled control (phone-01).
F9 [praise] The footer's "grey hatched card" matches the silence cards in phone-05 and desktop-05.

Verdict: ACCEPT. No blocking defect. F2 to F5 and F8 stay open and are non-blocking.

Requested change:
- Keep the tab count and word on one line (line 2087).
- Add a bottom fade to the queue or drop its 40vh cap, so Remove is not cut; bind "cuts.", "scenes." and "reorder." with non-breaking spaces (line 139).
- Give Remove the text colour, not the sub colour (line 154).
- Show one length within 0.1 s, or name the cause in one clause (line 1638).
