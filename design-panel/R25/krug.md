# Critic: Krug (anchor), round R25

Observed:
- site/index.html 894-911 copySceneToTrack (copy keeps Main's sourceId, start, end, trim, fit); 972-987 syncTracksBC (no mute); 1539-1542 and 1582-1611 export B/C audio into audioDest at gain 1; 2375-2376 trackVideoB/C with no muted attribute.
- scratchpad r0/m60-phone-30/linear-edit.webm, mean level per 4 s: 0-4 s -15.8 dB (no overlay), 4-8 s -11.4 (Overlay 1 copy), 8-12 s -13.2 (Overlay 2 copy), 12-16 s -14.5 (no overlay). Kitchen source over the same spans: -14.3, -14.8, -16.1, -14.2.
- Self-mix of kitchen.webm 4-8 s: solo -14.8; coherent copy -9.1; copy 20 ms late -11.9 (M54 reports -9.0 and -11.8).
- phone-12h-tagged-card, phone-02, phone-02b, phone-12b, phone-13b, phone360 queue crops; phone-results.json (12c, 12x, 12y, 13x counts).

Findings:
F1 [praise] R24 F4, F5, F6 and F7 resolved. Scene 4 card "Planned cut 0.05 s" matches the status. The queue cue sits outside the scroller (388 to 412, box bottom 413), and "Add all as" reads at 360. Queue rows are captured scrolled (phone-02b). Cut tags survive an overlay Remove (phone 2 before and after; desktop 1 and 1).
F2 [defect] R24 F2 is not resolved. The copy's sound is still summed unmuted in preview and export. The export is +3.4 dB (4-8 s) and +2.9 dB (8-12 s) over the unlayered -0.3 dB span, which matches the 20 ms echo model. The doubling is audible in the shipped file.
F3 [claim] The M54 DEFERRED is only partly right. The measurement holds: I reproduced the self-mix figures and the export shows the same signature. "A product decision" does not justify shipping a default nobody chose that doubles the sound with no disclosure. Owner ruling may choose the behaviour; the defect should not ship while it waits.
F4 [praise] R24 F3 resolved by relabelling to "Planned cut" at two decimals and a one-frame floor. The label no longer claims an export measurement.
F5 [claim] M53 one-frame floor and carryOverrun ruling accepted. "2 shortened" counts only cuts of one frame or more while carryOverrun still applies to every scene; non-blocking.

Verdict: OBJECT (blocking: F2; the DEFERRED disposition for overlay copy sound is not accepted as it stands).

Requested change:
1. Until the owner rules, mute trackVideoB and trackVideoC in preview and set the B/C gain to 0 in export, or state on the chip that a copy repeats Main's sound.
2. Re-export the 16 s clip with one overlay and compare the overlap span with the same span without it; the muted default should read 0 dB difference.
3. Record the +2.9 to +3.4 dB export measurement in M55.
