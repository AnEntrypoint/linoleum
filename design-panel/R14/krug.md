# Critic: Krug (anchor), round R14

Observed:
- m37b-phone: phone-00-empty, phone-03-stack-after-split, phone-08-overlay-tracks-b-c, phone-12-export-done, phone-results.json (ovf 0, under44 0).
- m37-desktop: desktop-05-stack-two-sources-speech, desktop-12-export-done.
- DESIGN-LOG.md M35 to M37; R13 verdict re-checked item by item.

Findings:
1. [praise] Empty screen still passes the five-second test (phone-00): Choose files, URL, "No scenes yet", one status line.
2. [praise] R13 F6 resolved: phone-03 tab is "Scenes 4" over a "1 waiting" badge, one line each, no wrap.
3. [praise] R13 F7 resolved on phone: phone-03 shows the first card whole, with To Overlay 1/2, Leave out and Remove all visible, and the next card peeking.
4. [praise] R13 F8 resolved: phone-03 and desktop-05 status carry "Waiting to be added: nature.webm" on its own line.
5. [praise] R13 F5 half resolved: the clip number now sits clear of the playhead (phone-08, desktop-12).
6. [defect, non-blocking] phone-08: the Overlay 1 Leave out and Remove row runs about 4 px into the Overlay 2 lane; its bottom border is hidden. Row is 89 px, buttons need 44 plus lane 44.
7. [defect, non-blocking] The row is still a bare "1"; unambiguous with one clip, vague with three.
8. [defect, non-blocking] desktop-05 and desktop-12: the stack is scrolled mid-list, so the first card is off screen. Intended after Find speech, odd after export.
9. [claim] M35 export: phone +0.09 s, desktop +0.01 s (phone-12, desktop-12), inside 0.1 s. Not reopened.

Verdict: ACCEPT (no blocking item; F6 to F8 are polish)

Requested change:
- Add 8 px to the overlay row height so the buttons clear the next lane.
- Label the buttons "Leave out clip 1" or show the clip's name.
- Reset the stack scroll to the top after export.