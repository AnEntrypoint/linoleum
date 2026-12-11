# Critic: Holmes (anchor), round R8

Observed:
- m28-phone-20261211104231/phone-05-stack-two-sources-speech.png (390 x 844): Scene 7 silence card (0:00.3) sits fully in the stack with Leave out and Remove visible; status is three lines.
- m28-phone-20261211104231/phone-03-stack-after-split.png: first card's Leave out and Remove cut by the hint line at the stack foot.
- m28-desktop-20261211104231/desktop-05-stack-two-sources-speech.png: silence slivers in the Main lane (x about 862 and 942) have no label.
- m28-desktop-20261211104231/desktop-12-export-done.png: first card's title scrolled out, its buttons showing; status "File is 0:33.1 long; the edit is 0:33.2."
- m28-phone-20261211104231/phone-12-export-done.png: status "File is 0:33.2 long; the edit is 0:33.4."
- Both results JSON files: 15 states each, pageErrors [], zero overflow, zero targets under 44 px, zero tiny text; step 05b now runs (10 scenes in both).
- site/index.html:88-89 (silence container query, 56 px), 1834 (Remove), 2112 (queue fold open when no scenes), 1637 (export status). AGENTS.md:96.

Findings:
F1 [praise] R7 F1 holds: the silence card sits fully in the stack at 390, both actions visible (phone-05).
F2 [praise] R7 F2 holds: step 05 runs the speech path on both viewports, 4 to 9 scenes, with the counts in the status.
F3 [claim] R7 F3 stands: no silence segment shows its word; the word lives only in the card title. Accepted in M26; non-blocking.
F4 [defect] R7 F4 still open: phone-03's first-card actions are cut, and desktop-12's first card has lost its title. Deferred, non-blocking.
F5 [claim] R7 F5 overrule stands: the fold names the action.
F6 [praise] R7 F6 resolved: AGENTS.md:96 drops the cause clause and says no cause is measured.
F7 [claim] AGENTS.md:96 "up to about 0.2 s short" holds for the M26 runs and this render, but M25 records a phone run 0.30 s long. Scope it; non-blocking.
F8 [praise] R7 F7 resolved: all 15 states complete, with step 05b in place of the failed step.
F9 [claim] Edit totals differ by 0.2 s between viewports (33.4 and 33.2) with identical scene labels at 05b; the gap is unmeasured and non-blocking.

Verdict: ACCEPT. No blocking item. The R7 blocker (AGENTS states an unmeasured cause) is resolved. The round is quiet.

Requested change:
- AGENTS.md:96: say the 0.2 s bound is measured on the M26 builds, and that an earlier build ran long.
- Optional, non-blocking: reserve the first card's action row above the hint (F4); give the silence lane label a wide fixture or record that it is gone (F3).
