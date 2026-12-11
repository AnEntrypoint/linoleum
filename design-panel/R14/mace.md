# Critic: Mace (anchor), round R14

Observed:
- phone-03-stack-after-split.png, phone-05-stack-two-sources-speech.png, phone-08-overlay-tracks-b-c.png, desktop-08-overlay-tracks-b-c.png (m37b-phone and m37-desktop renders); M37 evidence lanes-silence-1280.png, lanes-put-back-390.png, lanes-duplicate-390.png.
- phone-results.json and desktop-results.json, step 12: "File is 0:33.44 long; the edit is 0:33.35" and "0:33.20 ... 0:33.19". Zero overflow, zero targets under 44 px, zero tiny text, zero page errors at both sizes.
- site/index.html:94 (silence container query), :1960 ("not played"), :1977 (bc-clips), :2156 (tab count and badge), :2273 (status, title only).

Findings:
F1 [praise] R13 F1 to F3 hold: overlay spans sit under the Main scenes of their own source (desktop-08), "N not played" is visible text (:1960), and track A reads Main.
F2 [praise] R13 F4 resolved: phone-03 shows card 1's full action row above the hint strip.
F3 [praise] R13 F5 resolved: the tab is a count over a "1 waiting" badge (:2156), not an unbalanced wrap.
F4 [praise] R13 F6 resolved: lanes-silence-1280 labels a 58 px silence segment; the 8 to 28 px slivers at 390 are hidden (:94).
F5 [praise] R13 F7 resolved: the index sits in the chip row, clear of the playhead (phone-08 at x 218 against 197).
F6 [praise] R13 F8 resolved on the stated criterion: phone +0.09 s (33.44 against 33.35), desktop +0.01 s. The phone figure repeats M36's +0.09 s. It is inside 0.1 s, so it does not block, but the margin is 0.01 s.
F7 [defect] Non-blocking. The phone-05 Find speech status clamps at two lines ("scored..."); the rest of the sentence is only in the title attribute (:2273), which touch cannot reach.
F8 [claim] Non-blocking. lanes-duplicate-390.png is cut at the top, so the Overlay 1 bar cannot be matched to its chip rows; the single-segment claim is not checkable from that crop.
F9 [claim] Non-blocking, owner decision. Overlays play only over Main scenes of their own source (M37); a cross-source overlay reads "not played". The record logs this as a model limit, not a render fault.

Verdict: ACCEPT. No blocking defect. R13 F8 is closed on the 0.1 s criterion the user set.

Requested change:
- Owner: decide the cross-source placement model (F9) and record the decision in DESIGN-LOG.
- Phone: let the Find speech status expand, or shorten it, so its end is visible (F7).
- Re-capture lanes-duplicate-390 with the Overlay 1 row in frame (F8).
