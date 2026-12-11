# Critic: Holmes (anchor), round R7

Observed:
- m25-phone/phone-05-stack-two-sources-speech.png (390 x 844): silence card 154 px, 153 px visible, Leave out and Remove inside the stack; queue folded as "Waiting files (1): choose how to add"; status "Find speech: 3 scenes split into 3 speech sections and 2 silence sections".
- m25-phone/phone-03-stack-after-split.png: first card's Leave out and Remove cut at the stack foot.
- m25-desktop/desktop-05-stack-two-sources-speech.png (1280): Scenes 9/9; silence segments 7 and 9 are hatched with no word.
- design-panel/R6/speech-stack-1280.json: all nine silence segments (6 to 43 px) have label display none.
- m25-phone/phone-results.json and m25-desktop/desktop-results.json: zero overflow, zero targets under 44 px, zero tiny text, no page errors; both end on an ERROR step.
- site/index.html:89 (56 px container query), 2113 to 2114 (fold), 1871 (silence label).
- AGENTS.md:96; DESIGN-LOG.md M25 table (Debord F2: "Naming a cause without a measurement would be a guess, so it is not written").

Findings:
F1 [praise] R6 F1 holds: at 390 the silence card sits fully in the stack with both actions (phone-05).
F2 [praise] R6 F4 resolved: step 05 runs the speech path on both viewports, 4 to 9 scenes, and the status names the counts.
F3 [defect] R6 F5 is resolved by hiding the labels, but no silence segment shows its word at the measured widths (6 to 43 px). The M11 Silence label is effectively gone from the lanes. Non-blocking; say so in the record.
F4 [defect] R6 F3 is open: phone-03's first-card actions are cut at the foot. Non-blocking, because the stack scrolls.
F5 [claim] R6 F7 overruled, and I accept the overrule: the fold's summary names the action, and opening it costs the R5 stack space.
F6 [defect] BLOCKING. R6 F6 is half applied. AGENTS.md:96 now says "up to about 0.3 s", which fixes the number, but it still says "because the first scene's start and each scene's clock wait vary between runs". No timing was measured, and the M25 record says such a cause is not written. The rationale file and the record disagree on the same fact.
F7 [defect] Harness: the step after 05a fails ("no .queue-all .mode-btn with text As is"), so that state has no render. Non-blocking.

Verdict: OBJECT. Blocking: F6 (AGENTS.md:96 states an unmeasured cause).

Requested change:
- AGENTS.md:96: keep "up to about 0.3 s" (seen in the R6 phone run, 33.70 s against 33.40 s); drop the "because" clause and say that no cause is measured.
- Harness: fix the as-is selector and save that render.
- Optional, non-blocking: show "Silence" in a lane segment at a width where it fits, or record that the lane label is gone.
