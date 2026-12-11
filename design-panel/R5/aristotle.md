# Critic: Aristotle (anchor), round R5

Observed:
- /config/linoleum/site/index.html line 67 (.timeline overflow visible), line 78 (.seg-bc::before at left and right -22px), line 1401 (speech status sentence)
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/r5-phone/phone-05-stack-two-sources-speech.png and r5-desktop/desktop-08-overlay-tracks-b-c.png
- phone-results.json step 05 (statusScrollW 366, statusClientW 366; transport 666 to 727 px) and desktop-results.json step 08 (segBC 2, under44 0)
- /config/linoleum/AGENTS.md line 96 (the only line added in abc8a99, on export length)
- /config/linoleum/DESIGN-LOG.md lines 963, 1044 to 1046, 1084, 1092

Findings:
F1 [praise] R4 F1 holds: at 390 px the speech status reads in full over three lines, with no clipping (phone step 05).
F2 [praise] R4 F2 holds: the monitor and transport sit above the tab bar at 390 px (phone step 05, transport 666 to 727 px).
F3 [defect] Blocking. R4 F3 (F52) is closed on a probe that is not saved. The R5 renders hold no 0.3 s clip, and the results JSON has no effective-box or clip-width field, though the M21 record says the harness reports the effective box. The only trace of the probe (10.95 px drawn, 54.95 px effective) is the M23 ledger line at DESIGN-LOG.md line 1092. R4 asked for the saved probe, or for F52 to stay open.
F4 [defect] Non-blocking. R4-12 is half done. The ledger (line 1084) says synthetic speech, but the F26 closure (line 963) still reads "a real speech sample exists".
F5 [praise] R4 F5 resolved: index.html line 1401 reads "Silence sections are where the voice detector scored no speech.", and it renders in phone-05 and desktop-05.
F6 [defect] Blocking. R4-14 is logged as written into AGENTS.md (DESIGN-LOG.md line 1046). AGENTS.md has no overlap rule; its one line from abc8a99 covers export length. The 22 px extension (index.html line 78) can overlap a neighbouring clip, and the rule for which clip takes that overlap is recorded nowhere.

Verdict: OBJECT. Blocking: F3, F6.

Requested change:
F3: save a 0.3 s overlay probe (drawn box, effective box, hit test at the extension edge) as a table in DESIGN-LOG.md, add effective-box and clip-width fields to the results JSON, or reopen F52.
F6: add the overlap rule to AGENTS.md (the later clip in document order takes the overlap), or correct R4-14 in DESIGN-LOG.md.
F4: change the F26 closure at DESIGN-LOG.md line 963 to "synthetic speech (piper TTS)".
