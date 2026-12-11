# Critic: Cairo (anchor), round R5

Observed:
- phone-05a-nature-waiting-in-queue.png and desktop-05a-nature-waiting-in-queue.png: one waiting file, its action row fully visible at 390 and 1280.
- desktop-04-import-prompt-second-source.png and phone-02-import-second-dropped-while-modal-open.png: two waiting files; the second row is cut mid-button by the queue box (index.html:138, max-height 40vh).
- desktop-05-stack-two-sources-speech.png: "Scene 7 · street.webm · silence" with Leave out and Remove only; phone-05 status sentence whole.
- phone-08-overlay-tracks-b-c.png: Scenes tab still active; results trackRows 0 at 390.
- phone-12-export-done.png "File is 0:33.2 long; the edit is 0:33.4"; desktop-12-export-done.png "0:33.0 ... 0:33.2"; ffprobe 33.25 and 33.04 (results JSON).
- index.html:78 (.seg-bc::before), 1635 (export status), 1828-1830 (Leave out / Put back), 2084 (tab label). AGENTS.md: no overlap rule (only the export-status line, commit abc8a99).

Findings:
F1 [praise] The queue row is whole at 390 and 1280 with one file (phone-05a, desktop-05a). Move buttons, two-action silence cards, the "Overlay 1 and 2 play over Main" footer, the silence status sentence and the playhead clear of the "0:00" label (desktop-08) render as R4 asked.
F2 [defect] Two waiting files: the second action row is cut mid-button by the 40vh queue scroll with no scroll cue (desktop-04, phone-02). Reachable by scrolling, so not blocking. The R4-1 premise was measured with one file only.
F3 [claim] R4-11 chose to display the measured length. Both viewports still differ by 0.15 to 0.2 s (33.0 vs 33.2; 33.2 vs 33.4), and the status does not say why. The phone edit total (33.4) also differs from desktop (33.2) for the same edit. Accepted as the alternative R4 F2 allowed; F56 stays open.
F4 [defect] R4-14 is not on disk. AGENTS.md has no overlap rule, though DESIGN-LOG M22 says it was written. The 22 px hit extension (index.html:78) overlaps neighbouring clips with no rule recorded.
F5 [defect] R4 F4 is open: no Tracks-tab capture at 390 with B and C clips.
F6 [defect] At 390 the tab reads "Scenes 9 · 1 / waiting", two lines beside one-line Trim and Tracks (phone-05, phone-02).
F7 [claim] R4-2 Put back and R4-13 the 0.3 s hit area are verified in code or the M22 log, not in this round's renders.

Verdict: ACCEPT. No blocking defect. F2 to F6 are non-blocking.

Requested change:
1. Give the queue a scroll cue, or show one row plus a count, so the second file's buttons are not cut (F2).
2. Add the overlap rule to AGENTS.md, or correct the M22 record (F4).
3. Capture the phone Tracks tab with B and C clips (F5).
4. Keep the tab label on one line, or accept the wrap by design (F6).
5. Explain or close the 0.2 s gap in the export status (F3).
