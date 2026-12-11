# Critic: Aristotle (anchor), round R25

Observed:
- site/index.html:156-158 and 2417-2419 (queue scroller and cue), 296-298 (cut tag text), 1566 and 1764 (cuts reset and set), 1679-1680 (one-frame report floor), 1758-1763 (largest planned cut, two decimals), 1582-1590 and 2375-2376 (overlay audio, no mute or volume on B or C), 2036 (overlap by source), 2096 (not played).
- Renders m60-phone-30: phone-02, phone-02b, phone-08, phone-12, phone-12b, phone-12h, phone-13.
- ffmpeg on m60-phone-30/linear-edit.webm (33.3 s, Opus).

Findings:
F1 [praise] R24 F1 holds. Removal status names the clip (phone-13); the playhead clears the chip numbers (phone-08); cut tags survive an overlay Remove (phone-12h).
F2 [claim] R24 F2 resolved: overlapsOnA (2036) is the stated reason, and M53's 4:3 test replaces the "no fit change can separate" claim.
F3 [claim] R24 F3 resolved: the report floor is one frame (1680); M53 corrects the wording.
F4 [claim] R24 F4 holds on 29993 bytes, but no source for the 30000 limit is in the repo, only in panel records and runs/ jobs. Name the source.
F5 [defect] R24 F5 reopened, non-blocking: M54 returned to two decimals. Phone 390 reads "largest planned cut 0.05 s on scene 4" with two shortened; 360 reads "0.05 s on scene 9". A tie cannot be checked from the cards.
F6 [praise] R24 F6 resolved: "Add all as" sits above the scroller and the cue at its edge (phone-02); phone-02b scrolls.
F7 [defect] The "not played" 390 capture R24 asked for is absent from R25 renders, non-blocking; the code (2096) exists.
F8 [defect, blocking] The overlay-copy sound DEFERRAL is not accepted. Its cited +2.9 dB is retracted in M54. My check: alone -14.7 dB mean with 3,430 samples at 0 dB; coherent self-mix -9.1 dB with 103,254 at 0 dB; 20 ms offset 28,142 at 0 dB. The default plays the copy at full level in preview and export, so the sum saturates, and the picture adds nothing (phone-08). This is a defect in the default, not only a product choice; the owner chooses the fix.

Verdict: OBJECT. Blocking: F8. R25 is not quiet, so R25 and R26 must both be quiet for the stop test.

Requested change:
1. Make a same-source overlay copy silent by default in preview and export, with an explicit unmute control, or scale that gain so coherent sums stay below 0 dB. Re-measure with the coherent self-mix and log the 0 dB sample count.
2. Rewrite M54's DEFERRED entry with the corrected figures, or record the owner's ruling before R26.
3. Show cut figures to three decimals or name ties.
4. Capture a 390 "not played" chip and name the source of the 30000-byte limit.
