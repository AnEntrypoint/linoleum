# Critic: Krug (anchor), round R26

Observed:
- site/index.html 2377-2378 (trackVideoB and trackVideoC muted), 1543 (B and C gain 0 in export), 1764-1765 (tie naming), 270 and 292 (cut tags), 159 (.queue-list, no max-height), 2289-2312 (queue scroller, cue outside).
- m61-phone-33: phone-02, phone-02b, phone-08, phone-12, phone-12h, phone-13. Result JSON for m61 and m62 runs.
- linear-edit.webm per-second means (ffmpeg volumedetect): m60-phone-30 (pre-fix) 4-8 s -11.9 dB vs 12-16 s -15.0; m61-phone-33 -14.7 vs -14.9; m61-phone360-33 -14.9 vs -14.95; m61-desktop-33 -15.45 vs -14.90.

Findings:
F1 [praise] R25 F2 resolved. The copy is muted in preview (02y: B and C muted true) and its export gain is 0 (line 1543). Overlap span 4-8 s against no-overlay 12-16 s: phone -14.7 vs -14.9 dB (pre-fix -11.9 vs -15.0), 360 -14.9 vs -14.95, desktop -15.45 vs -14.90.
F2 [praise] R25 F3 resolved. The DEFERRED is withdrawn; the silent default ships, and line 1543 stays the single switch.
F3 [praise] R25 F1 and F4 hold. The cue sits outside the scroller (02x: cue 388-412, box bottom 413). Status fits (scroll equals client at 390, 360, 1280). The "Planned cut" card matches the status. Tags survive Remove, card click, undo and redo (12c-12f).
F4 [claim] R25 F5 stands; non-blocking.
F5 [claim] The twenty-run band recomputed from m62 results is -0.074 to -0.020 s, as M55 says. But desktop runs 3, 4 and 6 exported 21.19 s edits: street.webm was still waiting at step 05, so the street import and Find speech never ran. M55 omits this. Timing per run holds.
F6 [claim] The not-played chip ships without a capture, and tie naming (line 1764) is read only. Deferral acceptable; capture next round.
F7 [claim] phone-02b: the scrolled queue crops the mode-button row flush at the scroller top, with no "More above" cue. Non-blocking.

Dispositions: overlay sound ADAPT, queue scroller, tie naming and overlay-only undo tags are accepted. The 30000-byte limit DECLINED is not a design matter, so I give no view. carryOverrun stays with the owner.

Verdict: ACCEPT. No blocking item. R25 F2, the blocking item, is resolved and measured. R26 is quiet; the two-quiet-round test still needs R27.

Requested change (non-blocking):
1. Add the 21.19 s runs and the missed street import to M55.
2. Capture the not-played chip at 390 px.
3. Give the scrolled queue a "More above" cue or a top fade.
