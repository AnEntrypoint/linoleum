# Critic: Shklovsky, round R47

Observed:
- HEAD 35d00d1. Diff from R46's 583310c touches site/index.html:118 (.scene-notes, 11px), :1108-1122 (moveSceneBCByOffset focus), :3631 (card aria-label), :3650 (notes marker), :3789 (.bc-row tabindex -1), :3920 (Trim notes field), and the max-width:719px rule (.pane-scenes 420px).
- probe-r47-focus.js (harness, three-overlay.json, 1280x800): after clip 1 down, focus is "Move overlay clip 2 down on Overlay 1"; after clip 2 down to the end and after clip 1 up to the top, focus is bc-row; Enter on the row changes nothing; clip 3 up focuses "Move overlay clip 2 up on Overlay 1". Matches M96.
- probe-f2-row-focus.js (scratchpad r47/shklovsky): the end-of-list row has focus-visible true and outline solid 2px rgb(169, 196, 255) at 1280x800 (570x53) and 720x540 (90x218); its centre hits the row.
- probe-r45-seam.js and probe-r45-seam720.js on HEAD: after Move overlay clip 2 up, labels ["2","1"], hitRightEdgeOfFirst 0, hitLeftEdgeOfSecond 1, at 1280x800 and at 720x540 (scrolled).
- probe-a-notes-layout.js: the marker exists and elementFromPoint reach passes at 11 sizes, 1280x800 to 360x640. Card scrollHeight equals clientHeight (267 and 267). At 390x640 the marker sits at y 741 against a 640 viewport, below the fold at rest.
- probe-b-trim-notes.js: the #sceneNotes field reach passes at nine sizes. Enter sets the status "Scene 1 notes set: Lens cloth wet" and the marker title follows.
- probe-c-notes-type.js: .scene-notes computes 11px, rgb(139, 147, 163) on rgb(30, 34, 43), ratio 5.16. .scene-label and .idx compute 12px. The card aria-label omits notes (notesInAria false). The Trim placeholder measures 173 px in a 279 px box.
- Screenshots: /config/tmp/claude-1000/s/584290413727/scratchpad/r47/shklovsky/notes-1280x800.png and notes-390x844.png.
- DESIGN-LOG.md lines 607, 663 and 787 (text under 12 px: 0), line 1041 (R4-10: 12 px is the floor).

Findings:
F1 [praise] R46 F3 (seam) and the M96 focus fix hold at HEAD, by the probes above. The disabled-arrow rule (index.html:75) is outside this diff.
F2 [praise] Focus after an end-of-list move stays perceptible: a 2px accent-ink ring on the row, not lost.
F3 [defect] Blocking. The notes marker is 11px (index.html:118; probe-c). The 12px text floor holds in every measured state (DESIGN-LOG 607, 663, 787; R4-10 at 1041), and M92 raised the caption label from 11 to 12px for this reason. M95 added the marker and records no floor check. Set it to 12px, as .scene-label is (:117); it fits (178 px wide at 1280). The round is not quiet until this is fixed and re-measured.
F4 [claim] The marker word "notes" names a state, not its content. The text reaches only the title (:3650). The card aria-label omits it (:3631), so keyboard, touch and screen-reader users reach the note only through Trim (:3920). Non-blocking. The owner may prefer the first words on the card, as the label shows them.
F5 [claim] Non-blocking. After a move to the end, focus lands on a row where Enter does nothing (probe-r47-focus enterOnRow). The status reads "moved down" and does not say the clip is now last. The status could name the end.
F6 [claim] The R46 DEFERRED items (overlay rows at 720, phone tab bar over controls, Main ruler, caption cue, Leave out wrap) are not re-argued; M96 records them. The empty level-meter box beside Fullscreen (index.html:4229; notes-1280x800.png) is the recorded idle-meter item (DESIGN-LOG 2463, 2720). Not re-argued.
F7 [claim] Limit: the overlap probes read scroll 0 only. Reach after scroll is the check below the fold.

Stop test: F3 is Blocking, so R47 is not quiet. By M96's rule, the R45 and R46 count does not stand on this HEAD until F3 is fixed and re-measured.
