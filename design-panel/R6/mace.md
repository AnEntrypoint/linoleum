# Critic: Mace (anchor), round R6

Observed:
- phone-03-stack-after-split.png, phone-05-stack-two-sources-speech.png, phone-05b-add-all-as-is.png, phone-08-overlay-tracks-b-c.png, phone-12-export-done.png (390 x 844). phone-05a-nature-waiting-in-queue.png is byte-identical to phone-05 (cmp rc 0).
- desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png, desktop-12 status (1280 x 800). phone-results.json and desktop-results.json.
- /config/linoleum/design-panel/R5/f52-probe.json.
- site/index.html:50 (.pane-foot), :139 (.import-queue max-height 40vh), :1407 (silence card scrollIntoView, still centres on the list box), :2178 (pane-foot markup).

Findings:
F1 [defect] R5 F4, queue covers the stack: the queue now folds ("Waiting files (1): choose how to add", phone-03), so it no longer takes the stack. Still open at 390 with a waiting file: the first card (about 203 px tall) shows in a window of about 154 px, and its Leave out and Remove row is cut mid-label at the pane-foot edge (phone-03, phone-05). It scrolls, so it is reachable, but it is not whole.
F2 [defect, blocking] R5 F4 and F5, a whole silence card after Find speech with a waiting file: no capture in either viewport shows this. phone-05 and phone-05a are the same image and both read "street.webm is waiting"; step 05 is labelled "speech mode run" but has the same status and scene count (4) as step 03. The 153 of 154 px measurement in DESIGN-LOG (probe-speech-stack.js) is not saved under design-panel/R5, and its 333 to 486 box does not match the foot edge at about 514 px in phone-03. Unverified, so not resolved.
F3 [praise] R5 F6 resolved: f52-probe.json is saved. The 0.3 s overlay clip is drawn 10.95 px and has a 54.95 px effective box; left, centre and right all hit the segment. The file records no viewport width.
F4 [praise] R5 F2 holds on desktop: desktop-08 shows the B and C clips in their lanes, aligned under the Main clip span.
F5 [claim] R5 F3: the status states the file length beside the total (phone-12 "0:33.7 long; the edit is 0:33.4"; desktop-12 "0:29.2 and 0:29.2"). The phone gap is 0.3 s, more than the "about 0.2 s" in DESIGN-LOG. Non-blocking; F56 should record it.
F6 [claim] R5 F1, the phone status after Find speech reads whole: not re-checkable here, since no speech status is in this set (see F2).

Verdict: OBJECT. Blocking: F2. R5 F4 and F5 stay open until a saved 390 px render with one waiting file shows a Find speech status and a whole silence card, or its visible rect.

Requested change:
- Save the speech-stack probe output (list rect, card rect, action-row rect, status text, viewport) at 390 px with one waiting file after Find speech, under design-panel/R6.
- Make phone-05a a distinct capture taken after the queue state changes, not a copy of phone-05.
- Keep the first card's action row whole in the visible window, or give the list edge a visible scroll cue (non-blocking).
- Record the viewport in f52-probe.json.
