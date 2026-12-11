# Critic: Cairo (anchor), round R27

Observed:
- /config/linoleum/site/index.html:149 (status clamp to two lines), :300 and :340 (tags cleared only on Main change), :1669 (B and C export gain 0), :1807 (1/30 s floor), :1891 (tie phrase), :2874 (More below cue after .queue-scroll), :2964-2965 (B and C muted={true}).
- /config/linoleum/AGENTS.md:95 (M60 and M61 counts, matching the m60 and m61 status lines).
- m65-phone and m65-phone360 results, step 02x: cueTop 446, firstRowTop 433. Screenshots m65-phone/phone-02-import-second-dropped-while-modal-open.png and m65-phone360/ the same name: the first row is a name sliver and its mode buttons are not drawn. Step 02b (phone-02b-queue-scrolled.png, both widths): no queue row visible.
- Step 02y (all three widths): b and c true.
- /config/linoleum/design-panel/evidence/M57/phone390-queue-02-rows-first.png and phone390-queue-scrolled-end.png: no Help, Save or Open row, header about 105 px higher than in m65, so they predate the merged top bar.
- /config/linoleum/design-panel/evidence/M57/lanes-390-not-played.png: "Overlay 1 / 1 not played" and the chip. The m65-probe copy is a Main-only crop.
- /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m63-desktop-3, -4, -6: 33.1544, 33.1628, 33.1715 s against 33.1920 s.
- ffmpeg volumedetect on m65-phone/linear-edit.webm: max 0.0 dB.

Findings:
F1 [praise] R26 F2 and F4 hold: B and C are muted in preview (:2964-2965) and at export gain 0 (:1669). AGENTS:95 cites the measured M60 and M61 counts.
F2 [praise] R26 F6 is resolved by render: evidence/M57/lanes-390-not-played.png shows the not-played chip.
F3 [defect] The R24 rows-first fix fails on this build at 390 and 360 px. The queue scroller is about 20 px tall at rest (row top 433, cue 446), so the first file shows only a sliver and no mode buttons. Step 02b shows no queue row. The M57 captures predate the merged top bar.
F4 [defect] M57's DEFERRED item (scrolled-end name hidden) is not an owner call. It assumes the buttons show at scroll end, which does not happen at phone widths.
F5 [claim] Tags survive overlay Remove by code (:300, :340), but m65 planned zero cuts, so the tag behaviour of this build is not measured. The "status" JSON key is not renamed.
F6 [claim] The tie phrase (:1891) is checked by width only (the record's 644 of 672 px), and the status clamps at two lines (:149). Render a tie at 360 px.
F7 [claim] M55 and M57 call the export gain "the single switch", but preview has its own muted attribute. The +0.48 dBFS figure is not reproduced: this export peaks at 0.0 dB.
F8 [praise] The M57 band correction holds: the m63 reruns read -0.0376, -0.0292 and -0.0205 s against the 33.19 s edit.

Verdict: OBJECT. Blocking: F3 and F4. The queue rows the R24 fix was meant to keep visible are hidden at phone widths on this build, and the record's evidence predates the merged top bar.

Requested change:
1. At 390 and 360 px, give the queue rows room (cap the top bar or the queue, not the scroller), then re-render steps 02, 02b and the queue captures on bffd06f.
2. Correct M57's "rows-first order is back" and "single switch" lines.
3. Render a tie at 360 px, and a cut-note run with planned cuts, so the tag claim is measured on this build.