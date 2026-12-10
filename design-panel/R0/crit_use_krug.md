# Critic: Usability (Krug), R0

- Anchor used: Krug, Don't Make Me Think: the five-second test (what is this, what do I do next); "don't make me think" (self-evident clickables); get rid of needless words.
- Observed: Phone 390 px, empty state (phone-00-empty.png): overflow 1025 px, header 1415 px wide, preview 0 px; the only guidance "Load a video to begin..." is squeezed to one word per line. The import modal sits at x=522, y=1363, off screen, and the screenshot is dimmed with no modal (phone-01). Desktop (desktop-05): "Choose file" becomes "Add clip", the stack buttons B, C, check and minus have no labels, the status line is clipped ("re-cu"), and tracks B/C are unlabeled empty rows.
- Findings:
  - F1 [defect] Phone first screen fails the five-second test: the first action (Choose file) is partly cut off, and the instruction and Download are unreachable.
  - F2 [defect] The import prompt is invisible and untappable; the dimmed page looks frozen. A second drop vanishes silently.
  - F3 [claim] The B, C, check and minus buttons do not say what they do; the visitor must guess or experiment.
  - F4 [claim] The status line, which carries the results, is clipped, and "Mark Speech" and "Linear Scene Editor" give no plain description of the job.
- Verdict: OBJECT
- Requested change: F1 stack the columns on narrow screens and keep Choose file and the one-line instruction in view. F2 show the modal in the viewport and acknowledge any extra drop. F3 give each button a visible word or tooltip ("Copy to overlay B"). F4 wrap the status and name the verbs plainly.
