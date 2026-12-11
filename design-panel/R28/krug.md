# Critic: Krug (anchor), round R28

Observed:
- site/index.html 212, 218 (16 px inputs), 222 (phone queue cap; empty-stage button hidden under 719 px), 349 (Planned cut), 1671 (overlay export gain 0), 2871-2876 (closed "What the modes do"), 2879 (only "More below"), 2969-2970 (B and C muted).
- m68-phone/phone-02b-queue-scrolled.png and m68-phone360/phone-02b-queue-scrolled.png; m68-phone/phone-00-empty.png; m66-desktop-load/desktop-12h-tagged-card.png; design-panel/evidence/M57/lanes-390-not-played.png; m67-desktop-1 to 10 and m67-phone-1 to 10 results JSON.

Findings:
F1 [praise] R27 F1 holds: B and C are muted (2969-2970); overlay export gain is 0 (1671).
F2 [praise] R27 F2 holds: the "1 not played" chip renders in evidence/M57/lanes-390-not-played.png.
F3 [defect] Blocking. R27 F3 is unresolved: 2879 has only a "More below" cue. In phone-02b at 390 and 360 the kitchen.webm row is cut at the queue's top edge with no cue. M58's deferral ("at rest the queue shows the top row") does not hold: the cue matters when scrolled.
F4 [claim] Cut tags are measured on desktop only: m66 (four busy CPUs) gives four notes and "Planned cut 0.04 s" cards. The m68 phone and 360 runs stop at 12c with zero notes, so phone tags, cards and the tie phrase are unrendered.
F5 [claim] R27 F5 is resolved by measurement: m67's twenty exports drift -0.060 to -0.018 s, zero page errors. AGENTS line 95 cites it as M59, but DESIGN-LOG has no M59 record. M58's "stack is 33.67 s" is the file length; the edit is 33.75 s.
F6 [praise] The M57 scroll-end claim is corrected: phone-02b shows the nature.webm row and its buttons at 390 and 360.

Verdict: OBJECT. Blocking: F3.

Requested change:
1. Add a "More above" cue to .queue-scroll through syncScrollCues (3017-3024), shown when scrollTop is above 0, and drop the deferral reason.
2. Render phone-width tags under load (the m66 method) so steps 12c to 12g run at 390 and 360; restate M58 as desktop-only until then.
3. Record the m67 band in DESIGN-LOG and correct "stack is 33.67 s" to the file length against a 33.75 s edit.
4. Name evidence/M57/lanes-390-not-played.png as the R27 change 4 replacement.
