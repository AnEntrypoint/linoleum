# Critic: Aristotle, round R35

Observed:
- HEAD fe3777e: git status is clean, and the served app at http://127.0.0.1:8767/site/index.html is byte-identical to git show HEAD:site/index.html, so every measurement below judges HEAD.
- probe-r34-states.js (R34 harness) run at HEAD for 13 sizes; clean (scenes, no banner, scrollY 0) and draft (after reload). Output: /config/tmp/claude-1000/s/584290413727/scratchpad/r35/aristotle/p1 to p4/probe-r34-states.json.
- probe-r35-clip.js (my read-only probe): bulk-button clipping, draft transport hit tests at scroll 0 and 60 px. Output: r35/aristotle/clip.json.
- probe-r34-units3.js on HEAD site/index.html (stdout).
- PNGs: r35/aristotle/p1/draft-390x701.png (no Fullscreen button above the tab bar at y 644) and draft-390x720.png (a partial button cut at y 663).
- CSS: site/index.html:253 (.tabbar sticky bottom 0 under 719 px), :254 (statusbar sticky), :257 (body:has(.draft-bar) makes the statusbar static and the preview 96 px). DESIGN-LOG.md:2480 (M82).

Findings:
F1 [defect] Blocking. With a draft bar at 390x701 and 390x720, Fullscreen sits under the sticky tab bar at rest. p1 probe-r34-states.json draft.nonSelf: "Fullscreen preview <- SPAN.tab-main" (701) and "<- BUTTON.on" (720). Transport row 3 is at y 653-697 against tab bars at 644-701 and 663-720 (clip.json draftTransportY, draftHit0_notSelf). At scroll 60 all are clear (draftHit60_notSelf []). M82's ADAPT line says "Clear at 390 by 701, 720, 761 and 844 with the draft bar showing"; 701 and 720 are false, while 761 and 844 are clear. DEFERRED names only 640. hit-probe-restored-and-draft.json reports no cover at 701 or 720 and does not reproduce on HEAD; probe-r34-hit4.js ran at 05:14, and the R34 verdict noted an uncommitted edit at 05:12, so that run likely used an intermediate tree. Fix this case, or record it as DEFERRED with a reason.

F2 [defect] Non-blocking. The draft rule (site/index.html:257) makes the status line static at every phone width. At 390x844 with a draft it sits at y 1109-1171 (p2 probe-r34-states.json draft.status), below the 844 px viewport; clean at 844 it is sticky at 725-787. At 390x701 it is at y 976. M82 records no trade-off for the status line; its DEFERRED entry covers only the 640 case.

F3 [praise] The clean phone transport is clear at every size measured: 390x640, 701, 720, 761 and 844, 360x800, 412x915 (clean.nonSelf []). R34 F1's clean claim does not reproduce at HEAD.

F4 [praise] Desktop: at 1280x720 and 1280x800, neither clean nor draft shows a covered transport button (p3 probe-r34-states.json, nonSelf []; status clear). "Leave all out" is not clipped (clip.json bulkClipped [] at both sizes). The R34 F2 and F3 DECLINED dispositions hold.

F5 [praise] The caption and fade ADAPTs hold (probe-r34-units3.js on HEAD). For prose, long word, CJK and URL, all 120 characters are kept and every line fits the width at 1280x720 and 720x1280. A 2 s trim with 2 s fades clamps to 1 s each.

F6 [praise] Phone selection: the group wraps to 161 px with two selected. Its four buttons hit themselves after a scroll at 390x844, 640, 701, 720, 761, 360x800 and 412x915. Delete takes 4 scenes to 2 (select-after-fix.json).

F7 [claim] The Mace F9 disposition holds: "option C" does not appear in DESIGN-LOG.md. Only "option B" appears, at line 1720.

F8 [claim] AGENTS.md is 29996 bytes, 4 under the 30000 working rule (DESIGN-LOG.md:2011). AGENTS.md:119 gives a 120 px preview cap at 700 px or less, but on phones the 96 px rule wins (index.html:257). Reword it.


Verdict: OBJECT. F1 blocks S2 until it is fixed, or declined with a reason. M82's claim for 701 and 720 is not met at HEAD.
