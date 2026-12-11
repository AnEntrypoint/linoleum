# Critic: Krug (anchor), round R13

Observed:
- m33b-phone: phone-00-empty, phone-03-stack-after-split, phone-08-overlay-tracks-b-c, phone-12-export-done, phone-results.json (ovf 0).
- m33b-desktop: desktop-05-stack-two-sources-speech, desktop-12-export-done.
- site/index.html lines 2144 (tab label) and 702 (waiting status); DESIGN-LOG.md M33.

Findings:
1. [praise] Empty screen still passes the five-second test (phone-00): Choose files, URL field, "No scenes yet", one line of status.
2. [praise] R12 F2 and F3 hold. phone-08 shows Main, two overlay lanes, and the playhead. The lane matches the M33 probe results.
3. [praise] New: Leave out and Remove sit under each overlay lane (phone-08, desktop-12), so "1 not played" now has an action. Labels are plain verbs at 44 px.
4. [praise] phone-12 status "File is 0:33.35 long; the edit is 0:33.35". Both numbers are in view.
5. [defect, non-blocking] The row's clip number "1" sits half hidden under the playhead line at the left edge (phone-08, desktop-12). The row does not say which clip the buttons act on.
6. [defect, non-blocking] R12 F5 unresolved, seventh round: phone-03 tab reads "Scenes 4 · 1 / waiting" on two lines (line 2144).
7. [defect, non-blocking] R12 F6 unresolved: phone-03 cuts Leave out and Remove at the stack edge; desktop-05 and desktop-12 hide the first card's title.
8. [claim] The status does not name the waiting file (line 702 only on queueing); stays deferred.
9. [claim] F56 and the user decision on the 0.1 s or 0.15 s criterion belong to the owner, not usability.

Verdict: ACCEPT (no blocking item; F5 to F7 are polish deferred a seventh time)

Requested change:
- Shorten the tab to "Scenes 4 +1".
- Scroll the first card fully into the stack on first render.
- Move the clip number clear of the playhead, or label the buttons "Leave out clip 1".
- Name the waiting file in the status.
