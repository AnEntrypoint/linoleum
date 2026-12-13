# Critic: Bringhurst, round R34

Observed:
- Build at HEAD a7eb3fd: /config/linoleum/site/index.html:22 (--sub), :37, :242 (.transport-btn nowrap), :246 (placeholders), :310 (formatGainDb), :2466-2490 (select mode, handleSceneCardClick), :2547 (label status), :2953-2972 (sceneCardKeydown), :3870-3890 (gain and fade fields), :4040-4046 (draft bar), :4078 (Select scenes), :4114-4125 (transport).
- New probes this round, run on :8767 with the clip from scratchpad/assets, output in /config/tmp/claude-1000/s/584290413727/scratchpad/r34/bringhurst/: probe.json, hit-bands.json, probe-g.json, probe-h.json, probe-f.json.
- Renders in the same directory: g-banner-1024.png, e-1280x800.png, hit-1024x768.png, ipad-768x1024.png, h-390x844.png, select-1280-two.png, transport-1280x800.png.
- Record: design-panel/evidence/R33/layout-build.json note says it was measured at 6415dbf plus the R33 build (pre-merge). No merged/ folder exists in design-panel/evidence/R33.

Findings:
F1 [defect] Blocking. The transport is covered by the lanes zoom row whenever the draft bar shows. The bar (index.html:4040-4046) stays until Restore or Discard, and it pushes the transport below the monitor's box. probe-g.json, same browser with the bar present: at 1280x800 Loop and Fullscreen are covered; at 1160-1200 Mute, Loop and Fullscreen; at 1024 the same three; at 1000-1080 Previous, Play, Next and both frame steps too. e-1280x800.png shows the second row cut off under ZOOM. M81's "all seven hit-test to themselves" holds only with no bar (probe-f.json, 1280: covered []). Phone: probe-h.json shows Mute, Loop and Fullscreen covered at 390x844 and 390x640 with the bar; h-390x844.png shows the second row under the status line. The R33 F3 fix is incomplete.

F2 [defect] Blocking. From 720 to about 860 px the middle column is 120 to 260 px wide (hit-bands.json, grid "280px 120px 320px" at 720). At 740 the monitor is 31 px tall; at 800x600 it is 0 px and two transport buttons are off-screen. At 720 without the bar, 1 of 7 buttons is reachable. ipad-768x1024.png shows Mute, Loop and Fullscreen behind the ZOOM panel (4 of 7 reachable). The fence in M1 kept the three panes at 720 px and wider.

F3 [defect] Non-blocking. Two scenes selected at 1280x800 make the bulk bar 311 px tall in a 612 px pane (probe.json, sel2_1280.bulk.h and pane.h; select-1280-two.png). It takes about half the list, and the bar should collapse or scroll.

F4 [praise] R33 F3 holds with no bar: .transport-btn is nowrap with flex-shrink 0 (:242). No label overflows at 760, 900, 1024 or 1280 (probe.json, overflowX false, buttonsOutsideTransport []).

F5 [praise] Placeholders use --sub (:37, :246). --sub on --panel2 is 5.16:1 (tokens at :22). R33 F5 holds.

F6 [praise] Gain uses U+2212 (:310); the label status uses curly quotes (:2547). The R33 feature-probes.json "labels" key still shows straight quotes; it predates the merge.

F7 [praise] The gain field stacks its label over the control like the fades (:3870-3877, :3878-3890). R33 F7 is answered by layout, though M81 records only the 44 px target.

F8 [praise] Keyboard can build a selection: Ctrl+Enter toggles and Shift+Enter ranges (:2953-2966); touch uses the Select scenes toggle (:2466-2481). Ctrl+Space selects only, since the Space branch ignores modifiers (:2954-2970), a small inconsistency.

F9 [claim] M81 cites merged/ probes that are not on disk. Its phone bulk-bar figure (120 px) is not in any results file; phone-bulk-and-gain.json says 78 px (pre-merge). Non-blocking, but the record should cite what was measured.

F10 [claim] M81's "preview gain follows playback speed" rests on units.json, which runs the envelope on a blank page. feature-probes.json gainPreview reads CPeak 0 and DPeak 0 at -24 and -12 dB, so the built preview's level is not measured. Non-blocking.

Verdict: NOT YET. Blocking: F1, F2. Non-blocking: F3, F9, F10.
