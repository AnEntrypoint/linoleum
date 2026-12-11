# Critic: Aristotle (anchor), round R9

Observed:
- m30-phone-20261211111220/phone-05-stack-two-sources-speech.png: transport bottom at 755 px above the tab bar; silence card 0:00.3 with Leave out and Remove in view.
- phone-05a and desktop-05a (m30-desktop-20261211111220/desktop-05a-nature-waiting-in-queue.png): identical to step 05, fold closed, no nature.webm row.
- phone-08 (named overlay-tracks-b-c): Scenes pane, not Tracks. m30-tracks-390-20261211111220.png: three overlay clips at Main scene starts.
- phone-12 "0:33.24 long; the edit is 0:33.35"; desktop-12 "0:33.01 long; the edit is 0:33.19"; ffprobe 33.235 s and 33.010 s.
- phone-results.json and desktop-results.json: 15 states each, zero overflow, zero under 44 px, zero tiny text, pageErrors empty.
- site/index.html z-index at lines 28 and 115 only; line 89 container query; AGENTS.md line 96; DESIGN-LOG.md lines 113, 1095, 1328; design-panel/R5/f52-probe.json viewport 1280x800.

Findings:
F1 [praise] R8 F1 resolved: the transport sits above the tab bar at 390 (phone-05).
F2 [praise] R8 F2 resolved: the f52 probe records 1280x800; z-index appears only at site/index.html lines 28 and 115; the F26 row is at DESIGN-LOG line 113.
F3 [praise] R8 F3 resolved: the silence card shows both action rows at 390; the label hides by the line 89 container query.
F4 [claim] R8 F4 not resolved: phone-05a and desktop-05a repeat step 05 with the fold closed, so their names promise a nature.webm row the images lack. Non-blocking.
F5 [claim] R8 F5 partly resolved: the range is in the M27 table and AGENTS; ledger line 1095 and Frontier after M27 (line 1328) still give no range.
F6 [claim] R8 F6 not resolved: DESIGN-LOG names no m28 folder as the first complete pass. Non-blocking.
F7 [praise] R8 F7 resolved: AGENTS line 96 now says the file can run "once 0.3 s long".
F8 [praise] M28 regression holds in both results files. check_floor output is not in the m30 folders and is unverified.
F9 [claim] M28 heading "the shortfall located" overstates. Single-scene runs lose 0.05 to 0.09 s with no boundary, which the 0.02 s start plus 0.01 s per boundary model does not cover. Both ten-scene renders miss 0.1 s (desktop 0.18 s short, phone 0.11 s), and the status shows it honestly.

Verdict: ACCEPT. No blocking item. F4, F5, F6 and F9 are record and label fixes.

Requested change:
- Open the fold before capturing phone-05a and desktop-05a, or rename them; rename phone-08 or capture Scenes as named.
- Put the measured range in DESIGN-LOG line 1095 and the Frontier after M27.
- Name the m28 folders as the first complete regression pass.
- Change "the shortfall located" to "the shortfall estimated".
