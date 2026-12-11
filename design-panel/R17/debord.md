# Critic: Debord (anchor), round R17

Observed:
- site/index.html:1416 (scroll to silence card), 1662 (export status, no tolerance wording), 2061 (Trim header), 1854 and 1863 (silence note, Leave out).
- m40-desktop-20261211135958/desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png; m40-phone-20261211135958/phone-05-stack-two-sources-speech.png, phone-08-overlay-tracks-b-c.png; phone-results.json and desktop-results.json (15 of 15 steps each; ovf, under-44, tiny and page errors 0).
- design-panel/evidence/M38/lanes-duplicate-1280.png; AGENTS.md:97.

Findings:
F1 [praise] The M38 and M39 fixes hold in the fresh renders. Both viewports pass all 15 steps with zero overflow, under-44 and tiny text. The phone status wraps to two unclipped lines (phone-05), and "No speech detected here" shows on the silence card (phone-05, desktop-05).
F2 [defect] R16 F2 open. desktop-05 shows Scene 7 (silence) in view while the Trim header reads "Trim · Scene 1 of 9". Line 1416 is unchanged.
F3 [defect] R16 F3 open. Line 1662 has no tolerance wording.
F4 [defect, blocking] R16 F4 is broken by fresh runs. Phone: ffprobe 33.562585 s against the displayed edit 0:33.35 (+0.21 s). Desktop: 33.386714 s against 0:33.19 (+0.20 s). The 0.1 s criterion is not reopened, but both runs exceed it. AGENTS.md:97 ("+0.01 to +0.10 s") is now stale.
F5 [defect] R16 F5 open. In desktop-08 and lanes-duplicate-1280, each overlay's control group ("1 Leave out Remove") forms one flat row, not under its clip. Binding is by number only.
F6 [defect, non-blocking] R16 F8 open, deferred. phone-08: Overlay 2's control row is cut at the pane foot with no scroll cue.
F7 [claim] R16 F7 holds. desktop-08 Trim In is 0:00.8 with burned-in 00:00:00.800. Not a defect.

Verdict: OBJECT. Blocking: F4, the export residual breaks the stated 0.1 s criterion on both fresh runs.

Requested change:
1. Find the export residual's cause with per-scene start and end timestamps. Ten scenes at +0.20 s is about 0.02 s a scene; that is a guess to test. Then log five runs per viewport with ffprobe values.
2. Update AGENTS.md:97 to the measured range.
3. Line 1662: say "matches" within 0.1 s, otherwise state the difference.
4. Line 1416: keep the Trim card in view after the speech scroll, or drop the scroll.
5. At 1280, place each overlay clip's controls under that clip.
6. (F6, non-blocking) Add a scroll cue to the lanes pane at 390.
