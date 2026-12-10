# Aristotle critic, R1

Anchor used: Rhetoric (Aristotle), the three appeals and the enthymeme's unstated warrant.

Observed:
- index.html:569-570, 1350-1351: status gives counts and the 5-second fallback in words.
- index.html:184: mode text says "Auto-detect cuts" and "segments"; status says "sections".
- index.html:2038: Find speech title names "RNNoise".
- index.html:2060: footer names Ctrl+Z only.
- Screenshots (status line only): desktop-05 and phone-05 show it in full.

Findings:
F1 [praise] Status sentences give the count and the fallback in words, so claim and grounds sit together.
F2 [defect] One action, two names: "segments" at index.html:184, "sections" in the status.
F3 [defect] The Find speech title names RNNoise, an engine term, in a tooltip touch users cannot read.
F4 [defect] The footer names undo but not redo.
F5 [claim] The status asserts "3 speech sections" as fact; no real speech has been tested (F26), so the warrant is missing.

Verdict: OBJECT

Requested change:
F1: none.
F2: use "sections" and "Find speech" at index.html:184.
F3: put the gloss in visible text, or drop "RNNoise" from the title.
F4: add redo (Ctrl+Shift+Z, Ctrl+Y) to index.html:2060.
F5: qualify the count as an estimate until F26 closes.
