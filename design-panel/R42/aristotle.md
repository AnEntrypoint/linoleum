# Critic: Aristotle, round R42

Observed:
- HEAD 8872d13, tree clean; no repository file changed. Read-only probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r42/aristotle/: probe-a.js (aristotle-r42.json: 16 sizes, rest and edit; reach = scrollIntoView, then elementFromPoint at centre), probe-b.js (probe-b.json: desktop 1100 to 1920 wide), probe-d.js (probe-d.json: draft bar), probe-e.js (stdout: label bottoms). Screenshots: rest-pane-720x540.png, rest-pane-1100x701.png, rest-pane-1280x720.png, lanes-rest-1280x800.png, bar-860x700-edit.png.
- CSS: index.html:104-107 (lanes-tools), 126 (draft-note), 256 and 259 (statusbar), 260-261 (band rule: nowrap row, 28 px mask at 720 to 1099). AGENTS.md:119.

Findings:
F1 [defect] Blocking. The lanes window drops off a cliff at the band's edge. At 1099x700 (band) the window is 218 px and Overlay 2 starts at 136 (probe-a, lanes). At 1100x701 it is 94 px, so only Main and the top of Overlay 1 show (probe-b "1100x701": paneH176, win94; rest-pane-1100x701.png). At 1280x720 the window is 113 px and Overlay 2 (136) and Captions (189) start outside it (probe-b). At 1280x800 Captions starts at 189 against a 193 px window. M89 counted this same failure as blocking and fixed it only in the band; the desktop rule is unchanged, and 700 to 923 px is the stop-test range.

F2 [claim] M89's caption-control ADAPT is a scroll cue, not a fix for rest visibility, and two statements in the record are wrong. At 720 to 745 wide CC starts at x 206, beyond the 200 px strip, and Captions... (256 to 346) is hidden at rest until about 866 px (probe-a, tools children; tools-800x600.png and rest-pane-720x540.png). At 800x600 CC (206 to 250) is clear of the fade zone (252 to 280); only the edge of Captions... is faded, so "the fade over the CC and Captions controls" in lanes-fade.txt is wrong. Reach passes after scrolling. lanes-window.txt's "btnsVisible 4 of 4" is the viewport test M89 correction 1 rejected. Non-blocking; correct the record.

F3 [defect] The mask is applied on every width from 720 to 1099, even where nothing overflows. At 1099x700 with captions the row is 573 px in a 579 px box, yet "Clear all caption cues" (447 to 561) sits under the fade zone that starts at 551 (probe-a, 1099x700-edit). Non-blocking.

F4 [claim] [defect] The pending note is inline on desktop only from 1024 px. In the band the bar is 87 px at 720x540 and 113 px at 860x700 and 923x700, with Discard alone on a second row (probe-d barH; bar-860x700-edit.png). 1024x700 is 61 px. That is the 112 px bar Bringhurst F5 flagged. Non-blocking.

F5 [defect] The Captions lane label is cut at the window bottom across the band. Label bottom against window: 257 against 218 at 720x540, and 240 against 218 from 800 to 1099 (probe-e; rest-pane-720x540.png). Overlay 2 is inside. Non-blocking; the lane is reached by scrolling.

F6 [defect] Phone draft banner: at rest the timestamp is ellipsised, 288 px of text in a 115 px span at 390x640 and 85 px at 360x640 (probe-a, textClip). Non-blocking.

F7 [praise] Reach holds: every visible control is reached after scrolling at all 16 sizes, 360 to 1280 wide, rest and edit (probe-a reach nulls and covers empty). No page spill (spillX 0); no overlaps at rest (probe-b).

F8 [praise] The band lanes pane holds at 300 px from 720 to 1099 (probe-a lanes paneH 300). AGENTS.md:119 now matches the CSS (sticky under 719 px, static at 700 px or less and with a draft under 760 px), so R41 F5 and F6 are verified.

Stop test: not met. F1 is Blocking. F2 and F4 need record corrections; F3, F5 and F6 are non-blocking defects for the owner.
