# Critic: Mace (anchor), round R4

## Observed
- phone-05-stack-two-sources-speech.png and phone-05a-nature-waiting-in-queue.png (390 x 844, Find speech with one file waiting). Crop: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/mace-crop-p05-lanes.png.
- phone-05b-add-all-as-is.png, desktop-05 and desktop-08 (1280 x 800).
- phone-results.json and desktop-results.json (under44 zero at both sizes; no effective-hit field).
- index.html:77 (.seg-bc::before, left and right -22px); index.html:1398 (silence card scrollIntoView, block center).

## Findings
- F1 [praise] The phone status line is whole after Find speech: "no speech in." ends above the tab bar (prior F4 closed).
- F2 [praise] Desktop overlay lanes show their clips after a copy (desktop-08: Overlay 1 and Overlay 2 each show clip 1), so F43 holds.
- F3 [praise] Zero targets under 44 px at 390 and 1280 in every state; the short overlay clip gets its extension in CSS.
- F4 [defect] phone-05 and 05a: with one file waiting, the queue card fills the stack, and the overlay lane strip ("To Overlay 1 / To Overlay 2") covers the card's bottom edge, cutting its As is / Split / Split + speech / Remove row. This is the prior F5 class, still open.
- F5 [defect] phone-05 and 05a: no scene card, silence or otherwise, is on screen after Find speech. The scroll at index.html:1398 does not bring the first silence card into view in this state, so the M12 and M13 claim (silence card on screen after a run) does not hold on the phone with a waiting file. Cause not measured.
- F6 [claim] M21 (F52): the log says the harness reports an effective hit box, but phone-results.json and desktop-results.json have no such field. The 16 px clip was never created, so the 44 px hit area rests on the CSS rule, not a hit test.

Verdict: OBJECT (F4, F5).

Requested change:
- F4: keep the queue from covering the stack: cap its height so a scene card stays visible after Find speech at 390 px, and keep the lane strip out of the stack's box so no card action row is cut.
- F5: after a run, scroll the stack container so the first silence card's action row is fully visible with a waiting file; record that card's rect in the probe.
- F6: record an elementFromPoint probe at a short clip's edge, not only the CSS box.
- F1 to F3: none.
