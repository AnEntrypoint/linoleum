# Critic: Cairo (anchor), round R11

Observed:
- site/index.html:1905-1927 (TimelineTrack lane: placement 1908-1915, skip 1925, width 1927), 1917-1920 (unplaced count and title), 869-900 (syncTracksBC match at 889), 1438 and 2262 (export and preview match), 816-826 (copySceneToTrack), 1758 and 1777 (Main trim edits, which touch no overlay clip).
- AGENTS.md:84.
- m31-phone-20261211112737/phone-08, phone-04, phone-05; m31-desktop-20261211112737/desktop-04, desktop-08; m31-two-1280-20261211112223.png; m31-two-390-20261211112223.png; both results JSON.

Findings:
F1 [praise] R10 F2 resolved: step 08 opens Tracks at both sizes (trackRows [64,53,53]); desktop-08 Overlay 1 sits at x 432 over Main scene 2.
F2 [praise] The two-source fixture holds at both sizes (1280: x 704 and 378; 390: x 258 and 98).
F3 [defect] Blocking. R10 F7 is only partly resolved. The lane places a clip by its first frame alone (1911, 1917, 1925) and draws its full trimmed length (1927). Trace: copy kitchen 4-8 to Overlay 1, then move Main In to 5 (1758, 1777 touch only Main). The lane hides the clip and the title at 1920 says "not played", but syncTracksBC (889) matches absolute time 5 inside [4, 8) and plays it for 3 s. The reverse (Main Out at 6) draws 4 s and plays 2 s. AGENTS.md:84 ("never play it") is wrong. Code trace, not rendered.
F4 [defect] Open, deferred: phone-04 and phone-05 tab labels wrap; desktop-04 "Split + speech" sits on row two; phone-05 status runs three lines.
F5 [claim] R10 F3 resolved by measurement: phone-12 +0.09 s, desktop-12 +0.06 s against the edit total; thin margin.

Verdict: OBJECT. Blocking: F3 (lane and title disagree with what syncTracksBC plays).

Requested change:
1. In TimelineTrack, draw one lane segment per overlap of each clip's range with each enabled Main scene of its source, positioned and sized by the overlap; count clips with no overlap in the title. Use the same predicate as syncTracksBC.
2. Correct AGENTS.md:84 to the overlap rule.
3. Add a harness fixture: move a Main In point past a copied clip's trimIn, then capture the lane and the overlay element's playing state at sequence 0 and 2 s.
4. F4 stays deferred as layout polish.
