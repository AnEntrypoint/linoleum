# Critic: Cairo (anchor), round R25

Observed:
- Renders: m60-phone-30 phone-02, phone-02b, phone-08, phone-12, phone-12h, phone-13 and phone-results.json; m60-desktop-30 and m60-phone360-30 results; evidence M53/fit43-overlay-copy-2s-monitor.png; M54/phone390-queue-scrolled-last-row.png, phone360-export-status.png, desktop1280-tagged-card.png.
- index.html:270 (tags cleared only when scenes or order change), :1680 (one-frame floor), :1542 and :1590 (overlay gain 1, unmuted), :2375-2376 (trackVideoB/C markup, no muted set).
- DESIGN-LOG.md M53, M54 (dispositions).

Findings:
F1 [praise] R24 F4 resolved. The queue cue sits at y 388-412 outside .queue-scroll (phone-results.json), and phone-02 shows no row under it.
F2 [praise] R24 F3 resolved on the Remove path. phone-12h keeps "Planned cut 0.05 s" on Scene 4 after the overlay Remove, and line 270 compares only scenes and order. The card-click, Play, undo and redo counts (steps 12c to 12f, 13x) carry no data in any results JSON, so that half is unmeasured.
F3 [praise] R24 F6 resolved: the floor is now 1/30 s (line 1680).
F4 [claim] R24 F5 holds: fit43 shows the overlay drawn with its own fit over Main.
F5 [defect] Blocking. The overlay-copy DEFERRAL rests on a reason that does not hold. B and C play unmuted in preview and export (lines 1542, 1590, 2375-2376). M54's own figures (+2.9 dB export; +5.8 dB coherent, +3.0 dB decorrelated self-mix) mean the copy is not coherent with Main, so the default export carries an echo of 20 ms or more. That is a sync or doubling defect no owner choice fixes, and the deferral ships it.
F6 [defect] M54 misquotes its renders: 390 "0.07 s on scene 5" against the JSON and phone-12h (0.05 s, scene 4); 1280 "0.11 s on scene 4" against 0.04 s, scene 5; 360 "0.06 s on scene 4" against phone360-export-status (0.05 s, scene 9).
F7 [claim] R24 F7 has no disposition. The largest planned cut is 0.05 s at 390 and 360, above M50's 0.03 s band, and no twenty-run check was made.

Verdict: OBJECT. Blocking items: F5 (overlay-copy sound).

Requested change:
1. Mute the B and C copy audio by default in preview (trackVideoB and trackVideoC) and export (gainNodeBC gain 0), or measure and remove the copy's offset. Record the export's self-mix coherence against Main.
2. Correct the M54 figures to the renders, or cite the run they came from (F6).
3. Run twenty exports, or record this build's cut band against M50 (F7).
4. Write the cut-note counts for steps 12c to 12f and 13x into the results JSON (F2).
