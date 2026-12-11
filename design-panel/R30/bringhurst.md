# Critic: Bringhurst, round R30

Observed:
- Evidence base: /config/tmp/claude-1000/s/584290413727/scratchpad/r0 (paths below are relative to it); design-panel/evidence/M60 is /config/linoleum/design-panel/evidence/M60.
- Loaded runs: m73-phone360-load and m74-phone-load, phone-results.json (keys 02x, 02y, 08, 12, 12c, 12h, 13x; pageErrors []).
- Renders: m73-phone360-load/phone-08-overlay-tracks-b-c.png; m74-phone-load/phone-08-overlay-tracks-b-c.png; evidence/M60/w390-tracks-lanes-label-fixed.png; m73-phone360-load/phone-12-export-done.png; m74-phone-load/phone-12-export-done.png; m74-phone-load/phone-12h-tagged-card.png; m74-phone-load/phone-02-import-second-dropped-while-modal-open.png; m73-phone360-load/phone-02b-queue-scrolled.png; evidence/M60/w390-queue-end-fixed.png; m75-desktop-filter/w1280-queue-end.png and w1280-tracks-lanes.png.
- Code: site/index.html:70 (track-label, no top padding), :77-79 (.bc-clip gap 4 px, buttons min 44 px), :149-150 (status and status-waiting clamped to two lines), :213 and :223 (filter 140 px, queue flex), :1893-1895 (tie phrase), :2618 (overlay label), :2971-2972 (muted), :3001 (waiting line). AGENTS.md:110.

Findings:
F1 [praise] R29 F4 holds. "silent" renders whole in the first lanes window at 360 and 390 px (m73 and m74 phone-08; evidence/M60/w390-tracks-lanes-label-fixed.png). The label box ends at 693 css, the window bottom, so it has no slack.
F2 [praise] R29 F7 and F8 hold. The desktop placeholder reads "Filter scenes…" whole at 1280 px (w1280-queue-end.png). At rest the first queue row is whole at both widths: results 02x firstRowTop 432, cueTop 518 (m73 and m74).
F3 [praise] Overlay copies stay muted: 02y b and c true at both widths (index.html:2971-2972).
F4 [praise] Cut notes now measured at 360 px: 12c n 7 (m73) and n 8 at 390 (m74), 33.72 s edit, zero pageErrors. The live tie fits two lines at 390 (m74 phone-12-export-done.png; statusText "largest planned cut 0.08 s on scenes 5 and 6.").
F5 [defect] Non-blocking. Overlay rows are 48 px taller at 360 (08 trackRows [64,161,161] against [64,113,113]). 48 px is one 44 px button row plus the 4 px .bc-clip gap (index.html:77, 79), so "Remove" probably wraps to its own line at 360. Not seen in a render: the controls sit below the first window. Needs a crop of an expanded overlay row at 360.
F6 [defect] Non-blocking. Overlay 1's bar starts at 659 css, and its last ~2 px (36 px bar, as Main's) are cut by the window at 693 (m73 and m74 phone-08). The bc-tick row is below the window. M59's "inside the first lanes window" holds for the label only.
F7 [defect] Non-blocking. The waiting line and status are clamped to two lines (index.html:149-150, :3001), with no count of hidden names. AGENTS.md:110 says "four names fit at 360 px", but no M60 render or probe shows more than two waiting names. At 390, two names already fill two lines (evidence/M60/w390-queue-end-fixed.png). Names past the clamp are reachable only by a title tooltip, which touch devices lack.
F8 [claim] Three-tie status at 360 is unverified. index.html:1894 renders "scenes 6, 9 and 11". The one-tie line already fills line two at 360 with about 50 characters (m73 phone-12-export-done.png), so the three-tie phrase (about 61 characters) may wrap to a third line, which the clamp at index.html:149 cuts. Needs a 360 render with three two-digit ties.
F9 [claim] Still open from R29, deferred by M60: Overlay 2 has no label in the phone's first window at rest (m74 phone-08 shows "More below ↓"). The left-out render (R28 F6) is still absent from both loaded runs.
F10 [claim] The "Waiting to be added" line uses accent-ink (index.html:150) with no action, so in the 360 and 390 renders it reads like a link (m74 phone-02). Hierarchy only.

Verdict: ACCEPT. Blocking: none. R29's blocking F4 is fixed in the render. F5 to F10 are non-blocking, and F8 needs a render before anyone relies on it.
