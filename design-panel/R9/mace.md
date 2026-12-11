# Critic: Mace (anchor), round R9

Observed:
- m30-phone phone-03-stack-after-split.png and phone-05 (390 x 844): first card's Leave out and Remove cut at the stack foot; tab "Scenes 9 · 1 waiting" wraps to two lines (index.html:2104).
- m30-phone phone-05 and phone-05a: same frame to the eye, bytes differ (md5 e8287f98 vs f4e8f225); nature.webm queued in both.
- m30-phone phone-05 Scene 7 silence card: Leave out and Remove whole; index.html:89 container query at 56 px.
- m30-tracks-390-20261211111220.png: Main 1 to 4; Overlay 1 clips at scenes 1 and 3, Overlay 2 clip at scene 2.
- m30-desktop desktop-08 and desktop-12: overlay clips under the Main scene of their source; status "File is 0:33.01 long; the edit is 0:33.19."
- m30-phone phone-12: "File is 0:33.24 long; the edit is 0:33.35."
- AGENTS.md:84, :96.

Findings:
F1 [praise] R8 F1, F2 and F3 hold: silence card whole at 390 and 1280; AGENTS.md:96 states the measured range with no cause; the harness runs past "As is" at both viewports.
F2 [praise] R8 F6 closed: m30-tracks-390 is a 390 Tracks render with three overlay clips. Overlay clips sit under the Main scene of their own source in desktop-08 and the 390 Tracks view.
F3 [defect] R8 F4 open, non-blocking: first card's Leave out and Remove are cut mid-label at the stack foot (phone-03). The stack scrolls, so they are reachable.
F4 [defect] R8 F5 open, non-blocking: the tab label wraps at 390 while a file waits (phone-03, phone-05, Tracks capture).
F5 [claim] R8 F6 not met: phone-05a is the phone-05 frame with differing bytes. The log declines a distinct capture as "same state by design"; the request was a capture after a real queue change. The duplicate adds no evidence.
F6 [claim] R8 F7 met only by record: no fixture gives a silence label at 56 px or wider, so the container-query label rule (index.html:89) is not seen in any render.
F7 [claim] The same ten-scene steps give edit totals of 0:33.35 (phone) and 0:33.19 (desktop). Both now show to 0.01 s, but the 0.16 s gap between the two edit totals is not recorded. It suggests the speech split differs between runs (F16).
F8 [claim] AGENTS.md:96 "and once 0.3 s long" reads as "at one time"; it means one M25 run was 0.3 s short.

Verdict: ACCEPT. No blocking defect in the current render. Open items F3 to F8 are non-blocking.

Requested change:
- Capture phone-05a after a real queue change, or drop it from the set.
- Keep the first card's action row whole on 390 while a file waits, or reserve its height.
- Keep the tab label on one line at 390 while a file waits.
- Record the edit-total gap between viewports for the same steps, and its cause if measured.
- Reword AGENTS.md:96 to "and was 0.3 s short in one M25 run".
