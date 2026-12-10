# Krug critic, R3

## Anchor used
Don't Make Me Think (Krug): five-second test; what is clickable.

## Observed
- desktop-00, phone-00: one blue "Choose files", URL field, "No scenes yet".
- phone-01: waiting file shows As is / Split / Split + speech.
- m12-phone phone-05: status wraps and is cut off at "no speech in..."; stack shows about one card while a file waits.
- index.html line 1729: card toggle reads "In sequence" / "Left out".

## Findings
- F1 [praise] Empty screen has one obvious first action.
- F2 [praise] Import modes are plain visible buttons.
- F3 [defect] Phone status is clipped; the new silence gloss is the lost part.
- F4 [defect] Phone: waiting queue leaves about one card of stack.
- F5 [claim] "In sequence" reads as a label, not a button.
- F6 [claim] F27 and F38 declines accepted.

## Verdict
OBJECT

## Requested change
- F3: let the phone status grow to its full text, or shorten the gloss.
- F4: cap the queue height or collapse it to one row.
- F5: label it with a verb ("Leave out" / "Put back").
- F6: none.
