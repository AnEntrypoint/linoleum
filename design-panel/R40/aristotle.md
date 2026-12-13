# Critic: Aristotle, round R40

Observed:
- HEAD c76c721, tree clean, server 200. Read-only probes, output in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/aristotle/: probe-r40-reach.js (r40-reach.json, no draft; r40-reach2.json, restored http draft and banner with no restore, 25 sizes each), probe-r40-many.js (r40-many.json, 30 restored scenes, 9 sizes), probe-r40-statusbar.js (r40-statusbar.json), probe-r40-edge.js (r40-edge.json), probe-r40-banner-edit.js (r40-banner-edit.json), probe-r40-note.js (r40-note.json) and note-390x640.png. Reach is elementFromPoint at the centre after scrollIntoView; top-only nulls are below the fold, not covers. The "devdraft" state in reach2 holds http sources; the device-file warning was measured in probe-r40-note.js.
- Code: index.html:260 (band media query, contain:size), :3042 (saveDraftNow returns while draftOffer is set), :3098-3106 (restoreDraft guard and note), :265 (static statusbar with a draft bar up to 760 px tall). AGENTS.md exportVideo bullet (sticky under 719 px).

Findings:
F1 [praise] R39 F3 is closed. Fullscreen is reached after scroll at 740, 760 and 780 px wide, 540 to 800 px tall, in every state probed (r40-reach.json, r40-reach2.json "httpdraft 760x600" fullscreen ok). Transport failures after scroll are 0 in all 125 page states of both runs. M86's "3 px" reason was wrong, as M87 says.

F2 [praise] The band holds. Lanes are 240 px at every band size (lanes in r40-reach*.json panes). With 30 scenes the stack scrolls inside its pane (r40-many.json, stack sh 7978 against ch 290 at 390x640), the last card and all transport controls are reached, and no pane spills (spill 0 at 9 sizes). No button text overflows (txtOv 0), including "To Overlay 1" at 390 wide.

F3 [defect] Blocking. Autosave suppression drops new work silently. With the restore banner up, a URL import shows "4 scenes in the stack" (r40-banner-edit.json afterAddUi), but the stored draft stays at 2 scenes (afterAddStored). After reload the banner returns with 0 cards and the status reads "Drop a video file or paste a URL to begin" (afterReloadUi). Restore brings back the 2 old scenes (afterRestoreUi). M87 records "not autosaved until Restore or Discard" but not that the work is lost on reload with no message, and the "Autosaved draft from" wording implies the latest state. Fix: warn in the banner while the offer is pending, or keep the new work under its own key (index.html:3042).

F4 [defect] Phone restore note is unreadable. At 390 wide the note span is 54 px and shows "Nothin..." (r40-note.json 390x640 after.spans; note-390x640.png). At 390x640 the status line sits at y 1002, below the fold (r40-statusbar.json), so the explanation appears nowhere. At 720 px and up it fits (561 px wide). M87 measured the note only at desktop widths (evidence restore-note.txt). Non-blocking.

F5 [claim] AGENTS.md does not match the build. The statusbar is static at 390x640 and, with a draft bar, at 390x701, 740 and 760 (r40-statusbar.json "390x701 draft": top 1055 at vh 701). It is sticky at 761 with a draft and at 701 without. The M87 bullet says static at 700 px or less, and the exportVideo bullet still says sticky under 719 px. R39 F8 is only partly answered. Non-blocking; a docs fix.

F6 [claim] The M85 phone Fullscreen deferral is a below-the-fold case, not a cover. At 390x640 with a draft, Fullscreen is reached after scrollIntoView at start and centre. Only at block end is it under the sticky tab bar (r40-edge.json). M87's DEFERRED entry should record that reason.

F7 [claim] The desktop deferrals stand as recorded: status below the fold at 720x540 (r40-statusbar.json, top 901 against vh 540), the preview caption clamp, and the phone date clip. I did not re-argue them.

Stop test: not met. One Blocking item (F3). F4 and F5 need owner entries; F6 should be added to the M87 record.
