# Critic: Krug, round R47

Observed:
- HEAD 35d00d1. The served page carries the M95 notes field. Changed since R46: index.html:118 (.scene-notes, 11 px), :3650 (card marker), :3919-3921 (Trim field), :2614-2640 (commit, Escape), :3265 (save spreads the scene, so notes persist).
- r46c.txt (rerun with its project argument): Enable, Leave out, Remove and Clear have scrollWidth equal to clientWidth at 720x540, 720x800, 800x600, 923x700, 1024x768, 1099x540 and 1280x800.
- r46.txt: disabled "Move overlay clip 1 up" computes rgb(139, 147, 163) against rgb(232, 234, 237) enabled.
- r47focus.txt: clip 1 down focuses "clip 2 down"; clip 2 down to the end focuses its .bc-row; Enter on the row changes no label; clip 3 up focuses "clip 2 up"; clip 2 up to the top focuses the row. focus-ring.txt: the focused arrow and row both show a 2 px outline with focus-visible true.
- r37fit.txt: scene pane 420 px at 390x640, 390x701, 390x844 and 360x800; reachOk 4 of 4 at each; fitOverflow empty.
- notes-probe.js (notes.txt): at 10 sizes from 360x640 to 1280x800 the notes input is hit at its centre after scroll; Enter commits; Escape restores the committed value; the card marker sits inside its card.
- notes-probe2.js (notes2.txt): a 500-character note leaves each card at its height (cardOverflowX false at 1280x800, 720x540, 390x844). The status span is clamped to two lines: scrollHeight 50, 84 and 151 px against clientHeight 34.
- ph-shot.js (ph.txt; crops notes-field-720x540.png and notes-field-1280x800.png in /config/tmp/claude-1000/s/584290413727/scratchpad/r47/krug/): at 720x540 the notes placeholder measures 278 px in a 233 px box, and "Optional label — shows on the card" 266 px in 233 px. At 1280x800 the notes placeholder is 278 px in 273 px.
- cap-reach.js (cap-reach.txt): Captions, CC and Clear captions hit themselves after scrolling into view at 720x540, 720x600, 740x600, 800x600, 923x700, 1024x768, 1099x540 and 1280x800.

Findings:
F1 [praise] The M94 and M96 fixes hold on HEAD: bulk labels fit, disabled arrows grey, focus follows a move to the end of the list, and phone scene panes are 420 px. The notes field is reachable, commits, cancels and saves at every size measured.
F2 [defect] Non-blocking. The notes placeholder's "(never exported)" is cut at every width from 720 to 1280 (ph.txt; crop). It is the only in-field statement of the export rule. "Optional label — shows on the card" is also clipped at 720 to 1099 px; that predates M95 and is in no DESIGN-LOG entry. Fix: shorter placeholders or a helper line.
F3 [defect] Non-blocking. .scene-notes is 11 px (index.html:118). DESIGN-LOG line 776 records zero text under 12 px, and the marker breaks that floor. Use 12 px.
F4 [claim] Non-blocking. The card says only "notes"; the text lives in the title (index.html:3650), so touch users cannot read it from the card. Showing the first 20 to 30 characters would let the marker say what it holds.
F5 [claim] Non-blocking. A long note echoes into the status line, where it is clamped to two lines with no cue (notes2.txt). "Scene 1 notes set" is enough.
F6 [claim] Non-blocking. The visible labels "Scene notes" (index.html:3919) and "Scene label" (:3909) are not contained in their aria-labels ("Notes for scene", "Label for scene"). WCAG 2.5.3 Label in Name: a speech-control user who says the visible name will miss. Start each with the visible words.
F7 [claim] Stop test: no item is Blocking. R47 is quiet on function: reach, fit, focus and the notes path hold at every size measured. F2 to F6 should be fixed or DEFERRED with a reason in M97. None changes reach or overflow.
