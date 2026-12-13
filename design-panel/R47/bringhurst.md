# Critic: Bringhurst, round R47

Observed:
- Evidence folder: /config/tmp/claude-1000/s/584290413727/scratchpad/r47/bringhurst/ (probe-reach.js = R46 reach/bulk/arrows probe, output redirected; probe-notes.js, probe-notes2.js, probe-status-note.js, probe-rows2.js, probe-focusring.js, probe-measure.js written by me; harness probe-r47-focus.js and probe-r37-fit.js run unchanged).
- HEAD 35d00d1 diff from 583310c: notes field (index.html:118 .scene-notes, :3650 card marker, :3919 Trim field), focus fix (moveSceneBCByOffset), .bc-row tabindex -1, phone pane height 420px. Bulk and arrow CSS unchanged.
- Reach (reach-desk-notes.txt, reach-phone-notes.txt): 0 of 78 desktop and 0 of 46 phone visible controls unreached, 0 overlaps, at 720x540 to 1600x900 including 1280x540 and 1280x600. Trim controls are hidden on phone until the Trim tab is chosen; notes2-probe.txt shows the notes input hit at 390x844 and 360x640 after that.
- Bulk (bulk-HEAD35.txt): selected buttons 12 px, scroll overflow 0 at 720x540, 1099x540, 390x640; "Remove" gapR 1.3 px at 720x540.
- Arrows (arrows-HEAD35.txt): disabled rgb(139,147,163), enabled rgb(232,234,237).
- Focus (focus-HEAD35.txt, focusring-HEAD35.txt, rows2-HEAD35.txt): focus follows the moved clip; at the end the row takes focus with a 2 px rgb(169,196,255) outline; Enter on the row does nothing; ticks swap rows 1 and 2 (0%/50% to 50%/50%), status "Overlay 1 clip 2 moved down".
- Phone pane (fit-notes-HEAD35.txt): pane 420 at 390x640, 390x701, 390x844, 360x800.
- Notes card (notes-probe.txt, base-cards-HEAD35.txt): card 254 px without a note, 269 with; no overflow; marker contrast 5.16:1 at 11 px.
- Trim notes field (notes2-probe.txt, notes-probe.txt): placeholder 296 px wide against 233 px available at 720x540 and 273 at 1280x800; 344 and 314 at phones. notes2-720x540-empty.png shows "(never exp" cut. probe-measure.js: "Notes (never exported)" 173 px at regular weight.
- Status (status-note-HEAD35.txt, status-note-390x844.png): a 180-character notes status needs 50 px and shows 34 px at 390 px; it fits at 720 and 1280.

Findings:
F1 [praise] R46 F1, F2, F5 and F6 hold at HEAD: bulk buttons 12 px with no overflow, reach and overlap clean at all sizes measured, disabled arrows legible, the copy status unchanged in the diff. R46 F3 ("Remove" 1.3 px) and F4/F7 are DEFERRED in M96 and unchanged; not re-argued.
F2 [praise] The focus fix holds at both ends of the list (focus-HEAD35.txt), and the phone pane is 420 px with no overflow at four phone sizes (fit-notes-HEAD35.txt).
F3 [defect] Non-blocking. The new Trim placeholder "Notes for this scene (never exported)" is cut mid-word on desktop (notes2-probe.txt; notes2-720x540-empty.png). It is 296 px wide against 233 px at 720 px and 273 px at 1280 px. Shorten it to "Notes (never exported)" (173 px at regular weight, probe-measure.js). The "never exported" promise is the part that gets lost.
F4 [defect] Non-blocking. A note's status is clamped to two lines (index.html:179). At 390 px a 180-character notes status scrolls to 50 px in a 34 px box and loses "so nothing clips" (status-note-HEAD35.txt; status-note-390x844.png). Shorten the status to a fixed phrase, since the full text is in the field and title.
F5 [claim] The card marker "notes" (index.html:3650) adds 15 px per noted card and has no text beyond the word; the record (M95, AGENTS.md) documents it as a marker with the text in the title. Not re-argued. A touch user cannot read the note on the card.
F6 [claim] Reach of the Trim notes field holds, but it sits below the fold at 540 px tall (top 584 at 1099x540) and needs the .trim-panel scroll (scrollCont sh 1142, ch 513). Reach passes after scrolling.
F7 [claim] R46 F8 (cue titles) was not re-measured at HEAD. The copy status string is unchanged in the diff.

Blocking: none in the typography, label-fit or reach lens. F3 and F4 are non-blocking.
