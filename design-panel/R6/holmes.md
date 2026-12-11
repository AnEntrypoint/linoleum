# Critic: Holmes (anchor), round R6

Observed:
- m24-phone/phone-01 (one file waiting, no scenes, queue open), phone-03 (four scenes, one waiting), phone-05 and phone-05a (four scenes, two waiting, "Add all as" row), phone-12 (export status); m24-desktop/desktop-05, desktop-08, desktop-12.
- r0/r5-queue-390.png (390 px, one file waiting, silence card after Find speech); r0/r5-speech-1280.png (Main lane labels).
- site/index.html:1831 (Leave out / Put back, no aria-pressed), 1638 (export status), 2178 (footer), 139 (queue max-height 40vh).
- AGENTS.md:96-98; design-panel/R5/f52-probe.json; m24-phone/phone-results.json (zero overflow, zero targets under 44 px, zero tiny text).

Findings:
F1 [praise] R5 F1 resolved as stated: with one file waiting, the silence card sits fully inside the stack at 390 px (r0/r5-queue-390.png). The queue folds to one disclosure line.
F2 [praise] R5 F2 to F4 and F52 resolved: up and down arrows at 44 px (phone-05a), Overlay named in the footer (phone-05), overlap rule at AGENTS.md:97, probe matches (10.95 px drawn, 54.95 px effective).
F3 [defect] Non-blocking: one scene card with one file waiting (phone-03) has half its Leave out and Remove row at the cut edge. The stack scrolls (desktop-05), so the actions stay reachable.
F4 [defect] Step 05 ("speech") runs no speech on either viewport: status stays on the import prompt, and desktop drops from four scenes to three with no explanation. The 390 silence evidence is r0/r5-queue-390.png, outside the M24 set.
F5 [defect] r0/r5-speech-1280.png: the 29 px and 43 px silence labels read "Silen" and "Silenc". M24 says the wider labels "keep theirs"; they are cut mid-word.
F6 [claim] AGENTS.md:96 gives "about 0.2 s"; phone-12 shows 0.3 s (0:33.7 against 0:33.4). "Vary between runs" is variance, not a cause. R5 F6 is partly resolved.
F7 [defect] With one file waiting and scenes present, the status says "choose how to add it" but the buttons sit in a closed disclosure (phone-03).

Verdict: ACCEPT. No blocking defect. R5 F1 is met for the silence card it named; the scene-card clip (F3) is non-blocking because the stack scrolls.

Requested change:
- AGENTS.md:96: state the measured spread (0.3 s seen) and say that no cause is measured (F6).
- Silence labels: hide below the glyph width or drop the word; re-measure at 1280 (F5).
- Open the waiting-file disclosure when exactly one file waits and scenes exist (F7).
- Harness: run Find speech in step 05 on both viewports and save that render (F4).
