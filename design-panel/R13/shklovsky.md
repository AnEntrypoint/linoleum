# Critic: Shklovsky (anchor), round R13

Observed:
- phone-08-overlay-tracks-b-c.png and desktop-08-overlay-tracks-b-c.png: Overlay 1 clip under Main scene 2, Overlay 2 clip under Main scene 3; a chip row (number, Leave out, Remove) sits under each track bar.
- phone-05-stack-two-sources-speech.png and desktop-05a-nature-waiting-in-queue.png: "1 waiting" with the queue fold closed; nature.webm named nowhere.
- phone-results.json and desktop-results.json: stack 360 px at step 03, 332 px at step 05; export status at step 12.
- site/index.html:874-906 (syncTracksBC plays the first enabled clip in order), 1913-1944 (overlapsOnA and unclaimed), 1948 (not played label), 1965-1973 (chip row), 803-815 (toggleSceneBC, removeSceneBC), 2272-2273 (render captures history), 1649 (export status), 2170 (queue fold).

Findings:
F1 [praise] R12 F1 holds. The lane claims spans in the order syncTracksBC plays them, so a duplicate copy is drawn once and the second copy is counted as not played. Leave out and Remove are undoable because render() captures history.
F2 [praise] R12 F2 holds: "N not played" is visible text on the track label (1948).
F3 [praise] R12 F3 holds: the phone silence card keeps Leave out and Remove, and the Find speech status reads whole.
F4 [defect] R12 F4 is still open, third deferral. After Find speech the only trace of nature.webm is "1 waiting".
F5 [defect] R12 F5 is still open: the stack is 360 px at step 03 and 332 px at step 05.
F6 [claim] R12 F6 is still open. The status gives both lengths with no tolerance: phone "0:33.35; the edit is 0:33.35", desktop "0:33.25; 0:33.19". The criterion is still the user's decision (M33), so no reader can tell whether the gap matters.
F7 [defect] The chip row sits under the bar, not beside its clip; its only link is the number (1967-1968), and that number sits against the playhead line (phone x about 197, desktop x about 379). Non-blocking.
F8 [claim] Leave out, Put back and Remove were checked by probe only. No screenshot shows the chip row after Leave out or the duplicate case. Non-blocking.

Verdict: ACCEPT. Blocking items: none. F4 to F6 are non-blocking and deferred; F7 and F8 are non-blocking.

Requested change:
- F4: name the waiting file in the Scenes status after a run, or open the queue fold then.
- F5: reserve the status height so a wrapped status does not move the stack.
- F6: state the tolerance next to the two figures once the user sets the criterion.
- F7: give the chip row its own gutter so the number clears the playhead, or place each chip beside its clip.
- F8: add the Put back state and the duplicate case to the next harness as screenshots.
