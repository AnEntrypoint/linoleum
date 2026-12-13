# Critic: Holmes, round R35

Observed:
- HEAD fe3777e: site/index.html in the working tree is byte-identical to git show HEAD:site/index.html (211,896 bytes). Probes ran against the same build.
- probe-r34-units3.js (units): url120 at 1280x720 is 4 lines, widest 1024 px, allCharsKept true; at 720x1280, 7 lines, widest 573 px. fadesAfterTrimTo2s 1/1.
- probe-split-fades.js, 1280x800, out split-fades.json (preSplitFirst, firstHalf, secondHalf): 4 s scene with fades 1.5/1.5 split at 1.0 s.
- probe-bulk-hit-identity.js, out bulk-hit-identity-head.json: 390x701, 390x761, 390x720, 390x844, restored stack.
- probe-r34-hit4.js, out hit4-head.json (13 sizes): reproduces design-panel/evidence/R34/hit-probe-restored-and-draft.json.
- probe-r34-select.js at 390x640, out select-390x640-head.json: matches evidence/R34/select-after-fix.json phone390x640.
- Code: captionTokens index.html:3400-3414, wrapCaptionLines 3415-3426; sanitizeSceneExtras calls 2313, 2389, 2411, 2655; splitSceneAtPlayhead 2916-2917; sceneFadeFactor 313-322; .tabbar 222; .bulk-bar 237.
- Records: DESIGN-LOG.md M82 (from line 2444); the original line 2449 still says "0.5 s of audio time", corrected at 2496.

Findings:
F1 [praise] R34 F4 is closed. captionTokens breaks an over-wide word at character boundaries; units show all 120 characters kept and every line within the width at 1280x720 and 720x1280 (units).
F2 [praise] R34 F5 is closed for the set paths: drag, Set In/Out, nudge and typed point each call sanitizeSceneExtras (index.html:2313, 2389, 2411, 2655). units: a 2 s trim with 2 s fades clamps to 1/1.
F3 [defect] Split at playhead is a trim write that skips the clamp, so M82's "every trim write" is untrue. index.html:2916 copies the scene's fadeOutSec onto the second half; 2917 sets s.trimOut with no sanitize, so the first half keeps both fades. split-fades.json: first half reads fadeIn 1.5 and fadeOut 1.5 on a 1 s trim; second half reads 0 and 1.5. sceneFadeFactor (313-322) then gives the first half a gain of 0.33 at 0.5 s and 0 at the cut. Non-blocking; fix: the first half takes fadeOutSec 0, and both halves are sanitized.
F4 [defect] Blocking. In the restored stack at 390x701 and 390x761 the sticky tab bar (top 644 and 704) covers the bulk bar (top 627 and 681). Select scenes is hit by the Scenes tab, Enable all and Leave all out by Trim, Remove silence by Tracks (bulk-hit-identity-head.json). The same covering is in evidence/R34/hit-probe-restored-and-draft.json (coveredRestored at 390x701 and 390x761), but M82 dispositions only the transport there. Four of five bulk buttons cannot be tapped at these sizes. This is the class of Aristotle's transport OBJECT that M82 fixed. Fix: lift the bulk bar above the tab bar at these heights, or record it as DEFERRED with a reason.
F5 [claim] Reproduced: at 390x720 and 390x844 the sticky status (top 601 and 725) covers the four bulk buttons at rest (hit4-head.json; bulk-hit-identity-head.json). The DECLINED record (Mace F3, scroll-200 clear) is accurate for the scrolled state; I do not re-argue it.
F6 [claim] probe-r34-select.js still reads .selection-count, which index.html does not render, so selectedText is null in select-390x640-head.json and select-after-fix.json. M82 says this probe replaces the stale one. Its count check does not work. The 4-to-2 Delete check (afterDelete 2, bulkBarH 161 at 390x640) is valid.
F7 [praise] Transport with a draft bar clears at 390x701, 720, 761, 844 and at 1280x800, 1280x720, 1024x768, 1000x800 and 768x1024 (hit4-head.json: coveredEmpty empty; restored covered empty). The 390x640 and 800x600 draft-bar cases stay covered, as DEFERRED in M82 records.
F8 [claim] DESIGN-LOG.md:2496 corrects the 2x fade wording (wall time versus source time). The original line at 2449 still reads "audio time". Non-blocking; the correction is on the record.

Verdict: F4 blocks the stop test. F3 and F6 need a fix or a record correction. The rest are praise or confirmations.
