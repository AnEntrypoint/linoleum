# Critic: Mace, round R33

Observed:
- Code at HEAD 6415dbf: site/index.html:212 (phone .statusbar sticky, bottom 57px), :1169-1192 (sceneCardClick reads only ctrl, meta and shift), :1334-1345 (ensureLevelMeter), :2186-2189 (empty-recording error), :3253-3300 (trim fields; gain range :3264). AGENTS.md:96 ("monitor sits first (option B, R32)"). DESIGN-LOG.md:2231 (M63: "The current build is C"), :2392 and :2426 (open meter zero).
- Renders: design-panel/evidence/Q3/ multi-select-1280.png, scene-labels-1280.png, caption-export-captioned.png, caption-export-plain.png, caption-trim-panel.png, scene-gain-trim.png, timeline-waveform-1280.png.
- New read-only probes (scratch, outside the repo): /config/tmp/claude-1000/s/584290413727/scratchpad/r33/mace/ (probe-mace*.js, mace-results.json, PNGs in desk/, p844/, p640/, sel390/, lay844/, draft1280/, xorigin/).

Findings:
F1 [praise] Captions render as specified. caption-export-captioned.png shows a two-line white lower-third on a 62% black box at 1 s; caption-export-plain.png has none at 6 s. Legible at 1280.
F2 [praise] The empty-export fix holds. probe-xorigin.js on the served HEAD build shows "Error: export stopped - nothing was recorded", no file, Download enabled (index.html:2186-2189), matching verification-passes.json pass2.
F3 [praise] Multi-select and labels work as probed: probe-mace-sel gives "2 selected", two selected cards, no page errors; multi-select.json and scene-labels.json cover undo, redo and save.
F4 [defect] Two scenes selected at 390x844 grow the bulk bar to 228 px (probe-mace-sel bulk rect y 450-678). The scene list keeps a sliver above the tab bar (sel390/select.png). Selection is mouse-only: touch has no Ctrl or Shift, and sceneCardClick has no keyboard or touch path. Non-blocking.
F5 [defect] At rest on the phone Scenes tab the sticky status bar covers the scene pane head: .statusbar spans y 725-787, the filter input 705-749, and elementFromPoint(20,728) is the statusbar (probe-mace-occ). The first card starts at 869, below the tab bar (lay844/first.png). Non-blocking.
F6 [claim] The phone layout changed without a decision record. AGENTS.md:96 says the monitor sits first (option B). The build puts the play button at 541-585 on the first screen (probe-mace-layout; lay844/first.png). DESIGN-LOG.md:2231 still calls the build C with the choice open, and no M64-M79 entry records B. The R32 transport item is met on the build but not on the record. Non-blocking; the log needs an entry before S1 is read.
F7 [defect] The phone Gain slider is 129 px wide and 16 px tall (probe-mace-phone p844 gain box 40,623 to 169,639), inline with its label while the other fields sit label-above (index.html:3263-3266; p844/card0.png). That is below a 24 px target. Non-blocking.
F8 [defect] At 1280 the idle level meter sits under the Fullscreen button (scene-labels-1280.png and draft1280/draft.png, row at y 482). R32 measured the meter on phone only, so this desktop collision is new evidence. Non-blocking.
F9 [claim] The preview gain ratio of 3.8 (scene-gain.json preview_meter_peak_px) comes from a meter with an open 1.1 s zero (scene-gain.json open_observation; DESIGN-LOG.md:2392). The export levels (export_levels_mean_dB, -12.0 dB) carry the claim. Non-blocking.
F10 [claim] timeline-waveform-1280.png shows an empty "Audio waveform" box for scene 2 while the Main segments carry bars. probe-mace.js reads 5176 non-transparent pixels on that canvas, so the PNG predates the draw. Evidence hygiene; non-blocking.
F11 [claim] Phone trim fields have no horizontal overflow (scrollWidth equals clientWidth at 390 and 360; probe-mace-phone). At 390x640 the fade-in row sits under the tab bar and the fade-out row is below the screen until scrolled. Non-blocking.
F12 [claim] R32 F4, F5 and F8 are covered by M63 with files on disk (evidence/M63/final-probes.json, loaded-390-phone-results.json). I did not re-measure them.

Verdict: no blocking defect on the build. Non-blocking: F4, F5, F6 (log entry), F7, F8, F9, F11.
