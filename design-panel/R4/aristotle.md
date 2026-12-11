# Critic: Aristotle (anchor), round R4

Observed:
- phone-05-stack-two-sources-speech.png (390 px): the Find speech status shows the full sentence over three lines, ending "no speech in."
- phone-05: the monitor and transport sit above the tab bar with the stack scrolled.
- desktop-08-overlay-tracks-b-c.png: Overlay 1 and 2 clips drawn at their duration width.
- /config/linoleum/site/index.html lines 76-77: .seg-bc::before at left:-22px and right:-22px.
- /config/linoleum/DESIGN-LOG.md, M21 section: F52 closed by construction; its own criterion needs the 16 px element box in a desktop state.
- desktop-results.json and phone-results.json: under44 is 0 in every state; no effective-box or clip-width field is saved.
- DESIGN-LOG.md, F26 closure: "a real speech sample", which is piper TTS output.

Findings:
F1 [praise] The R3 F2 clipping is gone: the speech reason reads in full at 390 px.
F2 [praise] F38 holds: the monitor and transport stay on screen above the tab bar.
F3 [defect] F52 is closed against its own criterion. No short clip was made and no effective box is saved, so "0 targets under 44 px" has no artifact behind it. The construction (width + 44 px) is sound; the closure is not measured.
F4 [claim] F26 says "real speech". The sample is synthetic TTS with synthetic room tone, so the closure covers synthetic speech only.
F5 [claim] R3 F3 is unchanged: "found no speech in" reads as quiet, while F57 shows room tone scored as speech.
F6 [claim] The 22 px extension overlaps neighbouring clips on one track within 22 px; the later clip takes the overlap. The M21 rationale does not say so.

Verdict: OBJECT. Blocking: F3.

Requested change:
F3: probe a 0.3 s overlay clip, save its element and effective boxes in the results JSON, or log F52 as open pending the probe.
F4: write "synthetic speech (piper TTS)" in the F26 closure.
F5: reword to "the voice detector scored no speech there".
F6: state the overlap in the M21 rationale, or shrink the extension where a neighbour is within 22 px.
