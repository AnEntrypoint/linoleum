# Critic: Krug (anchor), round R6

Observed:
- m24-phone/phone-00-empty.png, phone-03-stack-after-split.png, phone-05a-nature-waiting-in-queue.png; m24-desktop/desktop-05a-nature-waiting-in-queue.png, desktop-08-overlay-tracks-b-c.png.
- site/index.html lines 2101-2126 (queue, both details elements), design-panel/R5/f52-probe.json.

Findings:
1. [praise] Empty screen unchanged: one blue Choose files, one URL field, "No scenes yet", one sentence. Still passes the five-second test.
2. [praise] R5 F3 resolved. With one file waiting (phone-03) there is no "Add all as" row; with two (phone-05a, desktop-05a) it appears.
3. [praise] R5 F4 resolved. The queue is two summary lines on the phone and a card shows beneath it (phone-03), with Leave out and Remove half in view.
4. [defect, non-blocking] The price of F4: once any scene exists, both folds (line 2107, 2113) are closed, so with one waiting file nothing on screen names it or offers As is / Split / Split + speech. "1 waiting" and a summary are the only cue (phone-03). Open "Waiting files" when one file waits, and drop "How each mode works" to a second place.
5. [defect, non-blocking] At 1280, "Split + speech" wraps alone onto its own row under "Add all as" (desktop-05a); the tab label still wraps to two lines (phone-05a).
6. [claim] F52 stands: the probe saved in f52-probe.json shows a 10.95 px clip with a 54.95 px hit box; left, centre and right all hit. The overlay clips in desktop-08 are drawn and labelled.

Verdict: ACCEPT (no blocking item; F4 and F5 are polish).

Requested change:
- Open the waiting-files fold when exactly one file waits, showing its name and three buttons.
- Keep "Add all as" on one row at 280 px.
