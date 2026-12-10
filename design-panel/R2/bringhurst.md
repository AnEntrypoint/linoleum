# Bringhurst critic, R2

Anchor used: The Elements of Typographic Style, on measure, hierarchy, figures and rag.

Observed:
- Type scale 12/14/16 px (index.html lines 17-121).
- desktop-03 and desktop-08 (m10-desktop): fourth scene action reads "Re".
- Scene labels break as "To / Overlay / 1".
- Most controls are weight 600 (lines 33, 85, 116, 133).
- phone-03 (m10-phone): tab reads "Scenes 4 +1".
- Time strings: "0:00", "0:16.0 total", "0:00.0".

Findings:
F1 [defect] "Remove" clipped to "Re" cuts the word.
F2 [defect] "Overlay 1" splits between word and numeral.
F3 [claim] Weight 600 everywhere flattens hierarchy.
F4 [claim] "+1" in the tab has no stated referent.
F5 [claim] Time strings use three formats.
F6 [praise] Real minus in "−0.1 s"; tabular trim figures.

Verdict: OBJECT

Requested change:
F1: Let the action row wrap so every label is whole at 1280 px.
F2: Join "Overlay 1" and "In sequence" with no-break spaces.
F3: Reserve 600 for one primary action per group.
F4: Label the tab "Scenes 4, 1 waiting".
F5: Use one time format across lanes and trim panel.
F6: none.
