# Critic: Holmes (anchor), round R4

Observed:
- phone-01-import-prompt-one-pending.png, phone-05-stack-two-sources-speech.png, phone-05a-nature-waiting-in-queue.png (390 px); desktop-08-overlay-tracks-b-c.png (1280 px)
- index.html:160 (.keys hidden under 719 px), 1786-1792 and 1879-1880 (HTML5 draggable reorder), 2144 (pane footer), 134 (.import-queue max-height 34vh), 2080 (mode descriptions in visible text), 1870 (Overlay labels), 1997 and 2002 (touchstart on trim handles)
- phone-results.json and desktop-results.json: 15 states each, zero sideways overflow, zero targets under 44 px, zero tiny text

Findings:
F1 [praise] Prior F1, F2, F3 and F5 are closed. The status has its own row (phone-05), the three import modes are described in visible text (phone-01, index.html:2080), the network note is visible, and the pane tabs keep a fixed label with aria-pressed carrying state.
F2 [defect] Touch users cannot reorder the stack. Reorder is HTML5 drag only (index.html:1786-1792, 1879-1880) and the phone has no move control. The keyboard route, Alt+Up/Down, is named only in .keys, which index.html:160 hides under 719 px, while the phone footer still says "Drag cards to reorder" (2144).
F3 [defect] At 390 px the queued file's mode buttons are overlapped. In phone-05 and phone-05a, the nature.webm As is, Split and Split + speech row is cut at its lower edge by the first scene card's To Overlay 1 and 2 row, about 488 to 502 CSS px. The queue is capped at 34vh (index.html:134) and the always-visible mode list pushes its rows into scrolling, so the controls read as clipped.
F4 [claim] Overlay is named on the lanes and the buttons (desktop-08, index.html:1870), but the term is never defined on the Scenes tab. Prior F4 is partly closed.
F5 [claim] The M21 44 px hit area is closed by construction, not by a probe; no short overlay clip was made to measure. The measurements for the states shown stand.

Verdict: OBJECT. Blocking: F2 (touch users lose reorder) and F3 (overlapped controls at 390 px).

Requested change:
- F2: give each scene card a touch-usable move control (move up and down buttons), or a reorder handle that does not depend on HTML5 drag; then either show the Alt+Up/Down hint on the phone or drop "Drag cards to reorder" from the phone footer.
- F3: give the import queue its own region that does not sit under the stack's first card; re-measure at 390 px with one file queued and a populated stack.
- F4: define Overlay in one visible line on the Scenes tab, for example "Overlay 1 and 2 play over Main".
- F5: probe a clip under 44 px wide and record its effective hit box.
