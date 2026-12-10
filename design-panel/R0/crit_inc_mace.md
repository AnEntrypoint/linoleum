Anchor used: Mace et al., Principle 7 (size and space).

Observed: At 390 px the page is 1,025 px wide. The import modal sits at y=1363 on an 844 px screen (phone-01: dimmed backdrop only). Undo, Redo and export are off-screen. Targets under 44 px: 7 to 51 per state. index.html has no focus, forced-colour or reduced-motion rule.

Findings:
F1 [defect] On a phone, import, undo, redo and export cannot be reached by touch.
F2 [defect] Horizontal overflow: 1,025 px at 390 px, 120 to 230 px at 1280 px.
F3 [defect] The status line is clipped at 1280 px.
F4 [defect] A second drop during the import modal gives no message.
F5 [defect] Targets under 44 px; scene-card buttons look about 18 px.
F6 [defect] Labels and scene indices at 11 px.
F7 [premise] Focus visibility unmeasured; no Tab press recorded.
F8 [claim] No reduced-motion or forced-colors rule; effect unmeasured.

Verdict: OBJECT.

Requested change: F1 reflow controls on-screen at 360-430 px. F2 remove overflow. F3 let status wrap. F4 queue or announce the drop. F5 24 px minimum, 44 px touch. F6 12 px minimum. F7 record a real Tab sequence. F8 add both rules.