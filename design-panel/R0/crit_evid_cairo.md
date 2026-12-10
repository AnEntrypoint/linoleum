Anchor used: How Charts Lie's provenance check: every printed figure traces to a stated source, and omissions are named.

Observed: State 05, two viewports. Desktop: 9 scenes, 2 silence, kitchen cuts 4.2/4.0/4.0/3.8 (desktop-05). Phone: 10 scenes, 3 silence, kitchen 3.5/4.6/4.1/3.8 (phone-05). Both sum to source length. Overflow reconciles to header width minus viewport. Silent drop matches index.html:687 and 2125. index.html:200-203 centres a fixed backdrop, so the modal should sit near x=20, y=276, not x=522, y=1363.

Findings:
F1 [defect]: same input, different cut lists across viewports; no run spread reported.
F2 [claim]: modal coordinates contradict the stylesheet; no scroll offset or containing block recorded.
F3 [claim]: "touch click failed" fallback is a DOM el.click() (measure-states.js:101), not a tap.
F4 [premise]: speech counts come from synthetic noise bursts, not dialogue.
F5 [claim]: check_floor.py and measure.py cited without paths.

Verdict: OBJECT

Requested change:
F1: three runs per viewport with spread, or a fixed sweep seed.
F2: record scroll offsets, visualViewport and backdrop rect before stating phone import is blocked.
F3: label the fallback as a DOM click.
F4: label as synthetic-fixture counts, or add a real-speech clip with hand-labelled ground truth.
F5: full paths (/config/dada/skills/dada/scripts/check_floor.py, /config/dada/tools/measure.py).