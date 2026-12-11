# Critic: Holmes (anchor), round R27

Observed:
- site/index.html:2964-2965 (trackVideoB/C muted), :1669 (overlay gain 0), :38, :210, :216 (16 px inputs), :1891 (tie phrase), :2845-2874 (queue scroller, cue outside it). Renders m65 step 02y: b true, c true; inputsUnder16 0 at 390, 360, 1280; statusScrollW equals statusClientW at each width.
- Queue, scrolled to end: m65 phone-02b (390), m65 phone360 phone-02b, m65 desktop-02b, M57 phone390-queue-scrolled-end. Buttons show; the row's file name is out of view; no top cue.
- m65 results for all three viewports stop at step 12c with "failed to find element matching selector .cut-note".

Findings:
F1 [praise] R26 F1 holds. Overlay copies are muted in preview and export (index.html:2964-2965, :1669; step 02y).
F2 [claim] R26 F2 is not re-measured on bffd06f. The m65 export shortened no scene (its status has no "shortened" clause), so steps 12c to 12g never ran. The cut-tag code (:300, :340, :1693) is unchanged by bffd06f.
F3 [defect] R26 F3 is open. The scrolled queue hides the name in all four captures. M57's deferral (legend height against scroller height, "the owner's call") does not hold: a top cue on .queue-scroll or a sticky row name needs no legend move and no owner decision. Non-blocking; the deferral is not accepted.
F4 [praise] R26 F4 is resolved by M53 ("measured, not changed": a 16:9 overlay copy is identical to Main, measured with a 4:3 clip). M55 and M57 do not carry it forward.
F5 [claim] R26 F5 is partly met. M57 lists the overlay mute under DEFERRED without saying it awaits owner sign-off, and M55 says it was "not an owner choice".
F6 [claim] R26 F6 is open. No forced-tie render exists. The tie phrase is checked only by width (M57: 644 px against 672 px two-line capacity at 360).
F7 [praise] The 16 px input floor (:38, :210, :216) and the shorter tie phrase (:1891) are in this build and measured.

Verdict: ACCEPT. No blocking item. Round R27 is quiet on this seat; F3 stays open.

Requested change:
- F3: add a top cue to .queue-scroll or keep the row name sticky; recapture phone-02b at 390 and 360 px.
- F2: rerun steps 12c to 12g on a shortened export, or record that they were skipped.
- F4: carry the M53 overlay-visibility disposition into M57.
- F5: state that the overlay mute awaits owner sign-off.
- F6: one forced-tie capture at 360 px.
