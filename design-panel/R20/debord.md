# Critic: Debord (anchor), round R20

Observed:
- site/index.html:72-74 (.bc-clip now inline-flex, wrapping, max-width 100%), 2022-2033 (overlay chip rows), 65 (lanes fade), 2339-2343 (syncLaneCue), 821/829/839 (overlay status lines), 1438 (Find speech wording), 1702 (export status); AGENTS.md:96 (export band).
- Overlay probe (scratchpad harness/probe-items-r19c.js, run today on http://127.0.0.1:8765/site/index.html) at 390x844, 360x800 and 1280x800: the unplaced clip's Remove right edge is 365, 220 and 708 px; pane scrollWidth equals clientWidth at each; no chip overflows. Lanes scrollHeight/clientHeight: 336/237 at 390, 384/207 at 360, 288/288 at 1280. Captures: scratchpad r20/overlay-390/lanes.png, r20/overlay-360/lanes.png.
- Speech probe at 390 and 1280: status "Find speech: 5 scenes split into 3 speech and 7 silence sections."; silence card and active card inside their scroll box.
- Fresh renders m49-phone and m49-desktop: 15 of 15 steps each, zero overflow, under-44, tiny text, small inputs, page errors; phone-12 and desktop-12 read "within 0.1 s". ffprobe: phone 33.308 s against the 33.35 s edit shown (about -0.04 s); desktop 33.163 s against 33.19 s (about -0.03 s).
- Screenshots: phone-08-overlay-tracks-b-c.png, phone-05-stack-two-sources-speech.png.

Findings:
F1 [praise] R19 F9 resolved. Every overlay button sits inside .pane-lanes at 390, 360 and 1280; the unplaced Remove now sits on its own row (r20/overlay-390/lanes.png).
F2 [praise] R19 F1, F2, F3, F4, F7 and F8 hold. Zero defects in the fresh renders; the silence and active cards are in view; the status reads "within 0.1 s"; AGENTS.md:96 now covers the -0.054 and -0.056 s renders.
F3 [claim] R19 F5 (twenty M46 runs): the per-run figures are still only in the record, not in evidence.
F4 [defect] Non-blocking, R19 F6 remainder: overlay controls are numbered rows under the track, not under each clip's bar.
F5 [defect] Non-blocking: at 360 the lanes pane shows 207 px of 384 px content, so Overlay 2 and the second chip row sit below the fold; at 390 the fade dims the "Overlay 2" label (phone-08).
F6 [defect] Non-blocking, R19 request (2) not met: the chip-rectangle check lives only in the scratchpad harness, not in anything the repo keeps.

Verdict: ACCEPT (no blocking item). First quiet round after R19; the stop test needs two.

Requested change: (1) Keep the .bc-clip rectangle check at 360, 390 and 1280 in a repo-kept regression. (2) Keep the Overlay 2 label readable under the fade, or stop the fade covering labels. (3) Place each overlay row under its own clip's bar when the layout next changes (F4 remainder).
