# Critic: Cairo, round R33

Verdict: OBJECT. Blocking: F2.

Observed:
- site/index.html:212 (phone statusbar), :1169-1192 (sceneCardClick), :2734-2740 (sceneCardKeydown), :2980 (click wiring), :1302-1317 and :1403-1413 (gain schedule, playbackRate), :2498-2500 (speed change), :1893-1903 (wrapCaptionLines, three-line cut), :3259 (caption maxlength 120), :3824 and :3845-3852 (draft guard, restore).
- Probes (scratch r33/cairo, summary in results.json): probe-caption-wrap.js to caption-wrap.json; probe-phone-trim.js; probe-draft-banner-edit.js; probe-draft-stale.js; probe-select-cost.js.
- design-panel/evidence/Q3/ multi-select-1280.png, scene-labels-1280.png, caption-export-captioned.png, caption-export-plain.png, caption-trim-panel.png, scene-gain-trim.png, timeline-waveform-1280.png; scratch r33/cairo/phone-trim-caption-390x844.png, multi-select-after-ctrl-1280.png.

Findings:
F1 [praise] R32 F3 (blocking) is resolved. At 390x844 with the Trim tab open, the status line sits at 725-787 px above the tab bar at 787-844 px (phone-trim-caption-390x844.png; results.json phone-trim). This matches M67 and index.html:212.

F2 [defect] Blocking. Captions lose text silently on portrait and square canvases. wrapCaptionLines keeps three lines (index.html:1902), drawSceneCaption gives no notice, and the field takes 120 characters (:3259). With a 120-character caption in the page font, 16:9 drops 0 characters, 4:3 drops 9, 1:1 drops 39 and 9:16 drops 81 (caption-wrap.json). M76 proved 16:9 only (caption-export-captioned.png). Fix the font fit, allow more lines, or warn at entry.

F3 [defect] Autosave stops while the draft banner is open. scheduleDraftSave returns while state.draftOffer is set (index.html:3824); only Restore or Discard clear it (:3848, :3854). After a second project load under the banner, the cards show "Opening shot" and the status says "Project opened", but the stored draft still holds the first project with no labels, and the banner stays (probe-draft-banner-edit.js: draftAfterSecondLoad). Restore then replaces the current work without a confirm (restoreDraft, :3845-3852). Non-blocking.

F4 [defect] Multi-select has no keyboard or touch path. sceneCardClick reads ctrl, meta and shift (:1169-1192); sceneCardKeydown handles only Enter and Space (:2734-2740); the modifier path is wired to onclick only (:2980). Phones have no modifier keys. probe-select.js (M70) tested mouse modifiers only. Non-blocking.

F5 [defect] The selection bar costs list height. One real Ctrl-click at 1280x800 grows the bulk bar from 111 to 228 px and shrinks the scene list from 300 px to 183 px (results.json select-cost; multi-select-after-ctrl-1280.png). M70 records no layout cost. Non-blocking.

F6 [defect] Preview gain ignores playback speed. The envelope runs on AudioContext seconds (index.html:1309-1316) and is scheduled once at :1413, while mainVideo plays at state.playbackSpeed (:1403, :2498-2500) with no reschedule. At 2x a 1 s fade-out is cut before it finishes; at 0.5x the last half of the scene is silent. Reasoned from code, not probed. Export plays at 1x (:2094) and is unaffected. Non-blocking.

F7 [praise] Gain and captions measure as claimed: scene 1 moves -12.0 dB and scene 2 0.0 dB (scene-gain.json export_levels_mean_dB). Fields appear in scene-gain-trim.png and scene-labels-1280.png. The 16:9 caption box is legible in caption-export-captioned.png.

F8 [claim] Waveforms draw on both Main segments (timeline-waveform-1280.png; timeline-and-draft.json timeline_waveform) and the draft cycle passes (autosave_draft). Detection rests on two fixtures: 5 of 5 cuts on the seek path and one false cut at 3.5 s on pan (detection-fixtures.json). That supports "constants unchanged" and no more.

F9 [claim] Still open, as the record says: the preview meter's zero reading (scene-gain.json open_observation) and silence from no-CORS previews through createMediaElementSource (index.html:1337-1343; M79).
