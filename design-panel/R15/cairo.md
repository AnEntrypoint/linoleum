# Critic: Cairo (anchor), round R15

Observed:
- site/index.html:63 (.track-row flex-shrink 0), 137-139 (.statusbar, .status with -webkit-line-clamp 2), 704 (waiting status text), 1840 and 1902 (silence explanation as title only), 1961 ("N not played" plain span), 1415 (scroll to first silence card), 2169 (queue summary, closed by default).
- evidence/M38: lanes-duplicate-390, status-speech-390, status-speech-360.
- m38-phone: phone-04, phone-05, phone-08, phone-12. m38-desktop: desktop-04, desktop-05, desktop-08.
- phone-results.json: export 0:33.44 against 0:33.35 (+0.09). desktop-results.json: 0:33.26 against 0:33.19 (+0.07). pageErrors empty on both.

Findings:
F1 [praise] R14 Shklovsky F3 and Krug F6 resolved. lanes-duplicate-390 shows Overlay 1's bar inside its row with its chips beneath; no overlap with Overlay 2.
F2 [praise] R14 F4 clipping resolved in text. The Find speech status is two lines at 390 and 360 with no clipped line (status-speech-390, status-speech-360).
F3 [defect] R14 F4 only partly resolved. The silence explanation now lives in a title (1840, 1902), which touch cannot show, so phone users get no reason for a silence card. Non-blocking.
F4 [defect] R14 F3 still open: "N not played" (1961) has no action (lanes-duplicate-390). R14 F7 still open: phone-04 and desktop-04 say "choose how to add it" while the queue is folded. Non-blocking.
F5 [claim] R14 F5 still open: M38 captured no partly covered clip at 0 s or 2 s.
F6 [claim] Export: phone +0.09 s, desktop +0.07 s. Both are inside the 0.1 s criterion; the phone margin is 0.01 s. Not reopened.
F7 [claim] The status clamps at two lines (138). The fix relies on shorter text, so a longer status is cut silently. Latent, non-blocking.

Verdict: ACCEPT. No blocking item.

Requested change:
1. Give "N not played" an action that opens its chips, or drop it (R14 F3).
2. Show the silence explanation as visible text at phone width, or behind a tap (R14 F4 remainder).
3. When a file waits, open the queue or name its "Waiting files" control in the status line (R14 F7).
4. Capture a partly covered clip at 0 s and 2 s (R14 F5).
