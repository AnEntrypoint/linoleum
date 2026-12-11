# Critic: Shklovsky (anchor), round R25

Observed:
- /config/linoleum/site/index.html:270, 291, 298, 1590, 1680, 1763, 2166, 2375-2376
- /config/linoleum/AGENTS.md:95
- m60-phone-30 phone-02, 02b, 08, 12, 12b, 12h, 13 and phone-results.json steps 12c, 12g, 12y; m60-phone360-30 and m60-desktop-30 results JSON; m60-desktop-30 desktop-05b
- /config/linoleum/DESIGN-LOG.md M53, M54
- ffmpeg astats on m60-phone-30 and m60-desktop-30 linear-edit.webm (run for this verdict)

Findings:
F1 [praise] R24 F4 resolved: status and card number the same scene (scene 4, "Planned cut 0.05 s"; phone-12, phone-12h).
F2 [praise] R24 F5 and F6 resolved; status fits at all three widths (366/366, 336/336, 1256/1256).
F3 [praise] Tags survive an overlay Remove (2 to 2 at 390 and 360, 1 to 1 at 1280) and clear on Main edits (line 270).
F4 [defect] R24 requests 2 and 4 unmet: AGENTS.md:95 still says "0.03 s"; no 41-character waiting-line test at 360.
F5 [defect] Undo and redo clear tags (line 291) even for overlay-only changes, so "cleared only by Main edits" is untrue.
F6 [claim] M54 wording figures (phone 0.07 s on scene 5; desktop 0.11 s on scene 4) cite m60 renders showing 0.05 s on scene 4 and 0.04 s on scene 5.
F7 [claim] Overlay-copy sound (DEFERRED): reason holds. Both overlay elements are unmuted (1590, 2375-2376), so Main's sound repeats; the +5.8 dB figure has no file on disk. Export peaks are +2.1 dBFS on two samples, so no broad clipping. Accept as an owner ruling.
F8 [defect] desktop-05b is labelled "Add all as", but only nature was added; two-file "Add all as" is not shown at 1280.

Verdict: ACCEPT. No finding is a blocking defect. F4, F5, F6 and F8 are record or documentation faults; F7 stays open with the owner.

Requested change:
1. AGENTS.md:95: replace "0.03 s" with the current build's measured range, or cite its run.
2. Run the 41-character waiting-line test at 360 and record it in DESIGN-LOG.
3. Keep tags through undo of an overlay-only change, or reword the commit as "cleared by Main edits, undo and redo".
4. Give the M54 wording figures the m60 values or name their run; file the overlay-copy measurement, with a no-overlay control, under evidence.
5. Relabel desktop-05b, or rerun "Add all as" with two files.
