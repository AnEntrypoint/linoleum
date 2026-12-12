# Linear Scene Editor

A browser video editor that runs entirely on your device (the deployable app is `site/index.html`; the root page redirects to it). Drop in a video, let it auto-detect scene cuts, trim and reorder the pieces, mark silent stretches, and export a finished clip — no build step, no server, no upload. Its three browser libraries (Babel, webjsx, RNNoise) are vendored under `site/vendor/`, so nothing is fetched from a CDN.

## Run it

Open `site/index.html` in a browser (the root `index.html` redirects to it). That's it — no `npm install`, no dev server.

## Install as an app

Served over HTTPS (GitHub Pages, for example), the editor is an installable PWA. Install it from the browser menu on Android Chrome or desktop Chromium. The service worker caches the editor and its vendored libraries on the first visit, so an installed copy opens offline after that.

- **Open with:** choose Linoleum from the "Open with" list for a `.mp4`, `.webm`, `.mov`, `.m4v` or `.ogv` file.
- **Share:** share a video from another app to Linoleum. Each shared video is queued into the import prompt, one after another.

iOS Safari does not implement the Web Share Target or file handler APIs, so sharing into Linoleum needs Android or desktop Chromium.

## Features

- **Load a video** by file drop (dropping a video link from the browser counts as a URL) or by pasting a URL. Each import prompts for how to add it — load as-is (one uncut scene), split into scenes, or split and mark speech — so raw and pre-processed clips can sit side by side in the same stack. Pasting a video file or an https URL into the page queues it the same way.
- **Automatic scene detection** — the source is scanned and split into scenes based on visual changes (color histogram / frame-diff analysis).
- **Scene stack** — reorder scenes by drag-and-drop, toggle individual scenes on/off, and preview the assembled sequence. Silence segments stay in the stack as dashed grey-hatched cards so you can review them yourself; Remove silence deletes them in one undoable step.
- **Trim panel** — adjust in/out points per scene against a live clip preview, with a live playhead and scrub-frame preview shown right next to the handle while dragging. The Trim panel also draws the source audio waveform, bright inside the trim and dim outside it, so cuts can be lined up with quiet and loud stretches.
- **Play from wherever you scrubbed** — hitting Play resumes from the point last scrubbed to or clicked in the timeline/trim panel, instead of always restarting the sequence from the beginning.
- **Mark Speech** — re-cuts the enabled scenes into alternating speech and silence segments, gating on RNNoise's own voice-activity-detection score (not a fixed volume threshold, so it holds up across quiet and dynamically-varying recordings) and padding each speech region so cuts don't clip word onsets/offsets. Silence segments stay in the stack as dashed grey-hatched cards instead of being removed.
- **Transport and timelines** — Prev/Next scene buttons, a playing-position readout, mute and loop toggles, and fullscreen preview. The timelines are keyboard sliders (arrows step, Home/End jump) and scrub with touch as well as mouse; segment tooltips name the scene, source, and duration. A speed selector (0.5× to 2×, also J/K/L) changes preview speed only — exports always render at normal speed — and the frame buttons (or , and . keys) step the preview one frame at a time.
- **Scene tools** — filter the stack by number, source, or silence; enable all or leave all out at once; remove all silence or all left-out scenes in one action (Undo restores them); duplicate a scene; and split a scene at the preview playhead from the trim panel. Cards are focusable (Enter selects) and every action announces itself in the status line. Drag a scene card onto Overlay 1 or 2 to copy it there, Ctrl+D duplicates the selected scene, Home/End jump to the first or last scene, and Clear all (two clicks) starts over with an empty editor.
- **Trim by typing** — the In and Out points are editable fields: enter seconds or m:ss.s and press Enter. Invalid values are rejected with the previous point kept. The Preview clip button now plays just the clip and stops at the out point.
- **Save and open projects** — Save project downloads the stack (scenes, trims, overlays, ratio, and link sources) as JSON; Open project restores it, skipping any entries that fail validation without losing the valid ones. Clips loaded as files from your device are listed as skipped, because browser file references cannot be saved.
- **Help (?)** — a panel listing every keyboard shortcut (Space, arrows, I/O, M, F, J/K/L, ,/., Home/End, Ctrl+Z/Y/D), and how the editor works.
- **Undo/redo** — Ctrl+Z / Ctrl+Y (or Ctrl+Shift+Z) step back and forward through up to 49 scene-stack changes (50 snapshots are kept, including the current state), with matching toolbar buttons. A whole trim drag counts as a single undo step, not one per frame. Delete removes the selected scene, and Ctrl/Cmd+S saves the project. Clear all is the one action Undo cannot restore (it also removes the loaded files), so save a project first if in doubt; reloading or closing the tab with scenes loaded asks before discarding them.
- **Overlay tracks B and C** — copy any clip from the main stack (track A) onto a second or third simultaneous track using the B/C buttons on its card. B/C clips play back and export at the same time as whatever's on A at that point in the timeline: video overlays on top; overlay sound stays silent (the lanes are labelled silent), so only Main audio is heard. Each track gets its own labeled bar under the main timeline.
- **Live audio-level meter** — a small bar next to the transport controls shows the current playback level in real time via a Web Audio `AnalyserNode`.
- **Export** — renders the final sequence (video + audio, respecting trims, ordering, and enabled/disabled scenes) to a WebM file directly in-browser via `canvas.captureStream()` + `MediaRecorder`, with audio mixed through an `AudioContext` created for the export and shared by Main and the overlays within it. A rendering export can be cancelled with Cancel export; no file is downloaded if you do.
- **Speech-detection preprocessing** — for detection purposes only, each source's audio is run through a slow compressor and peak-normalized when Find speech runs on it, so quiet dialog and hot/quiet recordings alike are reliably detected as speech. This processing never touches the exported/downloaded audio, which always reflects the untouched original source.

## How it works

Everything — decoding, scene detection, silence detection, and export encoding — happens client-side using native browser APIs (`<video>`, `<canvas>`, Web Audio, `MediaRecorder`). There is no backend and no ffmpeg dependency; the exported format is constrained to whatever codecs the browser's `MediaRecorder` supports (VP9/VP8 + Opus in WebM).
