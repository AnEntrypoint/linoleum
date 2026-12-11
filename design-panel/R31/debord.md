# Critic: Debord, round R31

Observed:
- site/index.html:193 (Scenes-tab monitor 18vh), :223 (720 px rules: transport wraps, bulk bar scrolls, footer hidden; under 760 px tall the panes keep 300 and 260 px), :2951-2956 (bulk bar), :2975-2986 (transport), :1893-1895 (tie text), :1898 (block start), :2881 (scroll cue).
- AGENTS.md:95-96; DESIGN-LOG.md, "Decision Record, M61".
- m80-phone-load-final/phone-results.json: steps 03, 08, 12, 12g, 12h (m.preview, m.transport, m.offRightCount, statusText). design-panel/evidence/M61/probe-results.json: tieProbe360_390, stackFixed, restFixed, short640, bulkRowAndFooterHidden390.
- PNGs: r0/m80-phone-load-final/phone-03-stack-after-split.png, phone-08-overlay-tracks-b-c.png, phone-12h-tagged-card.png, phone-12-export-done.png, phone-02b-queue-scrolled.png; r0/m84-844/stack/w390-stack-with-waiting.png, m84-844/rest/w390-queue-end.png, m84-844/rest/w390-tracks-lanes.png; r0/m83-640/stack/w390-stack-with-waiting.png; design-panel/evidence/M61/w390-stack-with-waiting-fixed.png, w390-tagged-card-after-export-load.png, w390x640-tracks-lanes-fixed.png.

Verdict: BLOCKED by F4. Not quiet.

Findings:
F1 [praise] Post-export header holds. phone-12h-tagged-card.png and evidence/M61/w390-tagged-card-after-export-load.png show "Scene 4 · kitchen.webm 0:04.0, Planned cut 0.13 s" with header and thumbnail (index.html:1898).
F2 [praise] Overlay labels and queue hold. "Overlay 1 silent" is whole at 390 (phone-08). "Overlay 2 silent" sits inside the 640 lanes window (w390x640-tracks-lanes-fixed.png; short640). The queue folds to 112 px beside a waiting file (bulkRowAndFooterHidden390, 453-565). The 844 rest is unchanged (restFixed: label 659-693, transport 600-717).
F3 [praise] Tie text fits. index.html:1894 caps names at two. tieProbe360_390: two-name text fits two lines at 360 and 390; three names need three lines at 360. The probe tests the status element with replaced text, not a live export, and its output is tagged TIE28.
F4 [defect] Blocking. The Scenes tab, the default phone view, leaves the picture a 35 px strip. index.html:193 sets the monitor to 18vh (152 px at 844). The transport wraps to 117 px at 390 px (:223, :2975-2986), so .preview-stage keeps 35 px (m80 steps 00-empty and 03: preview y565 h152, transport y600 h117). Visible in phone-03, w390-stack-with-waiting-fixed.png and m84-844/stack. The Tracks tab shows 270 px (step 08). No DESIGN-LOG item or probe covers it. Declining it needs a stated reason.
F5 [defect] Non-blocking. At 390 x 640 the list takes 300 px (short640 stackFixed: 313-613), so the preview, transport and status sit below the fold at rest (m83-640/stack). Mace F11 is fixed by giving the list the height, and the picture pays for it. Record this in M61.
F6 [defect] Non-blocking. AGENTS.md:95 says the largest cut ran "0.03 to 0.08 s (M50 to M61)". Step 12 statusText and card 12g give 0.13 s on scene 4 (0:04.0). The DESIGN-LOG marks this OPEN. AGENTS.md:95 must include the run or label it as one run outside the band.
F7 [claim] Non-blocking. The bulk bar overflows. offRightCount is 1 at eight m80 steps (03 to 13b) and six m79 steps, where "Remove le" is cut at the edge (phone-12h) with no cue. R30 F3 read zero, and M61 item 2 accepts it as a cue. The clipped "Remove left-out" action is hard to find.
F8 [claim] Non-blocking, still open. No scene-list cue (R30 F4): at 844 the list is 112 px and shows about one card (phone-03). Overlay 2 is below the lanes window at 844 (m84-844 rest tracks-lanes). The idle level meter reads as an empty control (phone-12-export-done). The owner deferred these.
F9 [claim] Non-blocking, unmeasured. Overlay 2 row height at 360 px (R30 F5) has no M61 measurement.
