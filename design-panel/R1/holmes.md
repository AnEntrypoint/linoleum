# Holmes verdict, R1

Anchor used: Mismatch (Kat Holmes).

Observed:
- index.html: one aria attribute; no aria-live, aria-pressed or aria-selected.
- Scene buttons "To B", "To C", "On"/"Off"; lanes named "Overlay 1", "Overlay 2".
- phone-06 and phone-08 both show the Scenes pane; no phone Trim or Tracks frame.

Findings:
F1 [defect] "To B"/"To C" name tracks by letter; lanes say "Overlay 1/2".
F2 [defect] "On"/"Off" toggles carry no scene name and no aria-pressed.
F3 [defect] Status and sweep progress lack aria-live.
F4 [defect] Phone footer shows "I / O" and "Ctrl+Z" to users with no keyboard.
F5 [claim] "Find speech" and "Split + speech" are unglossed on screen.
F6 [claim] Lane clips identify sources by hue and number only.
F7 [praise] Play label switches with state; status lines are plain sentences.

Verdict: OBJECT

Requested change:
F1 Show "Copy to Overlay 1" and "Copy to Overlay 2" as visible text.
F2 Give each toggle aria-pressed and the scene's name.
F3 Add aria-live="polite" to the status line.
F4 Hide the key footer below the phone breakpoint.
F5 Gloss each import mode in visible text.
F6 Show the source name on each lane clip.
