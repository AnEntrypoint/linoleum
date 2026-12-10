# Panel round R3 (WHOLE) brief

Product: Linoleum, a browser video editor (index.html, one file, plus sw.js and manifest.webmanifest for the PWA). It edits several source videos in one session. Each source is imported as one scene (as is), split into scenes (split), or split with speech found (split + speech). Scenes from different sources share one stack. Overlay tracks B and C play over track A. The result exports as one WebM.

Commits since R2 (HEAD 691057a): M11 c3a95a4 card actions in a two-column grid, the drag hint only once a scene exists, Ctrl/Cmd in the footer, aria-pressed on the tabs, a Silence label on silence segments in the lanes; M12 5bc40b7 the Find speech status explains silence sections and the first silence card is in view after a run. Earlier commits are listed in DESIGN-LOG.md.

Evidence (read the PNG files you need): /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m8-phone/ (phone-00 to phone-12, 390 x 844) and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m8-desktop/ (1280 x 800). Measurements: DESIGN-LOG.md sections "Measurement after M11" and "Measurement after M12"; screenshots under the scratchpad folder r0/m12-phone/ and r0/m12-desktop/ (for the phone, the 390 x 844 run; for the desktop, 1280 x 800).

Known open items (do not re-report as new; judge them): F27 four Tab stops per scene card, declined in M12 with the reason in DESIGN-LOG.md (the four actions are the only keyboard route to each); F38 the monitor on the phone sits below the stack (declined for now: the stack is the working list; the preview is one tab away on Trim); F16 scene counts vary between runs; F26 speech not checked on real speech (no offline speech tool); F40 the export length against the UI total is open for the final re-measure.

Judge the current build against your persona. Keep every capability (multi-source import, three import modes, scene detection, Find speech, overlay B and C, WebM export, undo and redo, PWA install and share).
