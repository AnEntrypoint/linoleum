# Critic: Cairo (anchor), round R4

Observed:
- desktop-08-overlay-tracks-b-c.png: Overlay 1 and Overlay 2 each show a clip; desktop-results.json state 08 segBC 2.
- desktop-12-export-done.png: "0:33.2 total"; linear-edit.webm ffprobe 33.06 s (desktop), 33.19 s (phone).
- phone-05-stack-two-sources-speech.png: status sentence whole at 390 px; nature.webm queue card buttons covered by the scene row beneath.
- desktop-05-stack-two-sources-speech.png: 0:00.3 silence card has no label on the Main track.
- index.html:76-77: .seg-bc::before hit extension (M21).

Findings:
F1 [praise] Overlay clips now render in the lanes (desktop-08), closing R3 F1 on desktop. The status line shows its full sentence at 390 px (phone-05), closing R3 F3. Speech counts (3 speech, 2 silence) agree across both viewports, and the sub-second silence card drops its label instead of clipping it, closing R3 F4.
F2 [defect] Export 33.06 s against the UI total 0:33.2 is 0.09 to 0.19 s short, outside the 0.1 s criterion set for the export in DESIGN-LOG (M18). The M21 record does not report export length, so the gap is neither reconciled nor stated. The phone file is 33.19 s with no phone total captured.
F3 [defect] At 390 px the nature.webm queue card's action row is covered by the scene row beneath it: the bottoms of As is, Split, Split + speech and Remove are hidden. These are the import choices, so the covered controls sit on the primary path.
F4 [claim] No phone screenshot of the Tracks tab exists in m21-phone; the phone overlay result rests on the DOM count (segBC 2) alone.

Verdict: OBJECT (blocking: F2, F3)

Requested change:
F2: Measure export length on three runs against the UI total; bring the file within 0.1 s or show the measured length, and record the numbers in DESIGN-LOG.
F3: Give the queue card its own space above the scene list, or scroll it inside its own box, so no button is covered at 390 px; re-shoot phone-05.
F4: Capture the phone Tracks tab with B and C clips.
