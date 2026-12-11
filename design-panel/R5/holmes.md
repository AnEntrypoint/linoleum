# Critic: Holmes (anchor), round R5

Observed:
- phone-05a-nature-waiting-in-queue.png and phone-05-stack-two-sources-speech.png (390 px, nine scenes, one file waiting); phone-01-import-prompt-one-pending.png; phone-08-overlay-tracks-b-c.png; phone-12-export-done.png
- desktop-05a-nature-waiting-in-queue.png, desktop-05-stack-two-sources-speech.png, desktop-08-overlay-tracks-b-c.png, desktop-12-export-done.png (1280 px)
- index.html:138 (.import-queue max-height 40vh), 2104 (mode descriptions open only with no scenes), 1820-1821 (card move buttons), 78 (.seg-bc::before, 22 px each side), 2172 (pane footer), 1401 (status sentence)
- DESIGN-LOG.md M22 R4-14 (says the overlap rule is in AGENTS.md); AGENTS.md has no overlap or extension entry
- phone-results.json and desktop-results.json: zero sideways overflow, zero targets under 44 px, zero tiny text, no page errors

Findings:
F1 [defect] At 390 px with one file waiting, the queue fills about 170 CSS px (252 to 422) and leaves the scene list about 63 px (422 to 487). The one visible card shows its thumbnail and the move arrows; its title and its Leave out and Remove row are off screen. The overlap R4 F3 named is gone, but the stack is not usable while a file waits. Blocking.
F2 [praise] R4 F2 is resolved: each card has ↑ and ↓ at 44 px (index.html:1820-1821), and the phone footer names them (phone-08).
F3 [praise] R4 F1, F4 and F6 to F8 are resolved in the render: Overlay is defined in the footer (desktop-08), Leave out and Put back carry no aria-pressed, silence cards show two actions (desktop-05, Scene 7), the tab reads "Scenes 9 · 1 waiting" (phone-05), and the status sentence is the new wording (phone-05).
F4 [defect] R4-14 says the 22 px overlap rule is in AGENTS.md. It is not there. Non-blocking, but the record closes an item that is not on disk.
F5 [claim] R4 F5 is closed by the M22 probe (0.3 s clip, 10.95 px drawn, 54.95 px effective). The R5 renders have no short clip, so I accept this from the log, not the screenshots.
F6 [defect] The export status shows the gap: "File is 0:33.2 long; the edit is 0:33.4" (phone-12) and "0:33.0 ... 0:33.2" (desktop-12). F56 is deferred, so the user sees a 0.2 s mismatch with no reason. Non-blocking.

Verdict: OBJECT. Blocking: F1.

Requested change:
- F1: cap the queue so the scene list shows at least one full card at 390 x 844 with one file waiting (for example, collapse the queue to its header row when scenes exist, or put the queue below the list). Re-measure with one file waiting and nine scenes, and record the visible list height.
- F4: add the 22 px overlap rule to AGENTS.md, or correct the R4-14 record.
- F6: name the cause of the gap in AGENTS.md or the DESIGN-LOG once it is measured, or remove the "edit is" figure from the status.
