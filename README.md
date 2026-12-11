# Linear Scene Editor

A browser video editor that runs entirely on your device. Drop in a video, let it auto-detect scene cuts, trim and reorder the pieces, mark silent stretches, and export a finished clip — no build step, no server, no upload. The editor itself is one HTML file; its three browser libraries (Babel, webjsx, RNNoise) are vendored under `vendor/` so nothing is fetched from a CDN.

## Run it

Open `index.html` in a browser. That's it — no `npm install`, no dev server.

## Install as an app

Served over HTTPS (GitHub Pages, for example), the editor is an installable PWA. Install it from the browser menu on Android Chrome or desktop Chromium. The service worker caches the editor and its vendored libraries on the first visit, so an installed copy opens offline after that; if the editor files cannot be loaded at all, the page says so instead of staying blank.

- **Open with:** choose Linoleum from the "Open with" list for a `.mp4`, `.webm`, `.mov`, `.m4v` or `.ogv` file.
- **Share:** share a video from another app to Linoleum. Each shared video is queued into the import prompt, one after another.

iOS Safari does not implement the Web Share Target or file handler APIs, so sharing into Linoleum needs Android or desktop Chromium.

## Features

- **Load a video** by file drop (dropping a video link from the browser counts as a URL) or by pasting a URL. Each import prompts for how to add it — load as-is (one uncut scene), split into scenes, or split and mark speech — so raw and pre-processed clips can sit side by side in the same stack.
- **Automatic scene detection** — the source is scanned and split into scenes based on visual changes (color histogram / frame-diff analysis).
- **Scene stack** — reorder scenes by drag-and-drop, toggle individual scenes on/off, and preview the assembled sequence. Silence segments are kept in the stack and highlighted red, never deleted, so you can review and remove them yourself.
- **Trim panel** — adjust in/out points per scene against a live clip preview, with a live playhead and scrub-frame preview shown right next to the handle while dragging. In/out points can also be typed (seconds or minutes:seconds), and a scene can be split at the preview position or duplicated from its card.
- **Transport** - previous/next scene buttons, a current/total time readout, click the preview to play or stop, a preview mute toggle and a fullscreen button for the monitor. The main timeline is a focusable slider: arrows step 1 s (Shift 5 s), Home/End jump to the ends.
- **Autosave** - URL-based edits (scenes, order, overlay clips, output ratio) save in this browser and restore on reload. Clips added from files live only in the tab, because a browser cannot store a file handle to reopen later, and the restored-edit message says so.
- **Stack bulk actions** - enable every scene at once, leave all silence sections out of the sequence (or bring them back) in one tap without deleting them, and clear the project with a two-tap confirm (Undo brings it back).
- **Play from wherever you scrubbed** — hitting Play resumes from the point last scrubbed to or clicked in the timeline/trim panel, instead of always restarting the sequence from the beginning.
- **Mark Speech** — re-cuts the enabled scenes into alternating speech and silence segments, gating on RNNoise's own voice-activity-detection score (not a fixed volume threshold, so it holds up across quiet and dynamically-varying recordings) and padding each speech region so cuts don't clip word onsets/offsets. Silence segments stay in the stack, marked red, instead of being removed.
- **Undo/redo** — Ctrl+Z / Ctrl+Y (or Ctrl+Shift+Z) step back and forward through up to 50 scene-stack changes, with matching toolbar buttons. A whole trim drag counts as a single undo step, not one per frame. Delete removes the active scene, Ctrl/Cmd+D duplicates it, and scene cards are focusable (Enter selects). The URL field validates http(s) links and has an Add URL button; a file or URL already waiting is not queued twice.
- **Overlay tracks B and C** — copy any clip from the main stack (track A) onto a second or third simultaneous track using the B/C buttons on its card. B/C clips play back and export at the same time as whatever's on A at that point in the timeline: video overlays on top, audio mixes in. Each track gets its own labeled bar under the main timeline. Each overlay clip can be left out of the sequence, removed from the row under its lane (Undo brings it back), or moved earlier/later in that track's order with the arrow buttons on its chip, and the lane is a focusable slider for the shared position.
- **Live audio-level meter** — a small bar next to the transport controls shows the current playback level in real time via a Web Audio `AnalyserNode`.
- **Export** — renders the final sequence (video + audio, respecting trims, ordering, and enabled/disabled scenes) to a WebM file directly in-browser via `canvas.captureStream()` + `MediaRecorder`, with audio mixed through a shared `AudioContext`. Recording starts once the first scene clock is actually moving, so the file length matches the timeline total, and the button becomes Cancel export while rendering; cancelling downloads nothing.
- **Speech-detection preprocessing** — for detection purposes only, each source's audio is run through a slow compressor and peak-normalized when Find speech runs, so quiet dialog and hot/quiet recordings alike are reliably detected as speech. This processing never touches the exported/downloaded audio, which always reflects the untouched original source.

## How it works

Everything — decoding, scene detection, silence detection, and export encoding — happens client-side using native browser APIs (`<video>`, `<canvas>`, Web Audio, `MediaRecorder`). There is no backend and no ffmpeg dependency; the exported format is constrained to whatever codecs the browser's `MediaRecorder` supports (VP9/VP8 + Opus in WebM).
