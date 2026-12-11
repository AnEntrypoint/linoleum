# Critic: Aristotle, round R32

Observed:
- Code: site/index.html:193, :223 (phone rules: body scroll, sticky tabbar, pane-scenes clamp 220 to 320 px, import-queue cap 186 px), :1893-1898 (tie text, scrollIntoView block start). AGENTS.md:95-96. DESIGN-LOG.md:2000, :2040, :2082, :2205.
- Probes: /config/linoleum/design-panel/evidence/M62/probe-results.json (phone31.844_scroll_css, phone31.844_base, p31c.stack640, p31final.stack640, p31final.stack844).
- Runs: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-results.json and /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-results.json (results[23] "ERROR"); /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m93-open/ is empty.
- Renders: /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-12b-export-scenes.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m94-phone-final/phone-08-overlay-tracks-b-c.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m95-phone360-final/phone-08-overlay-tracks-b-c.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m80-phone-load-final/phone-12h-tagged-card.png, /config/tmp/claude-1000/s/584290413727/scratchpad/r0/m83-640/stack/w390-stack-with-waiting.png.

Findings:
F1 [defect] Blocking. The 640 px evidence for the final build does not hold together. probe-results.json key p31final.stack640 (vh 640) reports paneScenes [313,633] and preview 633-852. The clamp at site/index.html:223 gives 220 px at 640 (pane 313-533), which matches p31c.stack640 (preview 533-752, transport 752-869, tabbar 583-640), the figures M62 cites. A 320 px pane at 640 means that probe ran at 844 layout height, so p31final.stack640 is not a 640 measurement. No final 640 render exists: m83-640 predates the ADAPT and shows Play cut at the bottom edge. The R31 blocker (640 preview and tab bar) is unverified on the final build. Re-run 640 with a confirmed viewport and save a PNG.

F2 [praise] The 844 px blocker is fixed. Tabbar sits at 787-844 (phone31.844_scroll_css.tabbar) and the preview is 633-852 in flow (219 px), visible above the bar in m94-phone-final/phone-12b-export-scenes.png.

F3 [defect] Non-blocking, unrecorded. The same change moved Play off the first screen at 844 px: transport 852-969 (phone31.844_scroll_css.transport) against 600-717 before (phone31.844_base.transport). The render shows no transport control. M62 records the coordinates but gives no disposition.

F4 [praise] The tag header holds: phone-12h-tagged-card.png shows "Planned cut 0.13 s" at the top of the card, via site/index.html:1898. That is the pre-final m80 build. The final run never produced a tagged card (cards: [] at results 12g).

F5 [praise] "Overlay 1 silent" sits inside the lanes window at 390 and 360 (m94 and m95 phone-08 PNGs). The tie text at site/index.html:1893-1895 matches AGENTS.md:95.

F6 [defect] Non-blocking. Both final runs end with a thrown wait for ".cut-note" after step 12g (results[23] "ERROR"). M62 calls this expected and reports "24 steps, zero page errors", but the 24 includes the error entry. The harness still waits where it should count. Fix: count, not wait, and state that the run ended early.

F7 [defect] Non-blocking. DESIGN-LOG.md:2205 cites a dbg-street-open probe as confirming the Split plus speech hit test. Its output directory m93-open is empty. Save the output or drop the claim.

F8 [claim] Owner item, unchanged. DESIGN-LOG.md:2000 attributes the 30000-byte limit to "the user's standing instructions"; :2040 and :2082 say it is not in CLAUDE.md. The record contradicts itself, and no build change can settle it.

F9 [claim] Non-blocking. AGENTS.md:95 pairs "M71 phone gave -0.077 s" with "(M60)" beside a band that excludes it (still open, R31 F10). The 0.13 s largest cut is still one loaded run (m80 phone-12-export-done status); keep it open.

Verdict: OBJECT. F1 is blocking because the R31 640 item is not verified on the final build. Not quiet.
