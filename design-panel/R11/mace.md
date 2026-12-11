# Critic: Mace (anchor), round R11

Observed:
- phone-03 (first card's Leave out and Remove cut at the stack foot; "Scenes 4 · 1 waiting" wraps), phone-05 and phone-05a (md5 752b5507 and f4e8f225, same state, nature.webm still queued), phone-08 and desktop-08 (Tracks), m31-two-390 and m31-two-1280, phone-12 and desktop-12 status (33.44 vs 33.35; 33.25 vs 33.19).
- results JSON: step 12 scene labels identical on both viewports; silenceLabels null everywhere.
- site/index.html:89 (56 px container query), :1597-1602 (export hold), :1917-1920 (unplaced clips), :2247-2266 (drawOverlayCanvas).
- AGENTS.md:96; DESIGN-LOG.md M31 and "Round R9 resolved".

Findings:
F1 [praise] R9 F2 resolved: overlay clips sit under the Main scene of their own source at 390 and 1280 (m31-two-390, m31-two-1280, phone-08, desktop-08).
F2 [defect] R9 F3 open, deferred: first card's Leave out and Remove still cut at the stack foot (phone-03). Non-blocking; the stack scrolls.
F3 [defect] R9 F4 open, deferred: the tab label wraps while a file waits (phone-03, phone-05, phone-05a). It fits only with no file waiting (phone-12).
F4 [defect] R9 F5 open: phone-05a is still the phone-05 state; no queue change was captured.
F5 [defect] R9 F6 open: no render shows a silence label. Silence segments are 6 px and striped (phone-08), so index.html:89 is still unexercised.
F6 [claim] R9 F7 answer is contradicted: step-12 scene labels match on both viewports, so "a different stack" is unsupported. The 0.16 s gap has no recorded cause.
F7 [claim] R9 F8 resolved by rewrite: AGENTS.md:96 no longer says "once 0.3 s long", but M31 records "Not changed".
F8 [claim] The hold run on the phone is +0.09 s (33.44 vs 33.35), above the record's 390 range (+0.011 to +0.044). It is inside 0.1 s with 0.01 s to spare. M31 says "met on measurement, not on a stated tolerance", yet M28 states the 0.1 s criterion.

Verdict: ACCEPT. No blocking defect. F2 to F5 are deferred layout and capture items; F6 to F8 are record corrections.

Requested change:
- Capture phone-05a after a real queue change.
- Keep the first card's action row whole at 390 while a file waits, and keep the tab label on one line.
- Render a silence label at 56 px or wider, or record it as unverified.
- Correct DESIGN-LOG M31 for R9 F7 and F8, and add the 0.09 s phone run to the export table.
