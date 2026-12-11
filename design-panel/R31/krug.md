# Critic: Krug, round R31

Observed:
- site/index.html:193 (scenes monitor 18vh), :223 (phone transport wraps; import-queue flex 0 0 auto; pane heights under 760 px), :1894-1898 (tie copy; post-export scroll block start), :1891 ("within 0.1 s"), :2959 (stack-list, no scroll cue; cues only at :2881, :2996, :2999).
- evidence/M61/w390-stack-with-waiting-fixed.png, w390x640-stack-with-waiting-fixed.png, w390x640-tracks-lanes-fixed.png, w390-tagged-card-after-export-load.png; evidence/M61/probe-results.json (fixedStack390, fixedStack360, short640, fixedRestQueue390, tieProbe360_390).
- m80 phone-results.json steps 03, 05, 05a, 12, 12b, 12h (rects.mainVideo, status); m80 phone-12b-export-scenes.png, phone-12h-tagged-card.png, phone-05a-nature-waiting-in-queue.png; m84-844/stack/w390-stack-with-waiting.png.

Findings:
F1 [praise] R30 F5 sliver fixed. probe fixedStack390: stackList 453-565, firstCard 461-715; w390-stack-with-waiting-fixed.png shows card 1 with header and move buttons. fixedStack360 has the same rects, but there is no 360 PNG.
F2 [praise] R30 F6 header fixed for the tagged card: w390-tagged-card-after-export-load.png and m80 phone-12h show "Scene 4 · kitchen.webm 0:04.0 Planned cut 0.13 s" with header visible.
F3 [praise] Tie copy (index.html:1894) names two scenes and counts three or more. tieProbe360_390: three names fail at 360 (lines 3, fits false); "3 scenes" fits.
F4 [praise] Short phones (640 px): both overlay labels sit inside the lanes window (w390x640-tracks-lanes-fixed.png; short640 restFixed labels 594-628 and 707-741 inside 519-778). Queue first row whole at rest (fixedRestQueue390 firstRowRest 433-514 inside scroller 358-519).
F5 [defect] Blocking. The Scenes-tab video preview is 62 x 35 px on every phone capture with scenes (m80 steps 03, 05, 12b, 12h: rects.mainVideo w 62, h 35; m84-844/stack PNG). Cause: monitor 18vh (:193) minus a transport that wraps to 117 px (:223; m80 transport h 117), leaving 35 px. At 640 px the preview is 0 px and Prev/Play/Next start at the fold (short640 stackFixed paneScenes 313-613; w390x640-stack-with-waiting-fixed.png). It predates M61 (same CSS at 0177315), but M61's floor claim measured lists and labels, not the video. Fix: a floor for the monitor or a one-row transport under 719 px, then re-measure mainVideo.
F6 [defect] Non-blocking; R30 F6 residual. After export, the card shown in m80 phone-12b-export-scenes.png has no header in view. index.html:1898 scrolls to block start, which cannot reveal a card taller than the 112 px list.
F7 [defect] Non-blocking; R30 F7 still open. m80 phone-05 and phone-05a are byte-identical (md5 b25541dc...); the image shows "Finding speech... 0%" while results step 05a says "Find speech: 3 scenes split...". m83-640/rest/w390-queue-end.png is byte-identical to the 844 px capture (md5 9741bf...), so no 640 queue evidence exists.
F8 [claim] Carried, non-blocking. The 112 px scene list cuts a card at the preview edge with no more-below cue (:2959; m84 stack PNG). Overlay 2 stays below the 844 px window (m84 rest lanes PNG), an owner item.
F9 [claim] Non-blocking. With scenes present the waiting file folds into a closed disclosure (w390-stack-with-waiting-fixed.png); adding it needs a tap the status line only hints at.
F10 [claim] Non-blocking. The loaded export (m80 step 12) shows a 0.13 s planned cut, about twice the 0.03 to 0.08 s band cited in DESIGN-LOG M61. It is labelled on the card, so the trade is visible. The "within 0.1 s" copy (:1891) accepts gaps wider than the AGENTS.md export band.

Verdict: OBJECT. Blocking: F5.
