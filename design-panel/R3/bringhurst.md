# Bringhurst critic, R3

Anchor used: Bringhurst, The Elements of Typographic Style.

Observed:
- index.html: system UI font; no body line-height; 12/14/16 px.
- phone-05 PNG (m12-phone): status text's last line cut by the tab bar.
- desktop-05 PNG (m12-desktop): foot breaks "set in or" / "out".
- desktop-05 PNG: counts read "(7/7)", "of 9", "7 +1".
- desktop-05 PNG: unlabelled 4 px silence sliver between segments 6 and 8.

Findings:
F1 [defect] Phone status line clipped at 390 px.
F2 [defect] Key hints break mid-phrase; chords split from their words.
F3 [defect] One count, three forms.
F4 [claim] Numbers skip silence (6, 8, 10), so gaps read as missing scenes.
F5 [claim] 12 px status with default leading is at the floor for a phone.
F6 [praise] Tabular trim figures, true minus sign, tracked uppercase heads.

Verdict: OBJECT

Requested change:
F1: Reserve room above the tab bar so no status line is cut.
F2: Bind chords to words with non-breaking spaces.
F3: Write every count one way, such as "7 scenes".
F4: Label the sliver, or state in the foot that numbers skip silence.
F5: Body line-height near 1.5; phone status 14 px.
F6: none.
