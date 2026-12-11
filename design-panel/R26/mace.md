# Critic: Mace (anchor), round R26

Observed:
- site/index.html L1526 (sourceId match), L1543 (gain 0), L1764 (tie), L2289 and L2318 (queue scroller and cue), L2377-2378 (muted B and C).
- AGENTS.md 29993 bytes; audit-report.json L148 (30720 for AGENTS.md).
- design-panel/evidence/M54 phone390-queue-scrolled-last-row.png; m61-phone-33 phone-02b, phone-12, phone-12h, phone-13; m61-phone360-33 phone-02, phone-12.
- m62-desktop-1 to 10 and m62-phone-1 to 10 results (20 export statuses, recomputed).

Findings:
F1 [praise] R25 F1-F3 hold: phone-12, phone360-12 and phone-13 read in full; the More below cue sits outside .queue-scroll (L2318).
F2 [praise] R25 F4 is resolved: L1764 compares rounded values, so card and status agree (0.08 s, scene 6). Only the first of three tied scenes is named.
F3 [praise] R25 F5 holds: the assets are 640x360; the floor is at L1681, 1/30 s.
F4 [praise] R25 F7 is resolved by ADAPT: B and C play only over same-source Main (L1526), so their sound repeats Main. Preview is muted (L2377-2378); export gain is 0 (L1543). Its reason holds; the M55 A/B is not re-run.
F5 [defect, non-blocking] R25 F6 is not resolved: M55 declines the 30000 limit as another file's budget, but audit-report.json L148 gives AGENTS.md 30720. The band fits in the 727 bytes left.
F6 [claim, non-blocking] M55's "1 to 8 shortened per run, largest 0.03 s" is absent from the stored records: none of the 20 export statuses has a shortened clause. The band (-0.074 to -0.020 s) holds.
F7 [defect, non-blocking] At the scroller's bottom (phone-02b, evidence/M54 phone390-queue-scrolled-last-row) the last row's name scrolls out, leaving its buttons unnamed.

Verdict: ACCEPT. No blocking item; R26 is quiet. R27 must also be quiet.

Requested change:
1. Replace the M55 30000 decline: cite audit-report.json L148 (30720) and add the band, or name the source of 30000.
2. Correct M55's shortened-count and 0.03 s claims, or attach the 20 cut counts.
3. Keep each queue row's name in view at the scroller's bottom (F7).
