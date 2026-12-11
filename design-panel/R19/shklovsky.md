# Critic: Shklovsky (anchor), round R19

Observed:
- Phone renders (m48-phone-20261211160905): phone-05-stack-two-sources-speech.png, phone-08-overlay-tracks-b-c.png, phone-12-export-done.png; phone-results.json.
- Desktop renders (m48-desktop-20261211160905): desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png; desktop-results.json.
- site/index.html 65 (data-more fade), 71 (bc-note nowrap), 1424 and 1435 (first silence card active and scrolled into view), 1571 to 1617 (carryOverrun absorb), 1684 to 1696 (export status), 2019 (not played chip).
- design-panel/evidence/M45 lanes-overlay-390.png and statusbar-waiting-360.png (pre-R19 captures).

Findings:
F1 [praise] R18 F1 resolved. File 0:33.30 against edit 0:33.35 (phone-12); 0:33.14 against 0:33.19 (desktop-12). The status now states the match, from a probe of the downloaded file (1684, 1696).
F2 [praise] R18 F3 resolved. The first silence card (Scene 7, 0:00.3, "No speech detected here") is active and in view at both sizes (phone-05, desktop-05).
F3 [praise] R18 F2 and F4 resolved. The Overlay 2 fade sits at the pane foot (phone-08); the waiting line wraps unclipped (phone-05); the note reads "Overlay clips play over Main scenes of their own source" (phone-05, desktop-08).
F4 [defect, non-blocking] R18 F5 still open. The absorb (1571 to 1617) shortens a scene by its overrun with no status note; the status reports only the total.
F5 [defect, non-blocking] Overlay actions leave the status stale. desktop-08 and phone-08 both read "nature.webm: added as one scene, 10 scenes in the stack" with two overlay clips placed.
F6 [claim] R18's requested captures are absent. M48 has no 360 px render and no "not played" state. The not-played nowrap fix (71, 2019) is read from code only; M45 lanes-overlay-390.png predates it.

Verdict: ACCEPT. No blocking item, so R19 is quiet.

Requested change:
1. Note in the export status when the absorb shortens a scene, or record the owner's choice of option (a).
2. Give overlay actions a status line, or record the deferral as final.
3. Add a 360 px render and an overlay "not played" capture to R20.
