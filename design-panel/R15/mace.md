# Critic: Mace (anchor), round R15

Observed:
- Fresh renders: phone-03, phone-05, phone-08, phone-12 (390); desktop-05, desktop-08, desktop-12 (1280); phone-results.json and desktop-results.json, step 12.
- M38 captures: evidence/M38/status-speech-390.png, status-speech-360.png, lanes-duplicate-390.png, lanes-duplicate-1280.png; M37 lanes-silence-1280.png.
- site/index.html:94 (silence container query), :1840 and :1902 (silence titles), :1961 ("N not played"), :2157 (tab count and badge), :2274 (status and waiting line). R14 cited :1960, :1977, :2156 and :2273; each is one line later now, same content.

Findings:
F1 [praise] R14 F1 holds. desktop-08 places Overlay 1 and 2 over Main 2 and Main 3; track A reads Main; "N not played" appears only for unplaced clips.
F2 [praise] R14 F2 holds. phone-03 shows card 1's full action row above the hint strip.
F3 [praise] R14 F3 holds. phone-03 reads "Scenes 4" over "1 waiting".
F4 [praise] R14 F4 holds. Line 94 hides silence labels under 56 px; lanes-silence-1280 keeps only the 58 px label.
F5 [praise] R14 F5 holds. phone-08 index sits at x 218, clear of the playhead at x 197.
F6 [claim] Export is inside 0.1 s; not reopened. Fresh runs: phone 33.44 against 33.35 (+0.09), desktop 33.26 against 33.19 (+0.07). Phone has read +0.09 in M36, M37 and M38, leaving 0.01 s of margin. The desktop +0.07 is above the recorded ten-scene maximum of +0.067.
F7 [defect, non-blocking] The clamp is fixed: status-speech-390, status-speech-360 and phone-05 show the full two-line status. The silence explanation now lives only in titles (:1840, :1902), which touch cannot reach, so a phone user sees "Silence" with no explanation.
F8 [praise] R14 F8 resolved. evidence/M38 lanes-duplicate-390 and -1280 show the Overlay 1 bar with its chip rows in frame.
F9 [claim] Still open, owner decision (deferred in M38). A clip whose source has no Main scene reads "1 not played" (:1961). Not blocking.

Verdict: ACCEPT. No blocking defect. The R14 OBJECT item and the status clipping are closed; no R15 finding blocks.

Requested change:
- Owner: decide the cross-source placement model (F9) and record the decision in DESIGN-LOG.
- Give the silence explanation a touch-reachable place, such as the silence card's body or the hint strip (F7).
- Keep the phone export residual of +0.09 s in the record so the margin is visible (F6).
