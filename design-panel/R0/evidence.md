# R0 evidence: the inherited Linoleum editor (commit 57e9a8e)

Artifact: /config/linoleum/index.html (single file, webjsx + Babel standalone from CDN), with sw.js and manifest.webmanifest.
Harness: /config/tmp/claude-1000/s/584290413727/scratchpad/harness/measure-states.js (puppeteer-core 24, /usr/bin/chromium, mobile emulation at 390x844 DPR 2 with touch; desktop 1280x800 DPR 1). Test sources (synthetic, ffmpeg): kitchen.webm 16.0 s, street.webm 12.0 s, nature.webm 6.0 s. Trim drag is simulated with synthetic mouse events on the handle and window.

Mobile Floor (check_floor.py --web /config/linoleum, instrument tools/measure.py, widths 360/390/430, fold 800): 7 of 12 rows hold at each width. Failing at every width: ovf == 0 (got 1055/1025/985), under44.n == 0 (got 7), tiny.n == 0 (got 5), inputZoom.n == 0 (got 2), contrast n == 0 (got 4).

Per-state measurements, phone 390x844 (state, ovf px, targets under 44px, text under 12px, inputs under 16px, header scroll/client px, preview width px, scene cards, B/C clips, status line):
| state | ovf | u44 | tiny | in<16 | header | preview w | scenes | B/C clips | status |
|---|---|---|---|---|---|---|---|---|---|
| 00-empty | 1025 | 7 | 5 | 2 | 1415/390 | 0 | 0 | 0 | Drop a video file or paste a URL to begin |
| 01-import-prompt-one-pending | 1005 | 7 | 8 | 2 | 1394/390 | 0 | 0 | 0 | Drop a video file or paste a URL to begin |
| 02-import-second-dropped-while-modal-open | 1005 | 7 | 8 | 2 | 1394/390 | 0 | 0 | 0 | Drop a video file or paste a URL to begin |
| 03-stack-after-split | 1010 | 27 | 12 | 2 | 1400/390 | 0 | 4 | 0 | kitchen.webm: 4 scenes detected (4 total) |
| 04-import-prompt-second-source | 1010 | 27 | 15 | 2 | 1400/390 | 0 | 4 | 0 | kitchen.webm: 4 scenes detected (4 total) |
| 05-stack-two-sources-speech | 1121 | 51 | 18 | 2 | 1510/390 | 0 | 10 | 0 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |
| 06-trim-panel-open | 1121 | 51 | 18 | 2 | 1510/390 | 0 | 10 | 0 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |
| 07-trim-dragging-in-handle | 1121 | 51 | 19 | 2 | 1510/390 | 0 | 10 | 0 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |
| 08-overlay-tracks-b-c | 1121 | 51 | 18 | 2 | 1510/390 | 0 | 10 | 2 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |
| 09-after-undo | 1121 | 51 | 18 | 2 | 1510/390 | 0 | 10 | 1 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |
| 10-after-redo | 1121 | 51 | 18 | 2 | 1510/390 | 0 | 10 | 2 | Split: 3 scene(s) re-cut into 3 speech and 3 silence segment |

