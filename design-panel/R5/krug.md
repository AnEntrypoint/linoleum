# Critic: Krug (anchor), round R5

Observed:
- phone-03-stack-after-split.png, phone-05a-nature-waiting-in-queue.png, desktop-05a-nature-waiting-in-queue.png: the three explanations are folded into "How each mode works" (index.html line 2104, open only while no scene exists).
- site/index.html lines 1828-1830: the toggle reads "Leave out" / "Put back".
- phone-05-stack-two-sources-speech.png: "Overlay 1 and 2 play over Main" in the footer; tab reads "Scenes 9 · 1 waiting" on two lines.
- phone-00-empty.png: unchanged, one blue action.

Findings:
1. [praise] Empty screen still passes the five-second test: one blue Choose files, one URL field, one sentence.
2. [praise] R4 F5 resolved: the toggle names its action, with Move up and Down beside it. R4 F3/F4 resolved enough: the waiting file's row is whole, nothing half-hidden, and a card shows beneath it on the phone (phone-03).
3. [defect, non-blocking] With one file waiting, "Add all as" and the file's own As is / Split / Split + speech are the same three buttons twice (phone-03, desktop-05a). Show "Add all as" only when two or more wait.
4. [defect, non-blocking] The queue still takes about half the stack; on phone-05a the one card in view is a hatched sliver. It is a transient decision, so acceptable, but cap the queue height.
5. [claim] R4 F6 stands: F38 closed, F27 declined.

Verdict: ACCEPT (no blocking item; F3 and F4 are polish).

Requested change:
- Hide "Add all as" when one file waits.
- Keep the queue to one row plus the fold, so two cards show.
