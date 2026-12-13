# Critic: Cairo, round R47

Observed:
- HEAD 35d00d1. The served site/index.html is byte-equal to HEAD (218335 bytes). Scene notes (index.html:118, 310, 1166, 2614-2637, 3000, 3230, 3650, 3919-3920) arrived after R46 judged 583310c, so R47 judges them first.
- probe-r47-focus.js (three-overlay.json, 1280x800): clip 1 down focuses "Move overlay clip 2 down"; clip 2 down to the end focuses bc-row; Enter on the row changes no labels; clip 3 up focuses "Move overlay clip 2 up"; clip 2 up to the top focuses bc-row.
- probe-r37-fit.js (caption-project.json): scene pane 420 px at 390x640, 390x701, 390x844, 360x800 (paneScroll [420,420]); fitOverflow [] and reachOk 4/4 at eight sizes, 360x800 to 1280x800.
- probe-r46c.js: scrollWidth equals clientWidth on all four selected bulk buttons at seven sizes.
- probe-notes.js (results: scratchpad r47/cairo/notes-results-phone.txt, all ten sizes 320x568 to 1280x923): the notes input is the elementFromPoint hit (trim-input) before Enter, after Enter and after a 500-character note; fieldOverlaps []; Escape restores the saved text with "Notes edit cancelled".
- probe-notes6.js: the note is in the autosaved draft; Ctrl+Z clears it, Ctrl+Shift+Z restores it; after reload and Restore draft the value and the card marker return.
- probe-notes7.js: zero text under 12 px before a note; one element (.scene-notes, 11 px) after one, at 390x844 and 1280x800.
- probe-notes3.js: marker rgb(139, 147, 163) on rgb(30, 34, 43), 5.16:1; placeholder 278 px at 16 px, weight 400.
- Screenshots (r47/cairo): notes-field-720x540.png, notes-field-1280x800.png, notes-field-320x568.png; notes-ph-720x540.png shows the label placeholder cut at 720.
- R46 items F6 to F10 (M96 DEFERRED) and F11 (M94 DECLINED) are not re-argued.

Findings:
F1 [praise] R46 correction (1), the focus fix, holds at HEAD. Focus lands on the moved clip's same-direction arrow, or on its row at an end, and Enter on the row does nothing (index.html:1108-1122; bc-row tabindex -1 at :3789; probe-r47-focus).
F2 [praise] The phone scene pane is 420 px (index.html:256), the dead clamp is gone, and the selected bulk buttons fit at every size measured (probe-r37-fit, probe-r46c).
F3 [praise] Scene notes behave as the AGENTS bullet says: reachable at all ten sizes, no overlaps, Enter commits, Escape reverts, undo, redo and the draft round trip keep the note (probe-notes, probe-notes6). Export never reads notes (no reference in the export path; every notes reference is listed under Observed).
F4 [defect] The .scene-notes marker is 11 px (index.html:118). DESIGN-LOG R4-10 (line 1042) records 12 px as the floor. check_floor measures states without a note, so the gate still passes while a noted scene shows sub-floor text (probe-notes7). Not Blocking. Set it to 12 px.
F5 [defect] The placeholder "Notes for this scene (never exported)" is clipped. Its text is 278 px against inner widths of 233 px (720x540, 800x600), 274 px (320x568) and 273 px (1280x800). At 720x540 the field shows "(never exp" (notes-field-720x540.png). The "never exported" statement, the one thing a user needs to know, is then only in the title and aria-label. The label placeholder is cut the same way at 720 (notes-ph-720x540.png). Not Blocking. Shorten the copy or move the statement to the field label.
F6 [claim] The card shows only the word "notes", so the text reaches touch users only in Trim. A 500-character note echoes into the status line, which clamps to two lines (status scrollHeight 84 px in a 34 px box at 720x540; 151 px at 390x844), while the aria-live region reads the whole echo. The owner should decide whether the echo should be shorter.

Stop test: no Blocking item at HEAD 35d00d1. F4 and F5 are non-blocking defects in the new notes field that the owner should disposition. The function and reach checks pass.
