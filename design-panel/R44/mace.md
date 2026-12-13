# Critic: Mace, round R44

Observed:
- HEAD fbf355e; no repository file edited. Probes ran against http://127.0.0.1:8767/site/index.html; outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r44/mace/.
- probe-mace-r43.js (plain, draft): mace-r43-plain.json, mace-r43-draft.json. Reach is scrollIntoView then elementFromPoint at the centre; pageErrors empty.
- probe-mace-r44-rest.js (new, read-only): mace-r44-rest-plain.json, mace-r44-rest-draft.json. Scrollers reset before a centre hit test; clipped controls skipped.
- probe-r44.js: seam hit and banner at 320x568, 340x600, 360x640, 390x640. probe-mace-r44-seam.js (new): seam hit at 720x800, 1099x700, 390x844 and 320x568, lanes tab on phones.
- Screenshots: r44/mace/r44-draft-320x568-scenes.png, r44-draft-390x640-scenes.png.
- Source: index.html:94 (.seg-bc::before, right -22px), :112 (.cc-seg), :126 (.draft-bar), :224 and :256 (tab bar, phone status), :1168 (copy status), :3760 (chip), :4100-4106 (draft banner).

Findings:
F1 [praise] R43 F1 holds. Reach is 61 of 61 at desktop sizes from 720x540 to 1440x923, 29 to 40 of 29 to 40 on phones, 20 of 20 desktop and 15 to 21 of 15 to 21 phone with a draft. No page errors (mace-r43-plain.json, mace-r43-draft.json).

F2 [praise] The M92 seam fix holds. A point 5 px inside clip 1's right edge hits clip 1 and one inside clip 2's left edge hits clip 2: 1280x800 (probe-r44.js hit.inClip1NearSeam 0, inClip2NearSeam 1), and 720x800 (45 px clips), 1099x700, 390x844 and 320x568 (probe-mace-r44-seam.js in1 0, in2 1). The cue is 12 px with an ellipsis (index.html:112); at 1280x800 clientW and scrollW are both 69 (probe-r44-cap.js).

F3 [praise] R43 F4 is fixed. At 320x568 the banner text spans 304 px unclipped and at 340x600 324 px, with Restore and Discard reachable (probe-r44.js banner). The banner sits on its own row (r44-draft-320x568-scenes.png). R43 F3's 225 px bar is 89 px at 320x568 on the same two-overlay draft (probe-r44.js barH 89).

F4 [defect] Non-blocking, a record gap. In the plain (no draft) phone rest state the sticky tab bar covers controls, and M85 and M92 name only the draft cases. mace-r44-rest-plain.json: at 390x640 and 360x640 the lanes tools (Zoom timeline in, Toggle captions overlay, Import captions file) sit under the Trim tab at y 611; at 430x932 Move scene 1 down is covered at y 883, and on the lanes tab Main timeline and Overlay 1 are covered. Reach passes after scrolling (mace-r43-plain.json 390x640 lanes 29 of 29). This is the M85 and M83 trade; the owner should add these rows to DEFERRED.

F5 [claim] Deferred items re-measured, not re-argued. At 320x568 Play sequence, Next scene and Step one frame back sit at y 544 under the tab bar (mace-r44-rest-plain.json). At 390x640 with a draft, Preview playback speed, Mute and Loop sit at y 595 (mace-r44-rest-draft.json), as M92 names. At 390x844 Select scenes and Leave all out are under the sticky status at y 780 (M83). At 1280x820 to 923 the Out point handle centre is under trim-track at y 665 (M92's trim-handle entry). At 720x540 the lanes show 0 px at rest (mace-r43-plain.json lanesVis 0).

F6 [claim] Non-blocking. At 800x540 the caption cue label overflows its segment by 13 px and is hidden (mace-r43-plain.json textOver). M92 records cues under about 30 px; this 800-wide case is not measured in the record.

F7 [claim] Non-blocking wording. The copy status (index.html:1168) says the chip "says whether it plays". The chip (index.html:3760) names only unplayed clips ("not played"); a played clip's chip shows no word.

F8 [claim] Stop test: no new Blocking item. Each R43 item is either fixed and measured (F3, F4, seam, cue ellipsis) or recorded DEFERRED with a reason (F5, F8). F4, F6 and F7 are non-blocking. R44 counts as quiet (1 of 2) if the owner accepts F4, F6 and F7, or adds them to the record.
