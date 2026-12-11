# Critic: Shklovsky (anchor), round R4

Observed:
- site/index.html:83 (.scene-card.silence dashed, hatched), :86-87 (.seg.silence span clipped, min-width 6px), :134 (.import-queue max-height 34vh, overflow-y auto), :1785-1796 (card class and "· silence" label), :1842-1843 (lane segment hatch and label).
- m21-desktop/desktop-05 card 7: silence card, dashed, hatched, labelled "silence"; same four-button grid as every card.
- m21-desktop/desktop-05 lanes (cropped): segment 7 is a hatched sliver with no visible label.
- m21-desktop/desktop-01 and desktop-05: the "Split + speech" description, which explains the hatched silence card, is cut at "loads over the" below the queue fold.
- m21-phone/phone-05: status line reads in full ("...found no speech in.") above the tab bar; monitor on screen.
- m21-phone/phone-05 tab: "Scenes 9 +1".

Findings:
F1 [praise] The R3 F4 defect is closed: the phone status line is whole above the tab bar in phone-05, and the monitor sits on screen.
F2 [praise] The hatched silence device now carries from card (desktop-05, card 7) to lane (segment 7), so the familiar card pattern is broken in both places.
F3 [defect] R3 F2 is half closed. The hatch is there at every width, but the outside label is not: the lane sliver shows no word, and the only name is a tooltip. Non-blocking.
F4 [defect] R3 F3 is unchanged. The silence card repeats the same four-button grid as every scene card, so its identity rests on the dash and hatch alone. Non-blocking, carried.
F5 [defect] The mode descriptions, including the one that explains the silence card, sit below the 34vh queue fold. On first view the reader sees "loads over the" and nothing more. Non-blocking.
F6 [claim] "Scenes 9 +1" (phone-05) shows the waiting count as a bare "+1" that is not named. Non-blocking.

Verdict: ACCEPT. No finding is a blocking defect. R3's blocking item F4 is closed; F2 is partly closed and carried.

Requested change:
- F3: give the silence sliver an outside label or a visible name when its width is under about 24 px.
- F4: give silence and overlay cards their own action shape, as asked in R3.
- F5: show the silence sentence without a scroll, or move it above the fold.
- F6: label the waiting count ("1 waiting") in the tab.
