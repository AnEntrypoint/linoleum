# Critic: Mace, round R47

Observed:
- HEAD 35d00d1 (site/index.html, AGENTS.md 29996 bytes by wc -c). Read-only probes on http://127.0.0.1:8767/site/index.html; outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r47/mace/ (focus.txt, bulk-fit.txt, fit.txt, notes.txt, ph.txt, card.txt; PNGs trim-720x540.png, scenes-720x540.png). Scripts probe-mace-notes.js, probe-mace-ph.js, probe-mace-card.js sit in the same folder. Existing probes used: probe-r47-focus.js (three-overlay.json), probe-r46c.js (bulk-fit), probe-r37-fit.js (fit).
- Source: index.html:22 (palette), :120 (bulk-selected grid), :240 (rule hiding unpressed bulk buttons while a selection exists), :256 (phone pane-scenes height 420px), :3650 (notes marker), :3910 and :3920 (Trim label and notes inputs), :252 (trim-input).

Findings:
F1 [praise] R46 F8 is fixed. The dead clamp is gone (index.html:256); fit.txt shows the scene pane at 420 px at 390x640, 390x701, 390x844 and 360x800, with fitOverflow [] and reachOk 4/4 at every size.

F2 [praise] R46 F5 is fixed. AGENTS.md now names Select scenes as the exception. index.html:240 hides every bulk button without aria-pressed while a selection exists, so Select scenes stays (scenes-720x540.png).

F3 [praise] The R46 focus fix holds on the three-clip fixture (focus.txt, probe-r47-focus.js). Clip 1 down focuses "Move overlay clip 2 down"; clip 2 down to the end focuses its row; Enter on the row changes nothing; clip 3 up focuses "clip 2 up"; clip 2 up to the top focuses the row.

F4 [praise] Remove fits. bulk-fit.txt (probe-r46c.js) reports scrollWidth equal to clientWidth for all four selected buttons at seven sizes, 720x540 to 1280x800, with Remove at 49 px in 49 px and 59 px in 59 px.

F5 [defect] Non-blocking. The notes placeholder is clipped in the 720 to 1099 px band. "Notes for this scene (never exported)" measures 278 px against a 233 px inner width at 720x540, 923x700 and 1099x540 (ph.txt, probe-mace-ph.js; trim-720x540.png shows "Notes for this scene (never exp"). The same clip hits the older label placeholder (266 px, index.html:3910), so the notes field inherits a fault in the band. The "Scene notes" label and aria-label still name the field, but the "never exported" hint is lost. Fix: shorten the hint or move it into the title. Owner's call.

F6 [claim] Non-blocking. The card marker reads only "notes" (index.html:3650). The text itself is only in the title, so a touch user sees no note content without opening Trim (scenes-720x540.png). Owner's call whether the marker should show a few words.

F7 [claim] Reach and overlap for the notes feature pass. probe-mace-notes.js (notes.txt) hits the notes input at its centre at all 11 sizes from 320x568 to 1280x923 (reachNotes.ok). card.txt puts the marker at y 260 to 275 and the move row at y 279 at 390x640, with no child overlaps.

F8 [claim] Doc drift, trivial. DESIGN-LOG M96 gives AGENTS.md as 29995 bytes; wc -c reads 29996. Both are under the 30000 limit.

F9 [claim] Deferred items are not re-argued. Remove's 1 px slack (R46 F4), the 51 px list growth on selection (fit.txt: list 365 to 416 at 720x800), the Captions edge at 800x600, and the Tracks lanes below the fold at 390x640 are all unchanged at HEAD, as M96 records.

Stop test: no Blocking item at 35d00d1. F5 and F6 are non-blocking. R47 is quiet, so with R45 and R46 the stop count stands if the owner takes F5 and F6 as non-blocking.
