# Critic: Cairo, round R34

Verdict: ACCEPT WITH NOTES. Blocking: none.

Observed:
- site/index.html:3395-3437 (wrapCaptionLines, drawSceneCaption), :3820 (caption field), :2466-2478 (toggleSelectMode, handleSceneCardClick), :2953-2972 (sceneCardKeydown), :4077-4092 (bulk bar), :1336-1358 (scheduleSceneGain, retimePreviewGain), :2712-2727 (setPlaybackSpeed), :398, :3019-3024, :3081-3092, :3255, :4040-4046 (draft), at HEAD a7eb3fd.
- Probes (new scripts in /config/tmp/claude-1000/s/584290413727/scratchpad/r34/cairo; harness probe-r33-layout.js reused read-only): d1280-caption.json, p390-caption.json (caption fit); sel2-390x640.json, sel2-390x844.json, sel2-360x740.json, sel2-1280x800.json (list and bar heights); tap-390.json (real mouse taps); layout-390.json, layout-390x844.json, layout-1280.json (transport and status).
- Screenshots: /config/tmp/claude-1000/s/584290413727/scratchpad/r34/cairo/d1280-base.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r34/cairo/d1280-two-selected.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r34/cairo/layout-390.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r34/cairo/layout-390x844.png.
- R33 evidence: design-panel/evidence/R33/units.json (caption, gain).

Findings:
F1 [praise] R33 F2 (blocking) is fixed for prose. The uncapped wrap (3395-3410) and the font loop (3419-3427) draw all 120 characters: units.json caption (four canvases, complete true), and d1280-caption.json prose120 (1280x720 in 3 lines, 720x1280 in 6, no overflow).

F2 [defect] Unbroken captions still lose text. A 120-character string with no spaces measures in d1280-caption.json longWord120 at textLeft -750 to textRight 2030 on 1280x720, and -2072 to 2792 on 720x1280. It is one line, so the font loop never shrinks. At 3401-3406 a word wider than maxW is still appended when the line is empty. This is the R33 F2 class with a narrower input. Non-blocking. Fix: break over-wide words, or shrink until the widest line fits.

F3 [defect] Scene list space is short, and the desktop selection cost grew. Cards are 254 px at every size. The list with nothing selected is 40 px at 390x640, 130 at 360x740, 140 at 390x844 and 250 at 1280x800 (sel2-*.json base.listH). With two selected at 1280x800 the bar goes 161 to 311 px and the list 250 to 100 px (sel2-1280x800.json; d1280-two-selected.png). M81 fixed the phone bar (120 px, sel2-390x640.json twoTapsDomClick.barH) but not the desktop cost R33 F5 raised. Non-blocking.

F4 [praise] Touch and keyboard selection work. The Select scenes toggle (4078) and tap-to-toggle (2466-2478) give "2 selected" from two real mouse taps at 390x640, with both taps inside their cards (tap-390.json tap0, tap1). Ctrl or Shift+Enter (2953-2972) covers the keyboard. R33 F4 ADAPT holds. Note: probe-r33-select.js reads .selection-count, which the build does not render (the count is .bulk-count, 4085), so its selectedText is null (select-390.json). Its 390 Delete result came from taps that missed the cards, not from the build.

F5 [praise] Preview gain follows playback speed. setPlaybackSpeed calls retimePreviewGain (2722), and scheduleSceneGain takes a rate (1336-1343). units.json gain.fadeOutAt2x ramps to 0 between 11.5 and 12 s, so a 1 s fade takes 0.5 s of audio time at 2x. This was checked by running the function, not by live playback.

F6 [defect] Draft restore still replaces work without a confirm. The banner stays until Restore, Discard or a project load (4040-4046, 3255). scheduleDraftSave runs on every history commit (398), so edits made under the banner keep rewriting the stored draft. restoreDraft (3081-3092) then applies the in-memory offer with no check and reports "Draft restored". The R33 F3 stall is fixed (3255 clears the offer), but this part is open. Non-blocking. Code-read, not probed.

F7 [praise] Transport and status fit on phones and desktop (M81 claims hold). At 390x844 the status line is at 725-787, above the tab bar at 787-844, and the transport ends at 705 (layout-390x844.json). At 390x640 the status line is static and the tab bar starts at 583 (layout-390.json). At 1280x800 the transport spans 277-394 and all seven buttons hit themselves (layout-1280.json).
