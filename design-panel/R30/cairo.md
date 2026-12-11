# Critic: Cairo, round R30

Verdict: OBJECT. Blocking: F4, F5.

Observed:
- site/index.html:70 (.track-label, no top padding), :149 (.status, two-line clamp), :156 and :223 (queue, flex 0 0 auto at 719 px), :213 (filter, 140 px), :1893-1895 (tie text: up to three names, then the count), :2618 (Overlay label), :2951-2959 (bulk bar, stack list), :2964 (pane-foot overlay note, shown whenever scenes exist).
- Renders: scratchpad/r0/m74-phone-load/phone-08-overlay-tracks-b-c.png and scratchpad/r0/m73-phone360-load/phone-08-overlay-tracks-b-c.png; phone-02 and phone-02b-queue-scrolled.png in both; m74-phone-load/phone-03-stack-after-split.png; phone-12h-tagged-card.png in both; phone-12-export-done.png in both; scratchpad/r0/m75-desktop-filter/w1280-queue-end.png.
- Results: m73 and m74 phone-results.json, steps 02x (firstRowTop 432, cueTop 518), 12c, 12y, 13x (n 7 and n 8), 12g cards, and "downloaded" durations 33.722476 and 33.721910.
- Probes: headless Chromium, the shipped status phrasings set in a 390 and 360 px iframe (PROBE30 lines in scratchpad/r0/r30/copy/p390.html, p360.html, v360.html).

Findings:
F1 [praise] The Overlay "silent" label shows whole at 390 and 360 px in both phone-08 renders. index.html:70 has no padding, so R29 F3 holds.
F2 [praise] The queue's first row fits at rest: firstRowTop 432, cueTop 518 in both runs (02x). The phone-02 renders show As is, Split, Split + speech and Remove whole. R29 F4 holds.
F3 [praise] Cut tags on the full loaded edit: 7 shortened at 360 (m73), 8 at 390 (m74), with the same count at 12c, 12y and 13x. Tags read "Planned cut 0.05 s" and "0.06 s" in the phone-12h renders. "Filter scenes…" is whole at 1280 px. R29 F5 holds.
F4 [defect] Blocking. The tie status still clips at 360 px for three two-digit scenes. PROBE30 at 360: "scenes 10, 11 and 12", "8, 10 and 12" and "19, 20 and 21" each give scrollHeight 50 against 34, so the clamp at index.html:149 hides the third line. "1, 2 and 3" and "7, 8 and 9" fit, and every form fits at 390. Neither capture has a three-way tie. R29 F2 holds only at 390 px. AGENTS.md:95 and DESIGN-LOG M60 ADAPT 3 ("two through twelve tied scenes fit") are wrong for this case; that probe measured the old name list. Fix: at phone widths cap the names at two, or shorten the fixed clause.
F5 [defect] Blocking. On the phone Scenes tab the scene list is a sliver at rest. Measured from the 2x renders (CSS px, about ±1): pane-head 45, bulk bar 110 (index.html:209, :2951-2956), waiting legend 34, stack list 16, pane-foot 48 (index.html:2964). In m74 phone-03-stack-after-split.png, four scenes show only the top 8 px of the first card. In m74 phone-12h-tagged-card.png the list is about 42 px, the tagged card's time label is cut at the top and its chips at the bottom. The pane-foot overlay note shows even with no overlay clips. M60 defers the card as a scroll position, but the viewport height is the cause. Fix: collapse the bulk bar to one row on phones, and show the overlay note only when a clip exists.
F6 [claim] AGENTS.md:95 keeps "Twenty exports lie between -0.060 and -0.018 s" and then "M71 phone gave -0.077 s". The loaded M60 runs measure 33.7225 and 33.7219 s against the status's 33.75 s edit, about -0.028 s, inside the band. The outlier stays open; the loaded runs support the band.
