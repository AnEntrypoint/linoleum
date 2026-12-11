# Critic: Krug (anchor), round R9

Observed:
- m29-phone-20261211110419: phone-00-empty, phone-03-stack-after-split, phone-05a-nature-waiting-in-queue, phone-08-overlay-tracks-b-c, phone-results.json (empty-state ovf 0, under44 0, tiny 0).
- m29-tracks-390-20261211110419.png.
- m29-desktop-20261211110419: desktop-05-stack-two-sources-speech, desktop-12-export-done.
- DESIGN-LOG.md M27; site/index.html lines 697 and 2095.

Findings:
1. [praise] The empty screen still passes the five-second test: Choose files, URL field, "No scenes yet" (phone-00).
2. [praise] R8 F6 is resolved: the Tracks capture shows the Tracks tab with Main 1 to 4 and clips on Overlay 1 and 2, each under the Main scene it matches. A phone render of B and C exists now.
3. [claim] phone-08 still shows the Scenes pane despite its name; the log points to the Tracks capture, which is honest, but the step name misleads.
4. [defect, non-blocking] R8 F3 unresolved: the tab still wraps, "Scenes 9 · 1 waiting" on two lines (phone-03, 05a, tracks). Line 2095 is unchanged. Fourth round deferred.
5. [defect, non-blocking] R8 F4 unresolved: phone-03 cuts the first card's Leave out and Remove at the stack edge. Phone-05a and desktop-05 are clean.
6. [claim] R8 F2 stays deferred; status names the last result, not the waiting file (phone-03).
7. [praise] desktop-12 states "File is 0:33.0 long; the edit is 0:33.2", so the gap is shown, not hidden.

Verdict: ACCEPT (no blocking item; F4 and F5 are polish deferred a fourth time)

Requested change:
- Shorten the tab to "Scenes 4 +1", or move the count out of it.
- Scroll the first card's action row into the stack.
- Rename phone-08 to match what it shows.
