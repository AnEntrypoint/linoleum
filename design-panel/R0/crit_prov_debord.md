Anchor used: Debord, The Society of the Spectacle, Theses 1, 15, 18.
Observed: evidence.md. Phone 390 px: import modal at x=522, off-screen (phone-01: dimmed, no modal). Desktop-05: status clipped at "re-cu". Mode copy says "Auto-detect cuts"; CORS path cuts fixed 5 s chunks. Speech tested only on synthetic bursts.
Findings:
F1 [claim] "Auto-detect cuts" and "speech segments" are sold as analysis; CORS sources get fixed chunks, and speech was never checked on real audio (Thesis 18).
F2 [defect] The chooser the Share and Open With promise leads through is unreachable at 390 px, while the status says "Drop a video file" (Thesis 15).
F3 [defect] A second drop while the modal is open is discarded silently (Thesis 15).
F4 [defect] The status line, the only report of the result, is clipped (Thesis 1).
Verdict: OBJECT
Requested change:
F1: Say "5-second chunks when pixel access is blocked"; say "speech" only after a real-speech test.
F2: Fit the chooser in the viewport at phone width; verify by touch.
F3: Queue or message a drop received while pendingImport is set.
F4: Let the status line wrap or sit in the stack column.
