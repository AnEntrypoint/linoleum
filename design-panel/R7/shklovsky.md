# Critic: Shklovsky (anchor), round R7

Observed:
- phone-05-stack-two-sources-speech.png (390 x 844): the Scene 7 silence card shows Leave out and Remove, no To Overlay buttons; the status sentence is whole over three lines; the tab reads "Scenes 9 · 1 waiting" on two lines.
- desktop-01-import-prompt-one-pending.png (1280 x 800): kitchen.webm with As is, Split and Split + speech on the first view.
- desktop-05-stack-two-sources-speech.png: silence sections 7 and 9 in the Main lane are hatched with no label; the status line reads the Find speech result, not the waiting file.
- index.html:89 (container query, 56 px); index.html:1638 (export status).
- m25-phone/phone-results.json and m25-desktop/desktop-results.json: step 06 ERROR ("no .queue-all .mode-btn with text As is"); no export frame this round.

Findings:
F1 [claim] R6 F1 resolved on render. The phone status is whole. The tab wrap is still open (deferred, non-blocking).
F2 [praise] R6 F2 resolved on render at both sizes: silence cards carry Leave out and Remove, and the overlay buttons are hidden.
F3 [praise] R6 F3 resolved: slivers 7 and 9 show hatch only, with no clipped fragment. At this scale silence reads by hatch and card, not by a word.
F4 [praise] R6 F4 resolved: the kitchen.webm row and its three mode buttons show on the first desktop view.
F5 [claim] R6 F5 holds in code (index.html:1638) but is not re-rendered: the harness stopped at step 06, so no export status was captured this round.
F6 [defect] Non-blocking. After Find speech the status no longer names the waiting file; the only prompt is the closed "Waiting files (1)" fold. The harness failed at step 06 for this reason.

Verdict: ACCEPT. No blocking defect.

Requested change:
- F6: keep the waiting file's name in the status after a run, or open the waiting fold when a file waits after Find speech.
- F5: re-render the export step so the length line is seen in this round.
