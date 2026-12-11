# Critic: Mace (anchor), round R16

Observed:
- Fresh renders (m39 run, 13:53): phone-03, phone-05, phone-08, phone-12 (390 x 844); desktop-08, desktop-12 (1280 x 800); phone-results.json and desktop-results.json, step 12; no page errors in either.
- M38 and M39 captures: evidence/M38/lanes-duplicate-390.png, evidence/M38/status-speech-360.png, evidence/M39/silnote-390.png.
- site/index.html:94 (silence label container query), :1841 (silence title), :1854 (visible "No speech detected here"), :1963 ("N not played").
- AGENTS.md:97 (ten-scene residual "+0.01 to +0.09 s"); DESIGN-LOG.md F56 row (line 1095) and M39 record (line 1541).

Findings:
F1 [praise] R15 F7 resolved. phone-05 shows "No speech detected here" as visible 12 px text on the silence card, and silnote-390 matches. Touch reaches it. The Find speech status is two lines and unclipped at 390 (phone-05) and 360 (status-speech-360).
F2 [praise] R15 F8 holds. lanes-duplicate-390 and phone-08 show the Overlay 1 bar with its chip row in frame.
F3 [praise] R15 F1 to F5 hold. phone-03 shows card 1's full action row above the hint strip and "Scenes 4 / 1 waiting".
F4 [claim] Export residual, new in this run: phone file 0:33.37 against edit 0:33.35 (+0.02). Desktop file 0:33.29 (ffprobe 33.290070) against edit 0:33.19 (+0.10, desktop-12). The edit's exact value is not shown, so the residual lies between +0.095 and +0.105. This sits on the 0.1 s line. Not reopened; reported as a break risk.
F5 [defect, non-blocking] The record is stale: AGENTS.md:97 gives ten-scene runs +0.01 to +0.09 s, and the F56 row has no M39 run. Both need the +0.10.
F6 [claim] R15 F9 still open: a clip whose source has no Main scene reads "1 not played" (:1963). The decision is still the owner's (M37 and M38 records). Not blocking.

Verdict: ACCEPT. No blocking defect in the build. The desktop export residual reaches the 0.1 s criterion; the criterion is the dispatcher's and is not reopened.

Requested change:
- Record the M39 runs (phone +0.02, desktop +0.10) in the F56 row and widen AGENTS.md:97 to the measured range.
- Run the desktop ten-scene export three more times and log the maximum to 0.001 s, so the edit's exact length is known.
- Owner: decide the cross-source placement model (F6).
