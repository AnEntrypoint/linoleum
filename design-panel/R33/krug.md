# Critic: Krug, round R33

Observed:
- site/index.html:1169-1192 (sceneCardClick: selection by Ctrl, Cmd or Shift only), :1902 (wrapCaptionLines keeps lines.slice(0, 3)), :1904-1925 (drawSceneCaption), :3254 and :3259 (maxlength 40 and 120), :3481-3489 (help list), :3722-3725 (Delete).
- /config/tmp/claude-1000/s/584290413727/scratchpad/r33/krug/p844/w390-stack-with-waiting.png and .../p640/w390-stack-with-waiting.png (probe-phone31.js at HEAD 6415dbf).
- .../r33/krug/meas/transport-1280.png (measure.js); .../r33/krug/phone-hit.js output; .../r33/krug/capwrap120.js output.
- design-panel/evidence/Q3/*.png (multi-select, scene-labels, caption-trim-panel, scene-gain-trim, timeline-waveform).

Findings:
F1 [praise] R32 F2 (Blocking) is fixed. At 390x844 the Scenes transport is at 532-705 with the tab bar at 787 (probe-phone31.js, PROBE30). At 390x640 it is at 433-606. phone-hit.js finds every transport control reachable at 844 and 360x800.
F2 [praise] R32 F6 holds: the tie copy at 360x800 wraps to two lines unclipped (probe-tie-fit.js). probe-caption.js, probe-labels.js, probe-select.js and probe-timeline-wave2.js pass on HEAD. probe-draft.js passed alone (PROBE38); one parallel run failed at its Restore click, which reads as load timing.

F3 [defect] Non-blocking. At 390x640 the sticky status bar covers the transport's third row. Statusbar 521-583; Fullscreen is 554-598 and its centre hit-tests to the status bar (phone-hit.js, key 390x640). Mute, Loop and the time readout are half hidden in p640/w390-stack-with-waiting.png. DESIGN-LOG M67 says the buttons stay clear; at 640 they do not.

F4 [defect] Non-blocking. At 1280x800 transport text overflows its buttons: Fullscreen by 34 px, the frame buttons by 7 px, Mute by 2 px (measure.js, MEAS transport overflowX). The text runs past the border in meas/transport-1280.png, multi-select-1280.png and scene-labels-1280.png. A stray empty outlined box sits right of Fullscreen. The Q3 evidence was accepted with this visible.

F5 [defect] Non-blocking, new. The caption wrap drops words without a signal (index.html:1902). At the 120-character limit (:3259), capwrap120.js gives: 16:9 at 1280x720, 3 lines, 0 words lost; 9:16 at 720x1280, 10 lines, 17 words dropped; 1:1 at 1080x1080, 5 lines, 8 words dropped. Nothing warns the user, and the export shows the cut text. Fix by fitting the font to the lines, or warn in the trim panel at the current ratio.

F6 [defect] Non-blocking. Multi-select exists only for keyboard users. state.selectedIds is written only at index.html:1169-1192, with no touch or button entry, so phone users cannot select several scenes. The help list (:3481-3489) does not mention it. Delete (:3722-3725) removes only the active scene while the bar reads "2 selected" (multi-select-1280.png).

F7 [defect] Non-blocking. Two "1x" controls sit side by side: the zoom readout in the Main label row and the transport speed select (multi-select-1280.png, scene-labels-1280.png). Rename the zoom readout.

F8 [claim] The trim waveform is not missing from the build. Four Q3 captures show an empty "Audio waveform" box (caption-trim-panel.png, scene-gain-trim.png, timeline-waveform-1280.png, scene-labels-1280.png). A live read after clicking each card found the trim canvas drawn (measure.js, trimScene1 opaquePixels 5816, trimScene2 5176). The captures predate the decode; re-shoot timeline-waveform-1280.png once the peaks settle.

F9 [claim] Carried open items have no owner disposition: the preview meter reads zero from about 0.9 to 2.0 s (design-panel/evidence/Q3/scene-gain.json, open_observation), and the cross-origin silence in DESIGN-LOG M79. The stop test should list them as owner items, not as closed.

F10 [claim] R32 F7 (360 duplicate speech screenshots) was DEFERRED to the verification pass (DESIGN-LOG M68). verification-passes.json pass1.groups has no 360 speech step, so nothing on disk closes it. I did not re-measure it; probe-speech-stack.js hard-codes the 8765 origin.

F11 [claim] No phone render or probe covers the new trim fields (label, caption, gain, fades). DESIGN-LOG M76 says the phone layout was not measured, and Q3 holds no phone capture. The trim panel is the longest pane on a phone.

Verdict: no blocking item; the R32 blocking item is resolved. Not quiet: F3 to F7 and F10 are open non-blocking defects.