Per-state measurements, desktop 1280x800:
| state | ovf | u44 | tiny | in<16 | header | preview w | scenes | B/C clips | status |
|---|---|---|---|---|---|---|---|---|---|
| 00-empty | 135 | 7 | 5 | 2 | 1415/1280 | 680 | 0 | 0 | Drop a video file or paste a URL to begin |
| 01-import-prompt-one-pending | 114 | 7 | 8 | 2 | 1394/1280 | 680 | 0 | 0 | Drop a video file or paste a URL to begin |
| 02-import-second-dropped-while-modal-open | 114 | 7 | 8 | 2 | 1394/1280 | 680 | 0 | 0 | Drop a video file or paste a URL to begin |
| 03-stack-after-split | 120 | 27 | 12 | 2 | 1400/1280 | 680 | 4 | 0 | kitchen.webm: 4 scenes detected (4 total) |
| 04-import-prompt-second-source | 120 | 27 | 15 | 2 | 1400/1280 | 680 | 4 | 0 | kitchen.webm: 4 scenes detected (4 total) |
| 05-stack-two-sources-speech | 230 | 47 | 17 | 2 | 1510/1280 | 680 | 9 | 0 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 06-trim-panel-open | 230 | 47 | 17 | 2 | 1510/1280 | 680 | 9 | 0 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 07-trim-dragging-in-handle | 230 | 47 | 18 | 2 | 1510/1280 | 680 | 9 | 0 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 08-overlay-tracks-b-c | 230 | 47 | 17 | 2 | 1510/1280 | 680 | 9 | 2 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 09-after-undo | 230 | 47 | 17 | 2 | 1510/1280 | 680 | 9 | 1 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 10-after-redo | 230 | 47 | 17 | 2 | 1510/1280 | 680 | 9 | 2 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 11-export-rendering | 234 | 47 | 17 | 2 | 1514/1280 | 680 | 9 | 2 | Split: 3 scene(s) re-cut into 3 speech and 2 silence segment |
| 12-export-done | 97 | 47 | 17 | 2 | 1377/1280 | 680 | 9 | 2 | Export complete — download started |

Touch reach on the phone (layout box, CSS px, viewport 390x844):
- Import modal box: x=522, y=1363, w=351, h=292. The viewport is 390x844, so the box is outside the screen. The import choices were not tappable; the harness fell back to a script click and logged "touch-click failed".
- Undo button at x=574, y=34 (outside 390 wide). Redo at x=640.
- Download video (export) rect on the phone: {"x":1007,"y":31,"w":128,"h":31,"right":1135,"bottom":62}. A touch click on it failed in the harness ("Node is either not clickable or not an Element").
- The three columns (stack 280 px, preview flex, trim 320 px) sit side by side; the preview is 0 px wide on the phone and the trim panel starts at x=280.

Desktop 1280x800 reach: header content is 1415 to 1514 px wide in a 1280 px viewport; the status line is clipped at the right edge ("Split: 3 scene(s) re-cu..."). Export rect: {"x":1007,"y":31,"w":128,"h":31,"right":1135,"bottom":62}.

Silent drop: a second video dropped on the window while the import prompt is open never gets a prompt or a message. Code: loadFile and loadURL return at once when state.pendingImport is set, and the window drop handler calls loadFile. In the desktop run, nature.webm was never imported. The status line showed no message.

Export: the desktop run exported linear-edit.webm (VP9 video, Opus audio, 27.96 s) with status "Export complete — download started". The overlay copy/undo/redo steps measured: B/C clips 2 after copying, 1 after one undo, 2 after redo.

Screenshots (absolute paths): /config/tmp/claude-1000/s/584290413727/scratchpad/r0/phone/phone-00-empty.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/phone/phone-01-import-prompt-one-pending.png (dimmed backdrop, no visible modal), /config/tmp/claude-1000/s/584290413727/scratchpad/r0/phone/phone-05-stack-two-sources-speech.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/desktop/desktop-03-stack-after-split.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/desktop/desktop-05-stack-two-sources-speech.png (9 scenes from 2 sources; silence cards in red; status clipped), /config/tmp/claude-1000/s/584290413727/scratchpad/r0/desktop/desktop-07-trim-dragging-in-handle.png (trim strip and scrub preview during drag), /config/tmp/claude-1000/s/584290413727/scratchpad/r0/desktop/desktop-08-overlay-tracks-b-c.png (tracks B and C are 24 px rows with 14 px bars and no clip labels), /config/tmp/claude-1000/s/584290413727/scratchpad/r0/desktop/desktop-11-export-rendering.png.

Not measured in R0: the measure.py "contrast" preset on the whole page (only check_floor's count was taken); the speech-mode quality on real speech (the test audio is synthetic noise bursts); export on the phone (not reachable by touch); reduced motion.
