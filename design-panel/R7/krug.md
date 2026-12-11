# Critic: Krug (anchor), round R7

Observed:
- m25-phone/phone-00-empty.png, phone-03-stack-after-split.png, phone-05a-nature-waiting-in-queue.png; m25-desktop/desktop-05a-nature-waiting-in-queue.png.
- site/index.html lines 2094-2127 (ImportQueue), line 698 (waiting status), line 2087 (tab label); design-panel/R5/f52-probe.json; DESIGN-LOG.md M25.

Findings:
1. [praise] Empty screen still passes the five-second test: one blue Choose files, one URL field, "No scenes yet" (phone-00).
2. [praise] R6 F1 to F3 hold: "Add all as" is absent with one file waiting (phone-03) and the queue is two summary lines.
3. [claim] R6 F6 (F52) stands. The probe JSON shows a 10.95 px clip with a 54.95 px hit box; left, centre and right hit.
4. [defect, non-blocking] R6 F4 is not resolved; it was overruled. The log says the status line names the waiting file. Line 698 sets that, but in phone-03 the status reads "kitchen.webm: 4 scenes found" and the fold is closed. Only "1 waiting" and a small triangle row offer the choice. The overrule is fair on space (opening costs about 90 px of a 153 px stack), but the claim about the status is untrue in the render.
5. [defect, non-blocking] R6 F5 is open. The tab still wraps ("Scenes 4 · 1 waiting", phone-03, phone-05a). The "Add all as" row was not re-measured at 280 px.
6. [defect, non-blocking] On the phone the first card's Leave out and Remove are cut at the stack edge (phone-03).

Verdict: ACCEPT (no blocking item; F4 to F6 are polish).

Requested change:
- Make the waiting-file status persist until the file is added, or correct the log's claim.
- Shorten the tab label to "Scenes 4 +1".
