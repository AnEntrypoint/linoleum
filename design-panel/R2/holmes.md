# Holmes critic, R2

Anchor used: Mismatch (Kat Holmes): exclusion is a mismatch between a design and the people it leaves out.

Observed:
- desktop-05, desktop-08: card actions end "Re", clipped.
- index.html 1981-1983: pane buttons mark state only by class "on"; 1981 reads "+{waiting}".
- index.html 2041: Find speech explained in a title attribute only.
- index.html 2063, 2146: footer names Ctrl; handler also accepts metaKey.
- m10-floor.txt: 12 of 12 at three widths.

Findings:
F1 [defect] Remove is clipped on the desktop card.
F2 [defect] Phone pane tabs expose no selected state; "+1" is unglossed.
F3 [defect] Find speech and Split + speech are explained only on hover.
F4 [claim] "Overlay", "In sequence" and "Alt+↑↓" assume a premise the newcomer lacks.
F5 [defect] The footer names only Ctrl, though Cmd also works.
F6 [praise] Phone Mobile Floor holds at 12 of 12.

Verdict: OBJECT

Requested change:
F1: Wrap card actions onto two rows so Remove shows whole.
F2: Add aria-pressed to pane buttons; read "1 waiting".
F3: Show a visible one-line gloss beside Find speech.
F4: Say "Alt plus up or down arrow"; gloss overlay once.
F5: Name "Ctrl or Cmd+Z" and "Ctrl or Cmd+Y".
F6: none
