# Critic: Evidence (Cairo), R1

Anchor used: How Charts Lie.

Observed:
- M8 results JSON; m8-floor.txt.
- Phone trim panel and lanes: zero in every phone step.
- phone-05 PNG is mid-run; its JSON is finished.
- phone-06 PNG shows the Scenes tab.
- Silence cards are grey; the IMPORT_MODES tooltip says red.

Findings:
F1 [defect] phone-05 image and JSON disagree.
F2 [defect] phone-06 is labelled trim-panel-open but has no trim panel.
F3 [defect] Phone kitchen count is 2 in M8 JSON; the F16 spread is not reproduced.
F4 [defect] "sixteen stops with five scenes" is wrong; five scenes give twenty.
F5 [defect] "0 under 44 px" omits phone trim and lanes.
F6 [defect] Tooltip says "highlighted red"; CSS draws grey.
F7 [claim] Scenes 7 and 9 are absent from the desktop-08 Main bar.
F8 [praise] Floor 12/12 matches its output.

Verdict: OBJECT

Requested change:
F1: Re-capture phone-05 after the run ends.
F2: Open the Trim tab before the phone-06 shot.
F3: Run three detections per viewport.
F4: Change the sentence to twenty stops.
F5: Measure phone trim and lanes.
F6: Change the copy to "grey".
F7: State whether scenes 7 and 9 are disabled.
F8: none
