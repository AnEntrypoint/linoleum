# Critic: Rhetoric (Aristotle), round R3

Anchor used: Rhetoric (Aristotle), Book I: a claim is believed when its reasons reach the audience in full (logos).

Observed:
- index.html 1352-1354 (state.status after Find speech): "...2 silence sections. Silence sections are the parts the voice detector found no speech in."
- m12-desktop/desktop-05 (1280 px): the sentence fits on one footer line.
- m12-phone/phone-05 (390 px): three lines; "no speech in." is cut off under the tab bar.
- Brief F26: speech sections are not checked against real speech.

Findings:
F1 [praise] The status now says what silence means, in the same line as the count.
F2 [defect] At 390 px the reason clause is hidden, so the phone reader loses the explanation.
F3 [claim] "found no speech in" states a detector result as fact while F26 says it is unchecked.

Verdict: OBJECT (F2 blocks; F3 open).

Requested change:
F1: none.
F2: leave room above the tab bar at 390 px, or let the status strip scroll, so the last clause shows.
F3: reword to "the voice detector scored no speech there", or check against real speech first.
