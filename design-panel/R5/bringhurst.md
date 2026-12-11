# Critic: Bringhurst (anchor), round R5

Observed:
- desktop-01-import-prompt-one-pending.png: first run, mode gloss open; it ends "network the first time it runs."; the kitchen.webm row sits below the capped queue, cut at its top edge.
- desktop-05-stack-two-sources-speech.png: gloss folded (index.html line 2104, open only with no scenes); "Split + speech" alone on row two; "S" half-glyphs on silence slivers at about x 867 and 948.
- desktop-05 and desktop-08 lanes, zoomed: "0:00" clears the playhead (index.html line 74, padding-left 4px).
- phone-01 and phone-05: queue complete; tab reads "Scenes 9 · 1 waiting"; status ends "no / speech."
- phone-08 (named overlay-tracks) shows the Scenes tab; no phone Tracks render.
- index.html lines 50, 132, 139: pane-foot, status and mode-keys at 12 px; no 13 px rule.

Findings:
F1 [praise] R4 F1 is resolved for the text: the gloss ends on its last word in the first-run desktop view and on the phone. Folding it once a scene exists keeps it out of the stack view.
F2 [defect] Desktop first run: the open gloss pushes the kitchen.webm row below the 34vh queue cap, with no fade or scroll cue. Non-blocking: the text is whole and "Add all as" acts on every file.
F3 [defect] R4 F3 is open on desktop: "Split + speech" stands alone on row two; "cuts." and "scenes." are orphans in the open gloss; phone status "speech." and foot "reorder." are one-word lines.
F4 [defect] R4 F5 is open: running text stays at 12 px.
F5 [claim] R4 F2 is closed: the "0" clears the playhead by about 3 px.
F6 [claim] R4 F4 is partly closed: the phone "+1" is now "1 waiting"; desktop still shows "SCENES (9/9)" beside "1 waiting".
F7 [defect] Silence slivers under about 0.5 s draw half-glyph "S" labels that spill past their edges.
F8 [claim] Phone overlay lanes remain unrendered; the harness gap from M5 is still open.

Verdict: ACCEPT. No blocking defect. The R4 blocking item (F1) is resolved for the text. F2 to F4, F7 and F8 are non-blocking.

Requested change:
- Desktop: keep the gloss closed while a queue row exists, or let the queue show its first row; add a bottom fade to the queue.
- Bind "cuts.", "scenes.", "speech." and "reorder." with non-breaking spaces; keep "Split + speech" on the bulk row at 1280 px.
- Set pane-foot, status and mode-keys to 13 px.
- Drop the label on silence slivers narrower than the label.
- Render the phone Tracks tab in the harness.
