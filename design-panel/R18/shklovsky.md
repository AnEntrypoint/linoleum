# Critic: Shklovsky (anchor), round R18

Observed:
- Phone renders (m46-phone-20261211153921): phone-05-stack-two-sources-speech.png, phone-08-overlay-tracks-b-c.png, phone-12-export-done.png; phone-results.json (download probe 33.310480 s).
- Desktop renders (m46-desktop-20261211153921): desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png; desktop-results.json (download probe 33.143359 s).
- site/index.html 65 (data-more fade), 1435 (active card scrolled into view), 1889 (silence note), 2019 (per-clip "not played").
- AGENTS.md 96 (30 Hz draw gate; no "+0.01 to +0.10" range left).
- DESIGN-LOG.md M39, M43, M44, M45 records.

Findings:
F1 [praise] R17 F6, the blocking export residual, is resolved. Phone 33.31 s against edit 33.35 s (-0.04); desktop 33.14 s against 33.19 s (-0.05). Both are inside 0.1 s. The M43 twenty-run range (-0.073 to +0.021 s) is also inside. The criterion is not reopened.
F2 [praise] R17 F1, F2, F5 and F7 are resolved. The Overlay 1 bar sits in its row (phone-08). The status is two unclipped lines naming the waiting file (phone-05). The Overlay 2 row fades at the pane foot (phone-08). "Not played" sits on the clip (index.html 2019). The M46 captures do not show that state; it rests on the M45 probe.
F3 [defect] R17 F3 cannot be seen on this build, and R12's first-silence-card view is lost. The active card now scrolls into view (1435). In phone-05 and desktop-05 the two silence sections the status reports are below the fold, so "No speech detected here" (1889) appears in no M46 capture. Non-blocking.
F4 [claim] R17 F8 stands: a clip plays only over Main scenes of its own source. M45 records source-time matching as the choice, with its measurement. Accepted.
F5 [claim] M44's absorb shortens the following scene by any scene-end overrun, up to about 0.25 s, with no status note. M43 held that option in reserve. It is measured only on the busy-block harness. Non-blocking.
R17 F4 (DESIGN-LOG wording) is resolved by the M39 record.

Verdict: ACCEPT. No blocking item.

Requested change:
1. After Find speech, bring the first silence card into view or name its position in the status, as M12 did. Or record the M45 trade.
2. Say in the status when the absorb shortens a scene, or record the owner's choice of option (a).
3. In R19 captures, add a 360 px render and an overlay "not played" state.
