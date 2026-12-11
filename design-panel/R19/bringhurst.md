# Critic: Bringhurst (anchor), round R19

Observed:
- Renders m48-phone (phone-02, 05, 05a, 06, 08, 12) and m48-desktop (desktop-05, 06, 08, 12), with both results files: zero overflow, zero under-44 targets, zero tiny text, no page errors.
- Export, step 12: phone "File is 0:33.30 long; the edit is 0:33.35, within 0.1 s" (probe 33.298 s); desktop "0:33.14 ... 0:33.19" (probe 33.136 s).
- M45 evidence: statusbar-waiting-360.png (four names, two lines); lanes-overlay-390.png ("1 not played", one line).
- site/index.html: 65 (lanes fade), 111 (trim-panel scroll), 1432 (speech status), 1889 (silence note), 2019 (not played chip), 2314 (status bar).

Findings:
F1 [praise] R17 F2 stays resolved: export -0.05 s on phone and desktop, inside 0.1 s.
F2 [claim] R18 F2 (four names, two lines) is resolved in M45 evidence. The m48 renders reach only two waiting names, so R18 F7 (capture of the four-name and not-played states) is still open.
F3 [defect] R18 F3 open, non-blocking. At 390 the stack ends at y 565, where the monitor starts. The nature.webm row is cut at that edge with no fade (phone-02). The street and long rows need a scroll.
F4 [defect] R18 F4 open, non-blocking. "sections." stands alone on line 2 of the Find speech status (phone-05, phone-05a; line 1432).
F5 [defect] R18 F5 open, non-blocking. At 390 Trim shows only the In row. Out, Reset trim and Preview clip sit below the fold in a pane with no cue (phone-06; line 111).
F6 [praise] R18 F6 resolved: the active silence card and its visible note are in view at 390 (phone-05) and 1280 (desktop-05).
F7 [praise] The lanes fade shows over Overlay 2 at 390 (phone-08, phone-12).

Verdict: ACCEPT. No blocking defect. R18 and R19 are both quiet, so the stop test's two-round condition is met if the dispatcher agrees.

Requested change:
- Give the queue a scroll cue at its cut, or stop the stack above the monitor (F3).
- Reword the Find speech status so "sections." does not stand alone (F4).
- Give Trim a scroll cue, or bring Out and Preview clip above the fold (F5).
- Capture the four-name and not-played states on the build (F2).
