# Critic: Krug, round R34

Observed:
- Build at HEAD a7eb3fd, clean tree. Probe outputs and screenshots: r34/krug/ in the scratchpad (layout-*.json, select-*.json, caption-*.json, trim-phone-*.json, p640.png, p720.png, d1280.png, trim-p844-*.png).
- site/index.html:253 and :256 (sticky status above 719 px wide; static under 700 px tall), :254 (preview 150 px at 820 px tall), :3395-3437 (wrapCaptionLines and drawSceneCaption; size loop :3419-3427), :3819 (caption field, maxlength 120), :3825 (Audio waveform canvas), :3873-3890 (gain and fade fields), :4052, :4078 and :4088 (help line, Select scenes, Remove selected).

Findings:
F1 [praise] R33 F3 is fixed. Under 700 px tall the status bar is static; at 390x640 the transport sits at 409-582 and every transport button hit-tests to itself (layout-640.json; p640.png).
F2 [praise] R33 F4 is fixed. At 1280x800 no transport button overflows and each hit-tests to itself (layout-1280.json, btns overflowX false). The empty outlined box right of Fullscreen (d1280.png) is the idle level meter, already an owner item in M81; not re-argued.
F3 [praise] R33 F6 and F7 are fixed. At 390x844, Select scenes, two taps and Delete take the stack from 4 to 2; the bulk bar is 120 px, as M81 states (select-390x844.json). Remove selected sits in the phone group (:4088) and the help line names it (:4052). The zoom readout now reads 100% beside the 1x speed select (d1280.png).
F4 [praise] R33 F8 is closed by the build: the trim waveform draws in the Trim pane and in the lanes (d1280.png; trim-p844-gain.png).
F5 [praise] R33 F11 is answered by measurement: at 390x844 and 390x640 every phone trim control (In and Out, label, caption, waveform, gain, both fades, Reset, Preview, Split) hit-tests to itself at 44 px (trim-phone-844.json, trim-phone-640.json; trim-p844-gain.png).
F6 [defect] Blocking. The caption fit drops text when there is no space to break on. wrapCaptionLines splits only on whitespace (:3396) and the size loop tests height only (:3425). An unspaced 120-character caption draws as one line 2829 px wide on a 1280 px canvas, starting at x -798 (caption-fit.json, unbroken). A 120-character CJK caption is 4000 px wide on 1280x720 and 7000 px on 720x1280 (caption-cjk.json). M81's claim that all 120 characters draw holds only for spaced text; the export loses the rest with no warning. Fix: break over-wide words by character; fit size to width too.
F7 [defect] Non-blocking. The sticky status bar covers Fullscreen between 701 and 725 px tall. At 390x720 the status is 601-663 and Fullscreen is 584-628; its centre hit-tests to the status bar (layout-720.json, btns[6]), and p720.png shows the button cut. At 740 and 780 px it does not (layout-740.json, layout-780.json). The rule at :256 stops at 700 px, so the band is open. Fix: extend the static rule to 725 px tall.
F8 [defect] Non-blocking. Fade lengths read as clock times. The In and Out fade sliders show 0:00.0 (:3883 and :3888 use fmt, which returns m:ss.s), beside a gain that reads 0.0 dB (trim-p844-gain.png). A length of 0 to 3 s reads like a timestamp. Show seconds, as 0.0 s.
F9 [claim] Non-blocking. On the Trim tab at 390x844 the first screen holds the monitor, the transport and a clipped TRIM header; the In and Out fields begin below the fold (trim-p844-top.png).
F10 [claim] Carried, not re-argued: the unlabelled idle meter (owner item, M81); the preview meter zero (OVERRULE, M81, meter-diagnosis.json); R33 F10 (DEFERRED, M68), for which this round holds no evidence.

Verdict: one blocking item, F6, which is a defect in the fix M81 claims for R33 F5. F7 is a band the M81 phone rule does not reach. The other R33 items are closed on the build at a7eb3fd.
