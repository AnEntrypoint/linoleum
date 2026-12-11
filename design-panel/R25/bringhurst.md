# Critic: Bringhurst (anchor), round R25

Observed:
- site/index.html:270, 291, 1566 (cut tags cleared on scene edits), 296-298 and 1957 (Planned cut tag), 1680 (one-frame floor), 1759-1763 (largest cut, status in card order), 156-158 and 2287-2316 (queue, More below outside the scroller), 894-914 (copySceneToTrack, the only creator of overlay clips), 984 and 1544 (0.3 s sync tolerance), 1542 and 1590 (B/C gain and export mute), 2375-2376 (overlay video elements, no mute).
- Renders: m60-phone-30 phone-02, phone-08, phone-12, phone-12h, phone-13; m60-desktop-30 desktop-12h; m60-phone360-30 phone-12; design-panel/evidence/M53/phone360-queue-02.png; design-panel/evidence/M54/phone360-queue-scrolled-last-row.png.
- Audio: m60-phone-30/linear-edit.webm (ffmpeg volumedetect: mean -14.7 dB, max 0.0 dB, 3430 samples in the 0 dB bin); scratchpad/assets/kitchen.webm (mean -14.8 dB, mono, 44 samples in the 0 dB bin).

Findings:
F1 [praise] R24 F3 closed in code: the status numbers the largest cut in card order (1763). The requested left-out-scene render is not in M54; add it, not blocking.
F2 [praise] R24 F4 closed: "Add all as" and the first file row sit above the More below band at 390 and 360 (phone-02, M53 360 capture).
F3 [praise] R24 F5 and F6 closed: scene 4's tag is captured (phone-12h, desktop-12h) and sub-frame cuts are not reported. Ties still resolve silently to the earlier scene (1759); word the tie or state the rule.
F4 [praise] Tags now survive an overlay Remove (phone-12h, phone-13), as M54 measured.
F5 [defect, blocking] The overlay-copy sound DEFERRAL does not hold. Overlay clips come only from copySceneToTrack, so each copy duplicates a Main range and its sound. It plays unmuted in preview (2375-2376) and export (1590, gain 1 at 1542). The sync tolerance is 0.3 s (984, 1544), so the designed offset is up to 300 ms, which is an echo, not the 20 ms case M54 measured. No AGENTS line requires copy audio, so "by design" is unsupported. "Product decision" does not justify a default that doubles every copy's sound.
F6 [claim] M54's "not evidence of clipping" is unmeasured. A coherent sum of two full-scale peaks exceeds 0 dBFS. The export shows max 0.0 dB with 3430 samples in the 0 dB bin; sources differ, so this does not settle clipping, and nothing on disk clears it.

Verdict: OBJECT. Blocking: F5.

Requested change:
- F5: make overlay copies silent by default (mute trackVideoB and trackVideoC at 2375-2376; B/C gain 0 at 1542 for export), with a per-clip sound toggle as the owner's option. Measure peaks in the copy window before and after.
- F6: measure export peaks over the copy window before any clipping claim.
- F1 and F3: render a scene left out before the largest cut; word ties.
- R25 is not quiet, so the two-quiet-round count restarts.
