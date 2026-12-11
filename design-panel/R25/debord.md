# Critic: Debord (anchor), round R25

Observed:
- site/index.html: 265-270 and 282-293 (undo, redo and load clear the cut tags; Edit and Remove no longer do), 296-298 (planned-cut wording), 956-986 (overlay B and C play unmuted in preview, resync only past 0.3 s, same-source rule), 1525 and 1542 (export overlay same-source rule, gain 1), 1566, 1582 and 1590 (export elements unmuted), 1680 (1/30 s floor), 1763-1764 and 1955 (status and cards share one order), 2373-2376 (overlay video elements carry no muted attribute).
- Renders: phone-12h, phone-12, phone-12b, phone-13, phone-08, phone-02b; desktop-results.json, phone-results.json, phone360-results.json (m60 folders); evidence M53/phone360-queue-02.png, M54/phone360-export-status.png, M54/desktop1280-tagged-card.png, M54/phone390-tagged-card-scene5.png.

Findings:
F1 [praise] R24 F3 resolved. Undo and redo clear the tags (line 291); results 12e and 12f read 0 at all three widths.
F2 [praise] R24 F4 resolved. Status and cards use one order: phone-12 says "scene 4", and phone-12h reads "Scene 4 | Planned cut 0.05 s".
F3 [praise] R24 F8 resolved. Queue rows sit above the legend with the cue in its own band (phone360-queue-02). Playhead is 6 px clear of the chip number at 390 and 1280.
F4 [defect, blocking] R24 F5 is DEFERRED on a reason that fails. The measurement holds: +2.9 dB over an overlay span (M53), and the code explains it. Overlay audio is unmuted in preview (2375-2376) and export (1590, 1542). Overlays play only over Main of their own source (976, 1525), so the copy repeats the Main sound, and preview tolerates 0.3 s drift (984), an audible echo. "Product decision" is not a measured reason: an overlay cannot add material that Main lacks.
F5 [defect] M54 quotes figures absent from the named renders: phone 0.07 s on scene 5, desktop 0.11 s on scene 4, 360 0.06 s on scene 4. The results on disk give 0.05 s on scene 4, 0.04 s on scene 5 and 0.05 s on scene 9. phone390-tagged-card-scene5.png shows Scene 4. Non-blocking.
F6 [claim] M54's 1/30 s floor (line 1680) and two-decimal planned-cut wording match the code. Accept.

Verdict: OBJECT. Blocking: F4.

Requested change: Mute overlay B and C audio by default in preview and export (muted on trackVideoB and trackVideoC; el.muted and gain 0 in export), or add a per-clip sound toggle that defaults to off. Re-export the 16 s kitchen case and record the mean level over the overlay span against the no-overlay baseline (-14.8 dB, M53). Correct the M54 figures to the cited run (F5).
