# Critic: Shklovsky (anchor), round R15

Observed:
- design-panel/evidence/M38/lanes-duplicate-390.png, lanes-duplicate-1280.png, status-speech-390.png, status-speech-360.png
- fresh renders: m38-phone phone-05, phone-08, phone-12; m38-desktop desktop-05, desktop-08, desktop-12; both results JSON (ovf 0, pageErrors empty)
- site/index.html lines 1840 and 1902 (silence title), 1924 (lane uses enabled clips only), 1953-1956 (overlapsOnA, same source), 1961 (not played note)

Findings:
F1 [praise] R14 F3 (blocking) resolved: Overlay 1's bar sits inside its row (71 and 76 px), and Main 1 to 5 read (lanes-duplicate-390).
F2 [praise] Status clipping resolved: two full lines at 390 and 360 (status-speech-390, status-speech-360).
F3 [claim] R14 F2 open, deferred by M38. Phone +0.09 s (0:33.44 against 0:33.35), desktop +0.07 s (0:33.26 against 0:33.19). Both inside 0.1 s; the phone sits near the edge and no tolerance is shown.
F4 [claim] R14 F5 open: a clip plays only over Main of its own source (line 1954). Owner's call.
F5 [claim] R14 F4 open by design: a left-out clip leaves the lane (line 1924).
F6 [defect] M38 quotes the silence wording "Silence sections are where the voice detector scored no speech"; the shipped title (lines 1840, 1902) reads "Silence: the voice detector scored no speech here". The title is hover only, so touch gets no explanation.
F7 [defect] phone-08: Overlay 2's chip row is cut at the lanes pane foot, so it reads as clipped rather than scrollable.
F8 [claim] R14 Krug F7 open: "1 not played" names no clip (desktop duplicate state, three chips).

Verdict: ACCEPT. No blocking defect.

Requested change:
- Correct the M38 silence wording in DESIGN-LOG to the shipped title.
- Give the silence explanation a touch-readable form, or record it as hover only.
- Add a scroll cue to the lanes pane (a fade, as the queue has), or keep the chip row whole.
- Name the unplayed clip in the note or link it to its chips.
- Leave the export tolerance with the owner.
