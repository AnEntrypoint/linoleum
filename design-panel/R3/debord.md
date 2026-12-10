# Debord verdict, R3

Anchor used: The Society of the Spectacle, on the image that stands in for the thing it announces.

Observed:
- desktop-12-export-done.png: "0:33.3 total" beside "Export complete - download started".
- index.html:1542-1550: download set, then status line.
- index.html:2043: tooltip says the speech detector "loads over the network"; lines 172-174 load three scripts from CDNs.
- manifest.webmanifest: "a browser-only video editor"; sw.js:3 precaches none of those scripts.
- desktop-05: 0:00.1 silence card; no Silence label in the lanes at that width.

Findings:
F1 [claim]: The export status matches the download code.
F2 [defect]: "Browser-only" omits the CDN scripts.
F3 [claim]: The network load is disclosed in the tooltip, not the manifest.
F4 [claim]: The Silence promise holds in the stack only.
F5 [defect]: "0:33.3 total" is unverified until F40 closes.

Verdict: OBJECT

Requested change:
F1: none.
F2: Name the CDN loads in the manifest, and precache them or state the prior-visit need.
F3: Repeat the disclosure in the manifest.
F4: Label silence segments in the lanes.
F5: Show the export length beside the UI total.
