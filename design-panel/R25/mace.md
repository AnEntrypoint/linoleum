# Critic: Mace (anchor), round R25

Observed:
- m60-phone-30: phone-02b, phone-08, phone-12, phone-12h, phone-13. m60-desktop-30: desktop-08, desktop-12h. Evidence M53: phone390-queue-02, phone360-queue-02. Evidence M54: phone360-export-status.
- site/index.html L156-159, L1590, L1680, L1759, L1763, L2316, L2375-2376.
- audit-report.json L148; AGENTS.md 29993 bytes.
- ffmpeg on scratchpad assets/kitchen.webm (640x360; street.webm and nature.webm are also 640x360).

Findings:
F1 [praise] R24 F1 and F2 hold; phone-12 and phone-13 status read in full at 390 and 360, and the removed clip is named.
F2 [praise] R24 F3 holds; the More below cue shows with files waiting.
F3 [praise] R24 F4 is resolved: the cue sits outside .queue-scroll (L2316), and phone390-queue-02 and phone360-queue-02 show "Add all as" whole.
F4 [defect, non-blocking] R24 F5 is partly resolved: status and cards agree at two decimals (phone-12, phone-12h), but L1759 compares unrounded values, so a tie at 0.05 s is not shown.
F5 [claim] R24 F6 and F7 hold: the assets are 640x360, and the floor at L1680 is 1/30 s.
F6 [defect, non-blocking] R24 F8 is open: the 30000-byte limit has no source; audit-report.json L148 records 30720, which leaves 727 bytes at 29993, enough for the band.
F7 [defect, BLOCKING] M54's overlay-audio reason is wrong. Main alone peaks at +0.9 dB (float). Copy summed with Main peaks at +6.9 dB (0 ms), +4.1 (5 ms), +4.0 (20 ms) and +3.6 (500 ms). Zero-dB samples rise from 44 to 4933 at 20 ms. The mix clips, so "not evidence of clipping" is false. The +2.9 dB mean rise reproduces. The copy is unmuted in preview (L2375-2376) and export (L1590).

Verdict: OBJECT. Blocking: F7. Its deferral rests on a reason that does not hold, so R25 is not quiet and the two-round test restarts.

Requested change:
1. Correct the M54 clipping sentence with the peaks and zero-dB counts above.
2. Put those figures to the owner as the reason for the ruling. Alternatively, mute a same-source overlay copy by default, the measured case, and keep the owner question for other sources.
3. Cite the 30720 limit in audit-report.json L148 in place of 30000, and add the band if it fits (F6).
4. Show ties at two decimals (F4), non-blocking.
