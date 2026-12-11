# Critic: Krug (anchor), round R4

Observed:
- phone-05-stack-two-sources-speech.png: the status now wraps in full ("...found no speech in."). Fixed since R3.
- phone-03-stack-after-split.png, phone-05a-nature-waiting-in-queue.png: with one file waiting, the queue block (heading, three explanations, file row) fills the stack area. Four scenes found, none visible; one blue sliver. In phone-05 the file row's buttons are cut by half-hidden "To Overlay 1/2" buttons.
- desktop-05a-nature-waiting-in-queue.png: the explanation text is cut mid-sentence ("loads over the"), and the cards below show through the edge.
- site/index.html line 1805: the toggle still reads "In sequence".
- phone-00-empty.png: unchanged, one blue action.

Findings:
1. [praise] Empty screen: one blue Choose files, a URL field, one sentence. Passes the five-second test.
2. [praise] Phone status (R3 F3) is no longer clipped.
3. [defect] R3 F4 is not fixed, and the failure is plainer. The explanations plus the file row take the whole stack on a phone, so the user who just imported cannot see what they imported. Blocking.
4. [defect] Queue block overlaps and clips the cards on both viewports (half-buttons, cut text). Blocking, same cause as F3.
5. [defect] R3 F5 is not fixed: "In sequence" is still a noun. The title says "Leave this scene out", but only the label is seen. Blocking.
6. [praise] F38 closed by measurement is accepted (monitor visible at five sizes). F27 decline stands.

Verdict: OBJECT (blocking: F3 and F4 queue crowding and clipping, F5 toggle label).

Requested change:
- Show the three mode explanations only when no scene exists, or put them in one title on the buttons; cap the queue to one row per file.
- Keep the queue inside its own box so it cannot overlap cards.
- Label the toggle with its verb ("Leave out" / "Put back").
