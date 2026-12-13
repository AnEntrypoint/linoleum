# Critic: Aristotle, round R41

Observed:
- HEAD a9745ad, tree clean. Read-only probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r41/aristotle/: probe-a.js (probe-a-results.json, 14 empty-state sizes, lanes tools and status), probe-c.js (lanes pane with the caption project; lanes-720x560.png, lanes-800x600.png), probe-b4.js (URL add under the restore banner; b4-banner-390x640.png and five more sizes), probe-g.js (draft-state reach at six sizes), probe-f.js (phone Fullscreen at start, centre and end; fs-390x640.png). probe-b*.js: a resize that toggles isMobile reloads the page in puppeteer (marker lost, probe-b3-results.json), so those resets are a harness artefact; plain resizes keep state.
- Code: index.html:4074 (pending note shown only while scenes exist), :4412 (beforeunload), :259-260 (statusbar and lanes-tools rules). AGENTS.md:119.
- The R40 evidence files (s3, lanes-window, phone-note) were not re-run; lanes-window.txt is contradicted by F3.

Findings:
F1 [praise] R40 F4 is closed. The restore note at 390x640 is 374 px wide and not clipped (probe-b4 barNote; b4-banner-390x640.png). Restore and Discard are reached at all six draft sizes (probe-b4 restoreReach, discardReach).
F2 [praise] R40 F3 is answered while the session runs: the pending note shows at every size (probe-b4 barNote, 390 to 1280 px). After a reload the edits are gone and the banner has no note (probe-b afterReload: cards 0, note []). The only warning then is beforeunload (index.html:4412). This is the recorded trade-off; no new blocker.
F3 [defect] Blocking. The lanes tools clip the caption controls at 720 to about 865 px. The strip is the pane width, viewport minus 520 px (probe-c: 200 px at 720, 280 at 800), and its content is 486 px (probe-a scrollWidth). At rest CC sits at x 206 to 250 and Captions... at 256 to 346 relative to the strip. At 720 both start past the edge; at 800 Captions... shows as "Ca" (lanes-800x600.png). lanes-720x560.png shows Zoom, minus, 100%, plus and no scroll cue. Reach passes after scrolling (probe-a toolsReach, probe-g), so the fault is the clipped control. M88's "four of four visible" (lanes-window.txt) counted viewport bounds, not the strip, so that ADAPT claim is wrong. Captions... is fully visible only from about 866 px wide.
F4 [defect] Status line below the fold at phone heights. At 390x640 it is static at y 1002 (probe-a) and at 1036 with a draft (probe-b4 statusReach). Action outcomes such as "Draft restored" have no visible channel there. M88's DEFERRED entry covers desktop heights only.
F5 [claim] M88's DEFERRED reason for Fullscreen at 390x640 with a draft ("blocked by tab-main") holds only at block end. It is reached at start and centre (probe-f: hit self) and covered by tab-main at end. Correct the record.
F6 [claim] AGENTS.md:119 still reads "statusbar is sticky ... under 719px". The build is static at 390x640 (probe-a) and at 390x701 with a draft (probe-b4). M88 says the clause was matched to the CSS; it was not.
F7 [claim] Main timeline is 90 px wide at 720 (probe-c, timeline w 90) and the status line sits at y 901 at 720x540 (probe-a). Both are DEFERRED and confirmed as measured; not re-argued.
F8 [praise] The band holds: lanes pane 240 px at 720x560, 760x600 and 800x600 (probe-c); no horizontal page spill at any size (probe-a spillX 0); draft-state controls at 720x540 and 740x600 are reached after scrolling (probe-g).

Stop test: not met. F3 is Blocking. F4 to F6 need owner entries, and F5 and F6 are corrections to M88.
