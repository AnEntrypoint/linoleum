# Critic: Debord (anchor), round R26

Observed:
- site/index.html 1543 (export overlay gain 0), 1583 and 1591 (export elements unmuted into that gain), 2377-2378 (trackVideoB and trackVideoC muted), 264-300 (tags cleared on Main change only), 1681 (1/30 s floor), 299 and 1765 (planned-cut wording and tie).
- m61-phone-33: phone-02, phone-02b, phone-08, phone-12, phone-12h, phone-13, phone-results.json. m61-desktop-33: desktop-02b, desktop-12h. m61-phone360-33: phone-02b.
- DESIGN-LOG.md M55; audit-report.json line 148; design-panel/R25/mace.md line 15.

Findings:
F1 [praise] R25 F4 (the blocking item) is resolved. Overlay B and C are muted in preview (2377-2378) and export at gain 0 (1543); probe 02y reads muted true at 390, 360 and 1280. I accept M55's -14.8 and -14.9 dB comparison; export audio not re-run.
F2 [praise] R25 F5 is resolved. M55 retracts the M54 figures; the render JSON and cards now match: 0.08 s on scene 6 (390), 0.06 s on scene 6 (1280), 0.07 s on scene 5 (360).
F3 [praise] R25 F6 holds: the 1/30 s floor (1681) and two-decimal wording (299, 1765) are in place.
F4 [defect, non-blocking] The overlay tracks are silent and nothing says so (phone-08, desktop-12h).
F5 [defect, non-blocking] Scrolled to its last row, the queue hides the file name at 390 and 360 (phone-02b, phone360-02b). The status names the file.
F6 [defect, non-blocking] The DECLINED band (M53, M55; my R24 F6) fails its reason. No repo source sets the 30000-byte limit; audit-report.json line 148 records a 30720 guide, leaving 727 bytes for the band.
F7 [defect, non-blocking] The DEFERRED not-played capture cites a missing probe, not a measured reason. The path is at 2070 and 2098.

Verdict: ACCEPT. No blocking item remains; R25 F4, the only blocking item in my verdict, is resolved and measured.

Requested change: Add a sound-off cue to the overlay track labels (F4). Keep each queue row's name visible at the scroller's bottom, or move it above the scroller (F5). Add the band to AGENTS.md and cite the 30720 guide in DESIGN-LOG (F6). Capture one not-played chip (F7).
