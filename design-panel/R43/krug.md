# Critic: Krug, round R43

Observed:
- HEAD c2ae546, tree clean (git status empty). Read R42/krug.md, DESIGN-LOG M91 (lines 2771-2807), AGENTS.md (grep of draft, preview, lanes and fade clauses), index.html :93, :255-261, :3039-3140, :4099-4108.
- draft.out.txt (probe-r43-draft.js): storedAfterEmpty null, bannerAfterEmptyReload false, phoneBanner barH 81, spanClipped false.
- probe-krug-ovl.js (OVL, overlay-only.json, 1280x800) and /config/tmp/claude-1000/s/584290413727/scratchpad/r43/krug/ovl-restored-1280x800.png: banner before "1 overlay clip"; after Restore status "Draft restored: 1 overlay clip restored", bcClips 1, trackNotes "1 not played", stored true.
- geo.out.txt (probe-r43-geo.js): lanes 218 px at 720x540 to 1280x923; 1280x600 stage 120, transport 247-364; reach 11/11 at every desktop size.
- band.out.txt (probe-r39-band.js): all transport buttons reach true at 720x540 to 1280x600; lanes pane 300 px.
- probe-r43-seg.js with two-overlay.json: two .seg-bc, both position absolute, at 0 and 285 px of 570 px.
- probe-r42-fade.js: lanes-tools mask present at 800x600, none at 1280x800 (scrollW 680 = clientW 680).
- probe-krug-banner2.js (draft offer only): Restore and Discard reach true at 720x540, 1280x600, 390x640, 1280x800; bars 61, 61, 81, 61 px; phone 390x760 and 390x844 stage 96 and 180 px.
- probe-krug-note.js: "Edits made now" note inline at 720x540 (bar 87 px) and wraps without clipping at 390x640 (/config/tmp/claude-1000/s/584290413727/scratchpad/r43/krug/note-720x540.png).
- probe-krug-phone.js: Tracks tab lanes tools and bc-row reach 11/11 at 390x640, 390x844, 360x800.

Findings:
F1 [praise] R42 F3 (blocking) is fixed. Overlay-only drafts are stored, offered, and restored (draftCounts counts overlays, index.html:3109, :3132). OVL measured as above. The blocker is cleared.
F2 [praise] R42 F4 is fixed. Preview is 120 px at 1280x600 (geo), transport at 247-364 without a draft and 309-426 with one; all controls reach.
F3 [praise] Emptying the stack clears the stored draft (draft.out.txt). Overlay segments after the first sit at their own offset (probe-r43-seg.js; index.html:93).
F4 [praise] Phone banner timestamp wraps and is not clipped (draft.out.txt barH 81). Phone Tracks-tab reach is 11/11 at three phone sizes, so the geo probe's 7/11 at phone sizes is a probe artifact (lanes hidden under the tab).
F5 [claim] Non-blocking. An empty stage at 720x540 with a draft bar measures 197 px (banner-720x540 probe: stage 240-437), not the "about 150 px" in AGENTS.md:116 and the M91 text. The transport moves to 437 and the lanes to 722, below the fold. Controls still reach. Correct the number.
F6 [claim] Non-blocking. AGENTS.md:116 says the phone preview is 96 px "at 760 px tall or less, draft bar or not". Measured: 96 px at 360x800 with a draft, 180 px at 390x844 with a draft. The width and height split is undocumented.
F7 [defect] Non-blocking, cosmetic. After an overlay-only restore the clip is named twice: "1 not played" on the lane label and on the chip row (/config/tmp/claude-1000/s/584290413727/scratchpad/r43/krug/ovl-restored-1280x800.png).
F8 [claim] Stands as recorded, not re-argued: lanes top at 584 at 720x540 and 642 at 720x600, so the lanes are below the fold at short heights (geo, band); Captions lane 24% visible at 720x540 (geo tracks); phone status at 784 on a 640 viewport (geo). All DEFERRED in M91.
F9 [claim] R42 F5 (note wording) is DECLINED in M91 and R42 F6 (tools-row cue) is covered by the M91 DEFERRED entry. Neither is re-argued.

Stop test: met. No item blocks. F5 and F6 are number corrections in AGENTS.md; F7 is optional polish.
