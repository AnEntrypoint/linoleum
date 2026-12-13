# Critic: Holmes, round R40

Observed:
- HEAD c76c721. Probes and outputs are in /config/tmp/claude-1000/s/584290413727/scratchpad/r40/holmes/: r40-band-crafted.js (band-crafted-r40.txt), r40-reach.js (reach-many-r40.txt), r40-reach-offer.js (reach-offer-r40.txt), r40-restore-loss.js (restore-loss-r40.txt), r40-phone-rest.js, r40-identify.js, r40-shot.js (shot-w720h560-top.png, shot-w720h560-bottom.png, shot-w1099h700-top.png, shot-offer720h701-top.png, shot-offer720h701-bottom.png). Drafts: crafted-draft.json (2 scenes, skippedSceneCount 4), many-draft.json (12 scenes), many-offer-draft.json.
- Reach is elementFromPoint at the centre after scrollIntoView. Nothing in the repository was changed.
- index.html:3042: saveDraftNow returns while state.draftOffer is set. index.html:3097-3110: restoreDraft calls applyProjectData, which replaces the working stack, and has no confirmation.
- index.html:126 draft-bar; index.html:4073 draft-warn; index.html:260 band rule (contain:size, rows minmax(240px,1fr)); index.html:259 preview caps.

Findings:
F1 [defect] Blocking. Restore discards work done while the banner is up, silently. With an offer pending, autosave stops (3042), so the stored draft stays at the old two scenes. restore-loss-r40.txt: after a URL import of kitchen.webm and Split, 4 scene cards are on screen and the stored draft holds 2 scenes. Restore draft leaves 2 cards and the status reads "Draft restored: 2 scenes restored". The four scenes vanish with no prompt, and a reload shows the same loss. M87 records only "not autosaved" as the trade-off. Options: confirm before replacing a non-empty stack, or autosave the working stack under a separate key while the offer is pending.

F2 [praise] R39 F1 is closed. With the device-file warning (draft-warn 17 px, bar 113 px at 720 wide), all seven transport controls hit at 720x701, 720x710, 720x720, 720x730, 720x740, 720x750, 720x760, 740x730, 760x740, 760x760, 800x720, 720x560, 720x600, 800x600, 1099x700 and 1280x720 (band-crafted-r40.txt). M87's probe did not cover 701 to 760 tall with the warning row.

F3 [praise] R39 F2 is closed by code: index.html:3100-3108 applies a draft only when it has main scenes, otherwise it sets the note and changes nothing. Only the main-scene case was run; a B/C-only draft was not measured.

F4 [praise] Reach holds at every size checked. Restored 12-scene draft: 160 of 160 desktop controls hit at 720x540, 720x600, 720x701, 720x740, 800x600, 1099x700 and 1280x800; phone at 390x640, 138 of 138 (Scenes), 42 of 42 (Trim), 31 of 31 (Tracks) (reach-many-r40.txt). Banner with empty stage: 32 of 32 desktop at 720x540, 720x600, 720x701, 760x700, 800x600 and 1099x700; phone 27, 26 and 33 at 390x640, 390x701, 360x800 and 375x667 (reach-offer-r40.txt). No button text overflow at any size. Lanes hold 240 px, and the scenes and trim panes have scrollHeight equal to clientHeight.

F5 [claim] R39 F4 is closed. AGENTS.md:116 states the preview caps as index.html:259 implements them: 96 px under 719 px at 760 px tall or less, or with a draft bar; status static at 700 px or less.

F6 [claim] The M85 phone deferral stands and is more precise. At rest with a banner, the Fullscreen centre is under the tab bar at 390x640 (40 px overlap) and 375x667 (34 px); it is clear at 390x701 and 360x800 (r40-phone-rest.js). Scrolled into view it is reachable (F4), so this is not a cover under the brief's method. The owner decides whether the at-rest overlap matters.

F7 [claim] The deferred items in M86 and M87 are not re-argued. The unlabelled 70 by 14 box under Loop and Fullscreen is the audio level meter canvas (r40-identify.js), not a defect.

Blocking: F1. The stop test is not met this round.
