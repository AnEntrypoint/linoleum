# Critic: Cairo, round R41

Observed:
- HEAD a9745ad; app at http://127.0.0.1:8767/site/index.html. No repository file changed. Outputs in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/cairo/.
- note-reach2.json (probe-cairo-r41-note-reach2.js): a device-file scene added under a pending restore offer (4 cards on screen, stored draft 2 scenes). 13 sizes, 720x540 to 375x667, each control scrolled into view and hit-tested. The note is shown and unclipped at every size, Restore and Discard hit, transport 7/7 everywhere, no page overflow. Bar 112 px on desktop, 105 px on phones (53 px without the note).
- lanes.txt (probe-r41-lanes.js): tools row 57 px; lanes pane 200 px wide at 720x560, 240 at 760, 280 at 800; lanes-scroll top 780 at 720x560.
- shots.txt (probe-cairo-r41-shots.js): scrollLeft 0, tools box 200 px at 720 wide: "CC" (206 to 250) and "Captions..." (256 to 346) start outside it; at 800 wide "Captions..." ends at 346 in a 280 px box; all four inside at 1280. Screenshots shot-720x560-note.png and shot-390x640-note.png.
- caption-banner2.txt (probe-cairo-r41-caption-banner2.js): an SRT imported while the offer is pending and no scene is on screen.
- marker.txt (probe-cairo-r41-marker.js): in this harness an isMobile change reloads the page and clears scenes; a plain width change does not. Phone sizes were measured with isMobile off.
- Code: site/index.html:3042 (saveDraftNow returns while an offer is pending), :3101 (confirm only when scenes are on screen), :4074 (note needs state.scenes.length > 0), :260 (lanes-tools overflow-x auto, no cue), :4164.

Findings:
F1 [defect] Blocking. Captions imported under the restore banner are silently lost. With 0 scenes on screen, the import reports "Imported 2 caption cues" and shows the cues, but no note appears (afterImport note []), and the stored draft still holds 0 captions. Restore then reports "Draft restored: 2 scenes restored" with no cue text left (afterRestoreCues []), and no confirm is asked. M88 records the silent-loss class as ADAPT; the note and the confirm cover scenes only, so the class is open for captions. Fix: key the note and the confirm on any unsaved change (scenes, captions, B/C tracks), not on state.scenes.length.

F2 [defect] Non-blocking. At 720 wide the lanes tools row is 200 px with four buttons; "CC" and "Captions..." start outside it at rest, with no fade, count or cue (:260). Sideways scroll reaches them (note-reach2 toolsHit ok at every size), but a user who does not scroll never sees the caption controls. The 200 px pane is the monitor-column width recorded as DEFERRED in M88; the tools row inherits it.

F3 [praise] The restore note on its own row holds. note-reach2: transport 7/7 at 13 sizes with the note; the phone note wraps to two lines and is not clipped; shot-390x640-note.png shows the transport above the tab bar. R40 F1 (transport clear in the band) also holds on this state.

F4 [claim] Phone heights with a draft: the status row is static below the fold (note-reach2 status top 770 at 390x640, 800 at 390x701). This is the recorded AGENTS clause and is not re-argued. The note adds 52 px to that bar; the transport still hits.

F5 [claim] R40 DEFERRED items reproduce as recorded: the band editing surface starts below the fold (lanes.txt, top 780 at 720x560) and the status row sits at the page bottom (note-reach2, 481 to 551 at 720x540). Neither is re-argued. R40 F5 is answered for scenes only (F1 here).

Stop test: F1 is Blocking.
