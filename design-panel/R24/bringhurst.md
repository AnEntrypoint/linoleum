# Critic: Bringhurst (anchor), round R24

Observed:
- Phone renders m55-phone-24/ (phone-02, phone-08, phone-12, phone-12b, phone-13, phone-13b), desktop m55-desktop-24/ (desktop-08, desktop-12), 360 px m55-phone360-24/ (phone-02, phone-12).
- /config/linoleum/site/index.html:1561 and :1761 (status scene number from enabledOrderedScenes), :2318 and :2362 (cards numbered from orderedScenes), :156-157 (queue cue), :1756-1757 (largest cut).

Findings:
F1 [praise] R23 F1 and F3 closed: the export status fits two lines at 390 and 360 with no overflow, and the card tag reads "Shortened 0.08 s at export" (phone-12, desktop-12), the same word as the status.
F2 [praise] R23 F5 and F6 closed: overlay ticks match their bars (desktop-08, phone-08); chip numbers sit clear of the playhead (phone-08 chip at x 134 against 98; desktop-08 at 440 against 379).
F3 [defect, blocking] The status and the cards count scenes differently. Lines 1561 and 1761 count enabled scenes only; the cards (2362) count the whole stack. With a left-out scene before the largest cut, "on scene N" names the wrong card. No render leaves a scene out, so the renders cannot show it.
F4 [claim] R23 F4 partly closed. The More below cue at 390 and 360 meets its blocking condition. The file rows and "Add all as" stay behind the scroll: at 390 "Add all as" is out of view (phone-02), and the cue sits over the first row's buttons. M52 gives no reason for not moving the rows up. Non-blocking.
F5 [claim] R23 F7 open: no capture shows scene 4's tag. Phone-12 shows scene 3 also at 0.08 s beside a status naming scene 4 at 0.08 s, with no tie wording. Non-blocking.
F6 [claim] OVERRULE for item 7 accepted: overlapsOnA plays a clip only over Main scenes of its own source (AGENTS.md), so the same-source render cannot show a difference. The cut-floor OVERRULE is accepted, but a 0.01 s cut is under one frame and still counts in "9 shortened". The DEFERRED items (AGENTS byte limit, carryOverrun owner ruling) are accepted.

Verdict: OBJECT. Blocking: F3.

Requested change:
- F3: take the status number from the card order (orderedScenes); add a render with one scene left out before the largest cut.
- F4: collapse the queue legend or move the rows up, keep "Add all as" in view at 390, or record why not.
- F5: capture scene 4's card; word a tie when two cuts show the same value.
- F6: count and tag only cuts of at least one frame, or word sub-frame cuts as held to length.

R24 is not quiet, so the quiet-round count restarts after the fix.
