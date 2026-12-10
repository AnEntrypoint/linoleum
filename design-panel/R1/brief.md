# Panel round R1 (WHOLE) brief

Product: Linoleum, a browser video editor (index.html, one file, plus sw.js and manifest.webmanifest for the PWA). It edits several source videos in one session. Each source is imported as one scene (as is), split into scenes (split), or split with speech found (split + speech). Scenes from different sources share one stack. Overlay tracks B and C play over track A. The result exports as one WebM.

Commits since R0 (HEAD c47c62e): M1 bf9a8c4 shell with a tab bar on the phone; M2 a4988d1 import queue replaces the modal; M3 65ccd7d 44 px targets, labelled scene actions, a 12/14/16 px type scale; M4 120e155 trim set points, nudges, centred handles; M5 124fa74 lanes named Main, Overlay 1, Overlay 2, numbered clips, aligned playhead; M6 864aa6a palette: one hue per source, accent passes 4.5:1; M7 1d3f002 plain status sentences, "Find speech" label; M8 c47c62e keyboard paths (Space, arrows, I, O), focus ring, reduced-motion rule.

Evidence (read the PNG files you need): /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m8-phone/ (phone-00 to phone-12, 390 x 844) and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m8-desktop/ (1280 x 800). Measurements: DESIGN-LOG.md section "Measurement after M8". Mobile Floor: 12 of 12 at 360, 390 and 430 px.

Known open items (do not re-report as new; judge them): F16 detection count varies between identical runs (4, 5, 4 on phone; 5, 5, 4 on desktop). F27 a keyboard user passes four stops per scene card. F26 speech never checked on real speech. The phone trim tab and the lanes are measured by probes, not the harness.

Judge the current build against your persona. Keep every capability (multi-source import, three import modes, scene detection, Find speech, overlay B and C, WebM export, undo and redo, PWA install and share).
