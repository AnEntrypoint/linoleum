# Critic: Bringhurst (anchor), round R26

Observed:
- site/index.html:159 (.queue-list, nested scroller removed), 292 (sameMain guard for cut tags), 1543 (B/C export gain 0), 1765 (tie naming), 2377-2378 (trackVideoB and trackVideoC muted={true}); AGENTS.md Tracks B and C bullet (29993 bytes).
- Renders: m61-phone-33 phone-02, phone-02b, phone-08, phone-12, phone-12h, phone-13; m61-phone360-33 phone-02, phone-02b, phone-12; m61-desktop-33 desktop-02b.
- Twenty runs, m62-desktop-1 to 10 and m62-phone-1 to 10: file length minus edit length recomputed from results and logs, -0.074 to -0.020 s, as M55 states.

Findings:
F1 [praise] R25 F2 holds at 390 and 360: "Add all as" and the first file row sit above the More below band (phone-02, phone360-02). The single scroller still reaches the last row (phone-02b).
F2 [praise] R25 F4 holds: the Main tag "Planned cut 0.08 s" survives an overlay Remove (phone-12h, then phone-13).
F3 [praise] R25 F5 and F6 resolved, blocking item cleared: copies are muted in preview and run at export gain 0. M55 export with and without a copy: mean -14.8 and -14.9 dB, max -0.0 dB both, where the earlier summed peak was +6.9 dB. The withdrawal of the M54 deferral is justified.
F4 [praise] R25 F3 resolved in code (1765): ties are named. Not rendered; a three-way tie names only one other scene, since find stops at the first (1764).
F5 [claim] R25 F5 asked for a per-clip sound toggle as the owner's option. It is neither built nor declined with a reason. Non-blocking.
F6 [claim] R25 F1's left-out-scene render is absent from M55 and m61. Non-blocking.
F7 [claim] The 30000-byte AGENTS limit is kept on "I have not established where it applies", which is no measured reason. Non-blocking.

Verdict: ACCEPT. No blocking item on this seat; R25 F5 and F6 are resolved and measured.

Requested change:
- F5: build the per-clip sound toggle, or record in the design log why the owner option is not needed.
- F6: render a Main scene left out before the largest cut and check the numbering.
- F4: render a tie, or name every tied scene.
- F7: name the source of the 30000-byte limit, or drop it as a declined reason.
