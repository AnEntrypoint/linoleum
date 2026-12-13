# Critic: Holmes, round R44

Observed:
- HEAD fbf355e, served at http://127.0.0.1:8767/site/index.html. Read R43/holmes.md, DESIGN-LOG.md M92, AGENTS.md:80, index.html:94, 1168, 3735-3765.
- Probes in /config/tmp/claude-1000/s/584290413727/scratchpad/r44/holmes/: seghit.json and seghit-rev.json (R43 probe-r43-holmes-seghit.js, forward and list-reversed two-overlay fixture); short-fwd-result.json and short-rev-result.json (probe-short.js, a 0.3 s overlay clip beside a 4 s clip); reach.json, rest.json, transport.json, banner320.json (R43 probes unchanged); cap band output from probe-cap-band.js (the probe-r44-cap.js selector at six widths); shots/*.png (shots-phone.js).

Findings:
F1 [praise] R43 F3 and F6 are closed. banner320.json: at 320x568 and 340x600 the note span's scrollWidth equals clientWidth (304 and 324 px) and the text reads in full (shots/draft-320x568.png). AGENTS.md is 29977 bytes by wc -c, as M92 states.

F2 [praise] R43 F5 is closed for the forward order. seghit.json at 1280x800 and 923x700: each clip's left, middle and right points hit that clip, and the seam point hits the later clip.

F3 [defect] Blocking. The seam fix holds only when DOM order equals time order. index.html:3735 renders segments in track-list order, and that list changes through the up and down buttons (index.html:3762-3763) and drag. The right-only extension (index.html:94) then paints over the wrong clip. seghit-rev.json: at 1280x800 and 923x700 the left point of the right clip hits the left clip. short-rev-result.json: a 0.3 s clip placed after a 4 s clip (21.4 px at 1280x800, 11 px at 923x700, 17.6 px at 1099x700) has its centre point return the 4 s clip at all three sizes. In forward order (short-fwd-result.json) it returns the clip itself. A clip narrower than 22 px cannot be pointed at, and drag or drop lands on the neighbour. R43 required that clip centres stay reachable; this fails. The M92 claim that a seam goes to the clip the pointer is over, its cost line ("a narrow clip loses 22 px of left-edge hit area"), and AGENTS.md:80 ("a seam goes to the later clip") are false for this order. Fix: render segments sorted by p.start at index.html:3735, so DOM order is time order, then re-measure both orders.

F4 [claim] Non-blocking. M92 DEFERRED names the phone draft cases at 360x640 and 390x640 only. transport.json shows 375x667 with Fullscreen 0% visible and Preview speed, Mute and Loop 67%, and 390x701 with Fullscreen 67%. shots/draft-375x667.png shows Fullscreen under the tab bar. Add 375x667 to the record. Reach after scroll still passes.

F5 [praise] Desktop reach and rest hold. reach.json: 0 of 68 seeded and 0 of 32 draft controls fail the scrolled centre test at each of 16 desktop sizes from 720x540 to 1280x923; phones fail 0 of 46 and 0 of 27. rest.json: nRestCovered and nOverlap are 0 at every desktop size, seeded and draft; lanesScroll is 218 px at rest from 540 to 923 px tall.

F6 [defect] Non-blocking. Cue labels in the band (12 px, ellipsis): an 800x600 cue shows 19 px of a 37 px word, 923x700 shows 35 px, 1099x700 shows all 57 px. The M92 DEFERRED line covers cues "shorter than about 30 px"; the 19 px case shows a fragment at a band width. Record it or tighten the rule.

Stop test: not met at HEAD because of F3 (Blocking). F4 and F6 are non-blocking record gaps.
