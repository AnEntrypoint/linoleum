# Critic: Cairo (anchor), round R23

Observed:
- Fresh renders m53-phone-23 (phone-05a, -08, -09, -12) and m53-desktop-23 (desktop-08, -12). pageErrors [] in both results files.
- ffprobe in the results files: phone 33.321 s against the edit 33.352 s (-0.032 s); desktop 33.128 s against 33.192 s (-0.064 s).
- site/index.html:149 (.status still clamped to two lines), :291-294 (cutNote), :1675 (0.005 floor), :1756-1759 (export status, exportCuts), :73 (.bc-row z-index 1).
- Zooms of phone-12 (status, two lines, complete), desktop-12 (scene 3 card "Cut 0.01 s at export"), and the chip rows in phone-12 and desktop-08.

Findings:
F1 [praise] R22 F1 holds: phone-08 "More below" line, phone-05a queue folded above the monitor, phone-09 undo names the clip.
F2 [defect] Blocking. The status is now legible at 390 (phone-12), but it names one shortened scene of seven: "most scene 4 (kitchen.webm) by 0.05 s". The other six appear only as card tags, and no phone capture shows one. The list the R22 verdict asked for is not shown, and M51 records no decline. The clamp at :149 remains: the second line of phone-12 has about 147 px spare, so a source name about 20 characters longer would push "by 0.05 s." onto a clamped third line (estimate from the capture).
F3 [praise] R22 F3 resolved: :1675 drops cuts under 0.005 s; neither status nor card shows "0.00".
F4 [claim] Open, not blocking: no second-source capture. Both monitor frames show the same kitchen frame (M51 admits it), so the lane captures are the only overlay evidence.
F5 [praise] R22 F5 resolved: chip number "1" is visible beside the playhead in both zooms.
F6 [defect] Not blocking: "most scene 4" reads ungrammatically. exportCuts (:1759) persists until the next export, so a card tag can outlive the edit it describes.

Verdict: OBJECT. Blocking item: F2 (at 390, six of seven shortened scenes are not shown in any capture, and the status clamp still hides long tails).

Requested change:
1. At 390, show every shortened scene: either let the export message wrap without the clamp, or capture the Scenes tab after export at 390 with each "Cut" tag visible. Record which route was chosen (F2).
2. Reword to "largest cut: scene 4 (kitchen.webm), 0.05 s" (F6).
3. Clear or scope exportCuts when the edit changes (F6).
4. Re-capture the overlay with a second source (F4).
