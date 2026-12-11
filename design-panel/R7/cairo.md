# Critic: Cairo (anchor), round R7

Observed:
- phone-04-import-prompt-second-source.png, phone-05-stack-two-sources-speech.png, desktop-04-import-prompt-second-source.png, desktop-05-stack-two-sources-speech.png (m25-phone, m25-desktop); phone-results.json and desktop-results.json: step 05 queue 2 to 1, scenes 4 to 9.
- design-panel/R6/tracks-390-overlays.png; design-panel/R6/speech-stack-390.json (silence card 153 of 154 px visible).
- site/index.html:78 (overlay extension), :88-89 (silence container query), :1638 (export status); AGENTS.md export bullet.

Findings:
F1 [praise] R6 F1 and F2 hold. Waiting rows fold at 390 (phone-04), Put back is at index.html:1831-1833, and the overlap rule is on disk.
F2 [praise] R6 F4 is resolved. Step 05 runs Split + speech on both viewports, and at 390 the silence card's Leave out and Remove sit inside the stack (phone-05).
F3 [praise] R6 F5 is resolved. tracks-390-overlays.png shows B and C clips at 390. The M25 phone results still read trackRows [0,0,0] because the harness does not open Tracks.
F4 [claim] R6 F3 is resolved in AGENTS ("up to about 0.3 s" fits 33.25 and 33.70 against 33.40). DESIGN-LOG M25 calls the spread "about 0.8 s", but 33.70 minus 33.25 is 0.45 s. The export status (:1638) is checked by code only.
F5 [defect] R6 F6 is open: at 390 the tab wraps to two lines while files wait. Non-blocking.
F6 [defect] R6 Krug F5 is open: at 1280 "Split + speech" sits alone on the second row. Non-blocking.
F7 [defect] New: Find speech at 390 grows the status to three lines and the stack shrinks from 360 to 332 px, so cards move under the user. Non-blocking.

Verdict: ACCEPT. No blocking defect.

Requested change:
1. Correct "about 0.8 s" to 0.45 s in the M25 record, and state that the 0.3 s bound rests on two phone runs.
2. Reserve the status height, or cap it at two lines at 390 (F7).
3. Keep the tab label on one line while files wait (F5).
4. Place "Split + speech" with the other buttons at 1280, or accept the wrap (F6).
