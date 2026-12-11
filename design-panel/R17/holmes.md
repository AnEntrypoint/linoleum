# Critic: Holmes (anchor), round R17

Observed:
- Fresh renders m40-phone-20261211135958 and m40-desktop-20261211135958: 15 of 15 states each, zero overflow, under-44, tiny text, input-under-16 and page errors. Exports by ffprobe on linear-edit.webm: phone 33.562585 s against edit 0:33.35 (phone-12 status "0:33.56"); desktop 33.386714 s against edit 0:33.19 (desktop-12 "0:33.39").
- Screens: phone-05, phone-08, phone-12, desktop-05, desktop-08, desktop-12. Evidence: design-panel/evidence/M38/status-speech-390.png, lanes-duplicate-390.png; design-panel/evidence/M39/silnote-390.png.
- /config/linoleum/site/index.html:99 (.silence-note on solid --panel2), :1416 (scroll to first silence card), :1854 (visible note).
- /config/linoleum/DESIGN-LOG.md:1095 (F56 row CLOSED), :1367 (viewport totals), :1497 (M37 heading). /config/linoleum/AGENTS.md:97 (regression range).

Findings:
F1 [praise] R16 F1 holds: the Find speech status is two lines with no clipping at 390 (status scroll 366 = client 366; status-speech-390.png, phone-05).
F2 [praise] R16 F2 holds: Overlay 1 sits in its row at 390 and 1280 (phone-08, desktop-08).
F3 [praise] R16 F7 and F8 resolved: "No speech detected here" is visible text on each silence card (phone-05, desktop-05, silnote-390.png), and the note measures 5.16:1 on solid --panel2.
F4 [defect, blocking] This export breaks the 0.1 s criterion on both viewports: phone +0.21 s, desktop +0.20 s (phone-12, desktop-12). The M39 runs were +0.02 s and +0.10 s. The tolerance is not reopened; the measured break is reported.
F5 [claim, blocking] DESIGN-LOG.md:1095 and AGENTS.md:97 say the export is closed and runs land at +0.01 to +0.10 s. F4 contradicts both.
F6 [defect] R16 F3 open: desktop-12 reads "TRIM · SCENE 1 OF 10" while scene 1 is scrolled out of the stack (also desktop-05). The export-end scroll was not made.
F7 [defect] R16 F5 open: DESIGN-LOG.md:1497 still headed "different-source" over same-source text.
F8 [claim] R16 F4 open: line 1367 still names no cause for the 33.35 and 33.19 edit totals.

Verdict: OBJECT. Blocking: F4 (export 0.20 to 0.21 s past its edit on both viewports against 0.1 s) and F5 (the record and AGENTS say the export is within range).

Requested change:
- Re-run the export harness at both viewports, three runs each, with ffprobe and four-decimal status. Report the spread as measured; keep the 0.1 s tolerance.
- Until then, change the F56 row and AGENTS.md:97 to cite the M40 runs and these runs, not "closed".
- Scroll the active card into view when export ends (desktop-12).
- Rename the M37 heading to same-source (DESIGN-LOG.md:1497).
- Name the trim or run that explains the 33.35 and 33.19 edit totals, or say at line 1367 that it is unmeasured.
