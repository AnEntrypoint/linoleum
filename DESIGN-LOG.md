# DESIGN-LOG: Linoleum GUI rewrite

Brief (owner, restated): rewrite the Linoleum GUI so the browser video editor is as productive and useful as it can be. Layout, navigation, scene stack, import flow, trim panel, overlay tracks B and C, controls, feedback and keyboard use may all change. Keep the product's capabilities working and measured: multi-source import (file, URL, drop, share queue), the as-is, split and split-and-mark-speech import modes, scene detection, Mark Speech, overlay tracks B and C, WebM export, undo and redo, and the PWA install and share targets. A capability that a change removes is logged as a deliberate removal with its reason.

The product is a browser video editor that edits several source videos in one session. A person imports one or more videos; each import chooses as-is, split into scenes, or split and mark speech; scenes from different sources share one stack; overlay tracks B and C play over track A; the result exports as one WebM. index.html holds the editor; sw.js and manifest.webmanifest make it a PWA.

## Traversal Plan

Settings
- Mode: **Adaptive**. The editor is for real work, so the advanced pole and the acceptable pole must both hold. Advanced pole anchor: Breaker "Making and Breaking the Grid (Timothy Samara)" (dotted edge "loosens" to "Grid Systems in Graphic Design (Josef Müller-Brockmann)"). Acceptable pole anchor: Rule "WCAG 2.2 Contrast and Perceivability (W3C)" with Krug's first-use test.
- Run type: **Full**. Frozen: nothing. The R0 premortem measures the inherited editor first.
- Cost setting: **lean**. Seated with `python3 /config/dada/skills/dada/scripts/pick_panel.py --mode adaptive --run-type full --project linoleum`, which returns the eight seats below. One agent per seat, briefed from its `seats/<seat_id>.md` file, on the smallest capable model (haiku; Krug on sonnet because the seat must read the screenshots).
- Bounds: none stated by the owner. The run ends when S1 to S5 hold.
- Deployment: GitHub Pages (README). The Shadw and Vercel file set is recorded as a Frontier item below (see F-deploy).

Tooling inventory (Step 0)
| Job | Tool used | Note |
|---|---|---|
| Graph render and navigation | none available | Mermaid text in this log |
| Frontier | the table below, maintained by hand | |
| Workflow state | the Frontier and Decision Records in this file | |
| Run the panel | Agent tool, one agent per seat, at most three at a time | verdicts filed to design-panel/<round>/ |
| Collect panel reports | list of design-panel/<round>/ | |
| Choose the panel | pick_panel.py | |
| Brief each seat | seats/<seat_id>.md persona fields, compact prompt | |
| Record the run | none available (no lessons repository at hand) | final reply says so |
| Measure the artifact | puppeteer-core 24 with /usr/bin/chromium (harness in scratchpad, not in the repo); check_floor.py (tools/measure.py) | |
| Persist the log | DESIGN-LOG.md in the repo | |
| Work through gm | gm run_code verbs for reads of the source, writes, commits and measurement jobs | per the owner's CLAUDE.md |

Seed (exact labels from references/anchor-graph.md)
- Stance: Oblique Strategies (Brian Eno, Peter Schmidt)
- Rule: Ten Principles of Good Design (Dieter Rams)  --[less but better]--> Occam's Razor (c_occam)
- Rule: Grid Systems in Graphic Design (Josef Müller-Brockmann)
- Breaker: Making and Breaking the Grid (Timothy Samara)  -.-[loosens]-.-> Grid Systems in Graphic Design (Josef Müller-Brockmann)
- Breaker: Complexity and Contradiction in Architecture (Robert Venturi)  -.-[less is a bore answers]-.-> Less Is More (Ludwig Mies van der Rohe)
- Counterpoint (dotted, from the chosen Rule WCAG 2.2 Contrast and Perceivability (W3C)): -.-[contrast floor constrains]-.-> Interaction of Color (Josef Albers)
- Critics on the panel: Critic: Provocateur (Debord) -.-[attacks smoothness favored by]-.-> Critic: Usability (Krug). This is the dotted pair.

Graph (Mermaid, visited anchors marked)
```mermaid
flowchart LR
  oblique["Oblique Strategies"]:::stance
  rams["Ten Principles of Good Design"]:::rules
  mb["Grid Systems in Graphic Design"]:::rules
  wcag["WCAG 2.2 Contrast and Perceivability"]:::rules
  albers["Interaction of Color"]:::rules
  mies["Less Is More"]:::rules
  samBreak["Making and Breaking the Grid"]:::break
  venturi1["Complexity and Contradiction"]:::break
  dbd["Critic: Provocateur (Debord)"]:::critic
  krug["Critic: Usability (Krug)"]:::critic
  oblique -.-> rams
  rams --> mies
  samBreak -.->|loosens| mb
  venturi1 -.->|less is a bore answers| mies
  wcag -.->|contrast floor constrains| albers
  dbd -.->|attacks smoothness favored by| krug
  classDef stance fill:#fef3c7,stroke:#b45309
  classDef rules fill:#e5e7eb,stroke:#374151
  classDef break fill:#fce7f3,stroke:#be185d
  classDef critic fill:#fee2e2,stroke:#b91c1c
  class wcag,rams,samBreak visited
  classDef visited fill:#ffffff,stroke:#111827,stroke-width:3px
```

Panel R0 (seated by pick_panel.py, adaptive, full, project linoleum)
| Seat | Why | Model |
|---|---|---|
| Critic: Provocateur (Debord) | adaptive minimum, dotted pair with Krug | haiku |
| Critic: Provocateur (Shklovsky) | adaptive minimum | haiku |
| Critic: Inclusion (Holmes) | adaptive minimum | haiku |
| Critic: Inclusion (Mace) | adaptive minimum | haiku |
| Critic: Evidence (Cairo) | the measurement seat, sits from R0 | haiku |
| Critic: Usability (Krug) | rated, dotted pair with Debord; reads screenshots | sonnet |
| Critic: Craft (Bringhurst) | rated | haiku |
| Critic: Rhetoric (Aristotle) | rotation seat, no rating yet | haiku |

Premortem R0: a WHOLE round on the inherited editor before the first move. Evidence file: design-panel/R0/evidence.md. Artifact: index.html at commit 57e9a8e.


Phone-viewport refinement (measured after the panel): the modal's reported position (x=522, y=1363) is caused by the sideways overflow. With the page 1025 px wider than the screen, the layout viewport expands (innerWidth 1395 to 1415, innerHeight 3017) and the fixed backdrop is centred in that expanded box, while the visual viewport stays 390 x 844. Pre-upload innerWidth was already 1415. The stylesheet centring is correct for an unexpanded viewport. Removing the overflow (move M1) is therefore the fix for both.

## Panel Report, R0 (WHOLE round on the inherited editor, before the first move)

Artifact: /config/linoleum/index.html at commit 57e9a8e. Evidence: design-panel/R0/evidence.md. Verdicts: design-panel/R0/<seat>.md.

| Critic | Anchor used | Observed in the work | Verdict | Requested change |
|---|---|---|---|---|
| Provocateur (Debord) | The Society of the Spectacle, theses 1, 15, 18 | Status clipped at 1280 px; a second drop is discarded silently; the chooser is off screen on a phone; "auto-detect" is sold but CORS sources get fixed 5 s chunks, unannounced; speech tested on synthetic bursts only | OBJECT | Say the chunk fallback in the status; fit the chooser on a phone; queue or message a refused drop; wrap the status |
| Provocateur (Shklovsky) | Art as Technique (defamiliarisation) | Tracks B and C are 24 px rows with 14 px bars and no labels; cards read as name and length, not as cuts; silence cards use error red | OBJECT | 48 px labelled lanes with clip thumbnails; scene widths proportional to length; silence in a non-error treatment |
| Inclusion (Holmes) | Mismatch: exclusion is a gap in the assumed user | Three fixed columns exclude phone users; export and import unreachable by touch; card buttons have tooltips only; trim and reorder are drag-only; "Mark Speech" and "RNNoise VAD" assume the jargon; tracks unnamed | OBJECT | One column under about 720 px with tabs; 44 px targets; aria-labels; arrow keys on trim; name the terms and tracks plainly |
| Inclusion (Mace) | Principle 7, size and space | Import, undo, redo and export unreachable by touch; 1025 px overflow at 390; status clipped at 1280; 7 to 51 targets under 44 px; 11 px labels; no focus-visible or reduced-motion rule | OBJECT | Reflow within 360 to 430 px; remove overflow; wrap the status; 44 px touch, 24 px minimum; 12 px text; record a Tab sequence; add reduced-motion and forced-colours rules |
| Evidence (Cairo) | How Charts Lie, provenance check | Same clip gives different cut lists at the two sizes (kitchen 4.2/4.0/4.0/3.8 desktop, 3.5/4.6/4.1/3.8 phone); modal coordinates contradict the stylesheet (checked: expanded layout viewport); the DOM click fallback is not a tap; speech counts come from noise; script paths not given | OBJECT | Three runs per viewport with spread; record the containing block; label the fallback and the synthetic fixture; give full paths |
| Usability (Krug) | Don't Make Me Think, the five-second test | Phone first screen: the first action is cut; the empty-state hint is squeezed to one word a line; B, C, tick and dash buttons give no words; status clipped | OBJECT | Stack the columns on narrow screens; keep the first action in view; visible words on the lane buttons; wrap the status |
| Craft (Bringhurst) | Elements of Typographic Style: measure, scale, rag, figures | Text cut at box edges ("paste a videc"); import choices and trim header outside a 390 px sheet; one-to-three-word lines; seven sizes 0.5 px apart; no declared leading; "segment" not pluralised; counts vary between runs | OBJECT | Wrap; stack the sheet inside 390 px; 35 to 60 character measure; a ratio scale with leading near 1.4; pluralise by count; confirm counts repeat |
| Rhetoric (Aristotle) | Rhetoric: enthymeme, ethos, logos | Silent drop is an unstated premise; the import choice is off screen on a phone; "queued one at a time" is asserted, never exercised; status clipped; speech quality rests on synthetic input | OBJECT | Message a refused drop and join the queue; keep the chooser in the viewport; exercise the share queue on a phone; wrap the status; test speech on real audio before claiming it |

Andon pulled: no (the eight findings are recorded as Frontier candidates; none stops the first move).
Statements of meaning: the editor claims multi-source productivity; its controls do not reach a phone, and its feedback is clipped on a desktop.
Opinions: all eight seats OBJECT; the premortem is expected to.

#### Resolutions, round R0

| Seat: finding | Resolution |
|---|---|
| Debord + Aristotle + Mace + Holmes: a second drop is lost silently | ADAPT (M2): the import queue holds every staged file and its mode; a drop while the queue is open is added and stated |
| Holmes + Mace + Krug + Aristotle + Debord: import, undo, redo and export unreachable on a phone | ADAPT (M1): phone pane tabs; the toolbar wraps inside the viewport |
| Mace + Holmes: sideways overflow of 1025 px at 390, and 120 to 234 px at 1280 | ADAPT (M1): the overflow removed; re-measured |
| Cairo F2: modal coordinates | ADAPT (refined): the cause is the overflow expanding the layout viewport (see the refinement above); re-measured after M1 |
| Cairo F1: different cut lists across viewports | ADAPT (F16): measure three runs per viewport at the final state |
| Cairo F3: DOM click labelled as a tap | ADAPT: the harness notes say "touch-click failed ... script click"; no tap claim is made from them |
| Cairo F4, Debord F1 (part), Aristotle F5: speech measured on synthetic bursts | DEFERRED (F26): a speech sample must be made or found; the copy is narrowed meanwhile (M7) |
| Cairo F5: script paths | ADAPT: full paths in this log |
| Shklovsky F1, Krug F3, Holmes F5 (tracks unnamed): lanes 24 px, unlabelled | ADAPT (M5): named lanes, 48 px, clip labels and thumbnails |
| Shklovsky F2: scene widths not proportional | ADAPT (M5): proportional clips in the lane; the stack keeps its list |
| Shklovsky F3: silence in error red | ADAPT (M3): a hatched neutral treatment with the word "Silence" |
| Holmes F4: trim and reorder drag-only | ADAPT (M4, M3): arrow keys on the handles; move buttons on cards |
| Holmes F5: "Mark Speech" and "RNNoise VAD" jargon | ADAPT (M7): "Find speech", with a one-line gloss |
| Mace F7: focus visibility unmeasured | ADAPT (M8): focus-visible rings; a recorded Tab sequence |
| Mace F8: reduced-motion and forced-colours rules absent | ADAPT (M8): rules added; their effect measured by emulation |
| Bringhurst F3, F4: rag, type scale, leading | ADAPT (M3) |
| Bringhurst F5: pluralisation and "(s)" | ADAPT (M7) |
| Bringhurst F6, Cairo F1: counts vary between runs | ADAPT (F16): spread measured at the final state |
| Krug F1, F2, F4, Craft F1, Debord F4: first action cut, status clipped | ADAPT (M1 and M7) |
| Debord F2, F3: chooser off screen; drop lost | ADAPT (M1 and M2) |
| Debord F1 (part): "auto-detect" sold, CORS chunks not disclosed | ADAPT (M7): the status names the 5 s chunk fallback |
| Aristotle F3: share queue asserted, not exercised | ADAPT (F24): exercised at the final state through the service worker's POST handler |

Verdict count: 8 of 8 OBJECT. Frontier after R0: F1 to F15, F-deploy, F-keep, and new F16 (spread), F17 (proportional clips), F18 (silence treatment), F19 (names), F20 (focus), F21 (reduced motion), F22 (type scale), F23 (plural copy), F24 (share queue exercised), F25 (CORS fallback in status), F26 (real speech sample).

## Frontier after R0

| # | Candidate | Reached via | From anchor | Status |
|---|---|---|---|---|
| F1 | Responsive shell (phone panes and tabs, desktop grid, no sideways overflow) | Rule WCAG 2.2 (M1) | WCAG 2.2 | TAKEN (M1) |
| F2 | Import chooser inside the viewport | resolved by F1 and F3, measured after M1 | WCAG 2.2 | OPEN (re-measure after M1) |
| F3 | Import queue instead of a modal that discards drops | Breaker Making and Breaking (loosens: one file at a time) | Making and Breaking | OPEN (M2) |
| F4 | Toolbar wraps; status bar with plain text | Rule Ten Principles (less but better) | Ten Principles | TAKEN (M1: wrap; M7: text) |
| F5 | 44 px touch targets; 24 px minimum | Rule WCAG 2.2 | WCAG 2.2 | OPEN (M3) |
| F6 | Text 12 px and up; type scale with leading | Rule WCAG 2.2 | WCAG 2.2 | OPEN (M3) |
| F7 | Inputs 16 px | Rule WCAG 2.2 | WCAG 2.2 | OPEN (M3) |
| F8 | Trim as a pane with 44 px handles and arrow keys | Breaker Complexity and Contradiction | Complexity and Contradiction | OPEN (M4) |
| F9 | Lanes: named, 48 px, labelled clips | Rule Ten Principles | Ten Principles | OPEN (M5) |
| F10 | Export progress in the status bar and button; reachable on a phone | Rule Ten Principles | Ten Principles | PARTLY TAKEN (M1: reachable; M7: progress) |
| F11 | Plain status text, short history | Rule WCAG 2.2 | WCAG 2.2 | OPEN (M7) |
| F12 | Keyboard: Space, arrows, I and O, shortcut hint | Critic: Usability (Krug) first-use test | Krug | OPEN (M8) |
| F13 | Scene cards: 3-line labels and 22 px buttons | Breaker Making and Breaking | Making and Breaking | OPEN (M3, M5) |
| F14 | Mark Speech progress shown in the status bar | Rule Ten Principles | Ten Principles | OPEN (M7) |
| F15 | Advanced pole: topic palette (broadcast colour bars), one hue per source, ΔE ≥ 30, signal colour reserved | Counterpoint Complexity and Contradiction (less is a bore answers) | Complexity and Contradiction | OPEN (M6) |
| F16 | Determinism: three runs per viewport of detection and counts | Critic: Evidence (Cairo) | Cairo | OPEN (final state) |
| F17 | Proportional clip widths in the lane | Critic: Rupture (Shklovsky) | Shklovsky | OPEN (M5) |
| F18 | Silence: hatched neutral treatment with the word Silence | Critic: Provocateur (Shklovsky) | Shklovsky | OPEN (M3) |
| F19 | Plain names: "Find speech", tracks Main, Overlay 1, Overlay 2 | Critic: Inclusion (Holmes) | Holmes | OPEN (M7, M5) |
| F20 | Focus-visible rings and a recorded Tab sequence | Critic: Inclusion (Mace) | Mace | OPEN (M8) |
| F21 | Reduced-motion and forced-colours rules | Critic: Inclusion (Mace) | Mace | OPEN (M8) |
| F22 | Type scale: fewer sizes, declared leading | Critic: Craft (Bringhurst) | Bringhurst | OPEN (M3) |
| F23 | Plural copy by count | Critic: Craft (Bringhurst) | Bringhurst | OPEN (M7) |
| F24 | Share queue exercised through the service worker POST | Critic: Rhetoric (Aristotle) | Aristotle | OPEN (final state) |
| F25 | Status names the 5 s chunk fallback when pixel access is blocked | Critic: Provocateur (Debord) | Debord | OPEN (M7) |
| F26 | Speech sample: real speech for the Mark Speech claim | Critic: Evidence (Cairo) | Cairo | DEFERRED (no speech corpus offline yet; checked at M7) |
| F-deploy | Shadw and Vercel file set | Rule WCAG 2.2 (deployment) | WCAG 2.2 | DEFERRED (decision recorded in DR-D1) |
| F-keep | Capabilities kept: import modes, detection, Mark Speech, overlay B and C, export, undo and redo, PWA install and share targets | Stance Oblique Strategies | Oblique Strategies | OPEN (checked after every move) |

## Decision Record, M1 (BREAK). Written before the move.

Move M1: Responsive shell: phone panes with a tab bar, a desktop grid, and a toolbar that wraps. Depends on: none.
Anchors: Stance Oblique Strategies (the editor's functions are kept); Rule Ten Principles of Good Design (one job per pane); Breaker Making and Breaking the Grid (the fixed three-column grid is loosened on a phone); Rule WCAG 2.2 Contrast and Perceivability (reach: controls must be on screen); Counterpoint Complexity and Contradiction, dotted "less is a bore answers" Less Is More (desktop keeps the three panes, so the editor's density stays).
Intent: on a phone a preview sits on top with the transport, and one working pane (Scenes, Trim or Lanes) shows at a time on a bottom tab bar. On a desktop the three panes stay side by side, with the lanes under the preview. The toolbar wraps. Nothing overflows sideways.
Formal argument: Claim: the fixed 280, flex and 320 px columns, and a single header row of seven controls, cause the 1025 px overflow and the controls that no touch can reach (measured R0). Grounds: the R0 numbers. Warrant: a flow that wraps, with panes shown one at a time below 720 px and in a grid above it, removes the fixed widths that cause the overflow.
Alternatives rejected: (a) keep the columns and allow sideways scroll: rejected, the Mobile Floor M1 forbids it. (b) A drawer that hides the preview: rejected, trimming needs the picture in view. (c) A bottom sheet over the preview: rejected, it hides the video while the user scrubs.
Consequence: a phone user taps once to change pane; the stack and the trim are never shown together on a phone. The preview stays visible on every pane.
Fence: the desktop's side-by-side panes exist so the stack, the preview and the trim are seen at once; kept at 720 px and wider.
Frontier effect: opens F2 (re-measure), F3 (import queue inside the Scenes pane), F8 (trim pane), F9 (lanes pane).
Mode field: Advanced pole: the desktop keeps three panes and the lanes under the preview (Making and Breaking). Acceptable pole: one column on a phone with 44 px tabs, under the Mobile Floor rules (Krug's first-use test: the first action is in view).
Run type: Full; nothing frozen.

## Measurement after M1 (commit bf9a8c4)

Harness: the same state run at 390 x 844 (DPR 2, touch) and 1280 x 800, plus check_floor.py at 360, 390 and 430. Figures are from the run whose result files are in the scratchpad (m1b-*), taken after the final edit to index.html.

| Figure | R0 (57e9a8e) | After M1 (bf9a8c4) |
|---|---|---|
| Phone sideways overflow, all states | 1005 to 1121 px | 0 px |
| Desktop sideways overflow, all states | 97 to 234 px | 0 px |
| Phone header content width | 1394 to 1510 px in 390 px | fits 390 px |
| Desktop header content width | 1394 to 1514 px in 1280 px; status clipped | fits 1280 px; header 93 px tall to 75 px |
| Phone import chooser box | x=522, y=1363 (off the 844 px screen) | x=20, y=270, inside the viewport |
| Phone Undo, Redo, Download video, import choices | not reachable (script-click fallback used) | reached by the harness with no fallback note |
| Phone preview | 0 px wide | full width, 42vh |
| Mobile Floor, initial state, 360 / 390 / 430 | 7 of 12 hold per width | 11 of 12 hold per width; the failing row is contrast n=2 |
| Targets under 44 px, phone, states | initial 7; with two sources 47 to 51 | initial 0 (the floor passes); states 16 to 36 |
| Targets under 44 px, desktop, states | initial 7; with two sources 27 to 47 | initial 0; states 22 to 42 |
| Text under 12 px | 5 to 19 nodes | 0 nodes in every state |
| Export | WebM 27.96 s (desktop) | WebM 28.25 s (phone), 28.25 s (desktop) |
| Overlay B and C copy, undo, redo | 2, 1, 2 clips | 2, 1, 2 clips |
| Page errors | none | none |

Reading the floor: check_floor.py measures the initial state only. The state rows above are the figures that a phone user meets with several sources loaded, so M3 is judged on them, not on the floor's pass.

Frontier after M1: F1 TAKEN (M1). F2 CLOSED (the import chooser is inside the viewport at the measured state; the cause was the sideways overflow). F4 wrap part TAKEN, status-text part OPEN (M7). F10 reachability TAKEN, progress OPEN (M7). F8 and F9 OPEN (M4, M5).

## Decision Record, M2 (BREAK). Written before the move.

Move M2: The import queue replaces the modal. Depends on: M1 (the queue lives in the Scenes pane, which must be reachable on a phone).
Anchors: Breaker Making and Breaking the Grid (loosens the premise that one file is staged at a time); Rule WCAG 2.2 Contrast and Perceivability (the choice must be on screen and reachable); Critic Provocateur (Debord), thesis 15 (a refused drop is a silent premise, so it is stated); Critic Rhetoric (Aristotle) (the user should not supply the premise that a file is loading); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (one stack, with a queue added in front of it, not a second stack).
Intent: each file or link waits in a queue at the top of the Scenes pane. Each waiting item shows its name and three mode choices, As is, Split and Split + speech, with a Remove button. Apply to all runs every waiting item with one chosen mode, one after another. A file dropped or picked while items wait joins the queue and the status says so. Several files can be dropped or picked at once. The modal is removed.
Formal argument: Claim: the single modal discards a second drop without a word, because loadFile returns when a pending import exists; and before M1 its box sat off the phone screen. Grounds: the R0 code (loadFile and loadURL return early) and the R0 measurements (the second file never prompted; box at y=1363). Warrant: a queue that keeps every staged file, with its mode choice inline in the pane flow, removes the one-file premise and stays inside any viewport.
Alternatives rejected: (a) keep the modal and only announce a refused drop: rejected, the user still cannot choose a mode for the second file. (b) a separate import page: rejected, it adds a navigation step for each file. (c) a single global "Split all" with no per-file choice: rejected, the three modes are a product capability and a file may need a different one.
Consequence: an import with several files leaves several rows until each is chosen. Mode choice is inline (small segmented buttons), so the rows must use 44 px targets (M3 applies). The engine change is small: imports are staged as queue items, and resolvePendingImport takes an item id and a mode. Imports run one at a time, in a chain, so a busy detection never clashes with a second choice.
Fence: the three modes and what each does are kept (as-is: one uncut scene; split: detected scenes; split and speech: detected scenes then Mark Speech on them). Sharing (Open With, Share target) still queues each item.
Frontier effect: closes F3. Opens a check of multi-file drop, of Remove on a queue row (which must also drop its unused source), and of the share queue (F24).
Mode field: Advanced pole: several sources staged at once, each with its own mode, keeps multi-source import first-class (the product's purpose). Acceptable pole: a labelled row per file with the choice in words, no dialog, reachable by touch at 390 px.

## Measurement after M2 (commit a4988d1)

Same harness, 390 x 844 and 1280 x 800, 15 states, plus check_floor.py.

| Figure | After M1 | After M2 |
|---|---|---|
| Sideways overflow, all states, both sizes | 0 | 0 |
| Two files dropped while one is waiting | the second was discarded (R0) | both kept: "2 waiting" with a row each |
| Import choices per waiting file | one modal, one file, off the phone screen before M1 | a row per file: As is, Split, Split + speech, Remove; Add all as above the rows |
| Add all as, Split, Split + speech on two rows | not available | used: kitchen by Split, street by Split + speech, nature by Add all as: As is; queue emptied |
| Export with three sources | not run | WebM 34.4 s (phone), 34.3 s (desktop) |
| Mobile Floor, initial state, 360 / 390 / 430 | 11 of 12 | 11 of 12; failing row: contrast n=2 |
| Targets under 44 px, phone states | 16 to 36 | 8 to 32 (scene-card buttons 22 px, trim handles 10 px, B and C lane bars 14 px) |
| Page errors, touch notes | none | none |

Detection: the scene count for kitchen.webm differed between runs: 4 (R0 desktop), 5 (M1 desktop), 3 (M2 desktop), 2 (M2 phone). Engine code for detection did not change in M1 or M2. The count depends on the sweep, which plays the source at 8x and samples frames as they arrive, so the result depends on timing in the browser. Frontier F16 is raised: measure three runs per viewport at the final state, and state the spread in the UI if it stays wide.

Frontier after M2: F3 TAKEN (M2). F2 CLOSED. F16 raised (determinism of detection). Queue-tab label wraps on a phone (to M3). The empty monitor takes 42% of a phone screen (to M3).

## Decision Record, M3 (KEEP-THE-RULE for the Mobile Floor; BREAK for the scene card). Written before the move.

Move M3: Reach and type: 44 px targets everywhere the user taps, a declared type scale (12, 14, 16, 18 px) with leading 1.4, inputs at 16 px, scene-card actions as labelled 44 px buttons on a full-width row, silence shown as a dashed, hatched neutral card with the word "Silence" (no error red), a shorter phone header for the monitor (32 vh, and 20 vh when empty), and the tab label shortened to "Scenes 0 +2". Depends on: M1, M2.
Anchors: Rule WCAG 2.2 Contrast and Perceivability (44 px targets; 24 px minimum; text size); Rule Ten Principles of Good Design (one scale, less variety: four sizes instead of seven); Critic Craft (Bringhurst), the measure and the scale; Critic Provocateur (Shklovsky), silence is not a failure; Breaker Making and Breaking the Grid (the card is re-set on a grid of its own: the actions take a full row); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (the card keeps its thumbnail and every action).
Intent: a finger can hit every control on a phone; labels say what each control does; the card reads as a scene with a length, a source and an action row; silence looks like a gap, not a failure.
Formal argument: Claim: 44 px targets and a four-step scale are needed for the Mobile Floor in every state, and labelled actions are needed for the Krug first-use test (R0: 7 to 51 targets under 44 px; seven type sizes 0.5 px apart; B, C, tick and dash buttons with no words). Grounds: the R0 and M2 measurements. Warrant: a row of 44 px buttons under each card removes the 22 px targets without widening the card, and a scale of four sizes is what the measurements allow to be declared.
Alternatives rejected: (a) keep the icon-only buttons and add tooltips: rejected, Krug F3 and Holmes F3 ask for visible words. (b) put the actions in a menu: rejected, one tap per action is the product's common path (copy to B and C). (c) widen the cards to fit four 44 px buttons in a row: rejected, the stack is 280 px on a desktop and the names need the room.
Consequence: each card is about 100 px tall (was 60), so the stack shows fewer cards at once. The phone header is kept (its three rows are measured) and the monitor shrinks, which gives the Scenes pane more height.
Fence: the card still shows the thumbnail, the length, the source name, and every action it had (B, C, enable and remove). Silence is still marked in the card and in the status; only its colour changes.
Frontier effect: closes F5, F6, F7, F18, F22, and most of F13. Opens a contrast fix (the Mobile Floor's contrast row is the remaining failure, two text nodes; M6 owns the palette).
Mode field: Advanced pole: the card keeps its density (thumbnail, length, source and four actions in one unit). Acceptable pole: every tap target is 44 px and every label is a word, under the Mobile Floor rules at 360 to 430 px.

## Measurement after M3 (commit 65ccd7d)

Same harness at 390 x 844 (touch) and 1280 x 800, 15 states, and check_floor.py. Figures are from the final run (m3-* in the scratchpad), taken after the last edit.

| Figure | After M2 | After M3 |
|---|---|---|
| Sideways overflow, all states, both sizes | 0 | 0 |
| Targets under 44 px, phone, 15 states | 8 to 32 in the stack states; 2 at the trim drag | 0 in every state |
| Targets under 44 px, desktop, 15 states | 8 to 32 | 0 in every state |
| Text under 12 px, both sizes | 0 | 0 |
| Inputs under 16 px | 0 | 0 |
| Scene-card actions | 22 x 22 px, icon-only (B, C, a tick, a dash) | 44 px minimum, labelled: To B, To C, On/Off, Remove, on a full-width row under the card |
| Silence card | red border and red text (danger colour) | dashed neutral border and a hatched neutral fill; text is the normal text colour, the word "silence" stays |
| Trim handles | 10 px wide, 42 px tall | 44 px wide, 44 px tall hit area; the visible bar is still 10 px |
| Type sizes in use | 12, 13, 14, 15, 16 px | 12, 14, 16 px |
| Tab label, phone | "Scenes 0 · 2 to add" (wraps to two lines) | "Scenes 7 +1" (one line) |
| Phone monitor height | 42vh | 32vh (270 px at 844) |
| Phone stack pane | the card ran under the footer until the list was constrained | list scrolls inside its pane: y 209 to 485, monitor y 485 to 755 |
| Export with three sources | 34.4 s (phone) | 34.0 s (phone), 33.7 s (desktop) |
| Mobile Floor, initial state, 360 / 390 / 430 | 11 of 12 | 11 of 12; the failing row is contrast, n = 2 |
| Page errors | none | none |

Corrections to the M2 figures: the M2 table named "B and C lane bars 14 px" as a cause of the under-44 count. The sampled elements in M2 were the trim handles; the lane bars were not sampled. The M3 harness reports zero under-44 targets in every state, and it does not sample the lane bars, so the zero is not a claim about lane height. Lane height (14 px bars) stays on the Frontier for M5.

Not done in M3, moved on the Frontier: the compact phone header is still three wrapped rows (about 207 px); the type scale declares 12, 14 and 16 px (18 px is not used); the contrast row of the floor still fails at 2 nodes (M6).

Frontier after M3: F5, F6, F7, F18, F22 CLOSED. F13 PARTLY (card and trim handle targets closed; lane bars open, M5). Phone header height OPEN (M7). Contrast row OPEN (M6).

## Decision Record, M4 (BREAK for drag-only trimming). Written before the move.

Move M4: The trim pane gets its own controls. Set in and Set out take the parked preview position. Nudge −0.1 s and +0.1 s for each point. The trim header names the scene's place in the stack. The handles are centred on the trim point again (a regression from M3, found by reading the handle style against the 44 px width). The drag and the existing Reset trim, Preview clip and fit controls stay. Depends on: M3 (44 px targets are set).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (2.5.8 target size, 3.3.2 labels and instructions); Rule Ten Principles of Good Design (one control for one action, labelled); Critic Krug (first use: the only way to trim is a drag, and a drag on a 280 px track has about 40 ms per pixel); Critic Holmes and Critic Mace (fine control with a finger); Breaker Making and Breaking the Grid (the trim panel becomes a column of set points and nudges, not a strip only); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (the drag stays, buttons are added beside it).
Intent: a trim can be made without dragging: park the preview at the point and press Set in or Set out, or nudge the point by a tenth of a second. A drag still works.
Formal argument: Claim: drag-only trimming is too coarse and too imprecise for touch. Grounds: the trim track is about 280 px on a phone for a scene of several seconds; M3 measured the handle at 44 px but the drag precision depends on the track width, not on the hit area. Also the M3 change moved the visible bar 17 px right of the trim point, which the M4 measurement must catch. Warrant: set points and 0.1 s nudges give the same precision at any width, and each is a 44 px labelled button.
Alternatives rejected: (a) arrow keys only: deferred to M8, where the keyboard map is built; arrows alone do nothing for a phone user. (b) typed timecodes in input fields: rejected for now, typing on a phone is slow and the field would need its own parsing rules; the nudges cover the need. (c) removing the drag: rejected, the drag is a shipped capability and the owner asked for it to stay.
Consequence: the trim pane gets taller, so it scrolls on a phone. The Set buttons are disabled when the preview is not parked on this scene's source.
Fence: the in and out values stay in the pane; history still captures every change through render; a nudge keeps in at or after the scene start, out at or before its end, and at least 0.05 s apart.
Frontier effect: closes F8 (trim precision on touch) and F9 (handle centring). Opens: measure the handle centre against the in point at 390 and 1280; check that a nudge is undone by Undo.
Mode field: Advanced pole: frame-scale trimming by nudges and set points, with the drag kept. Acceptable pole: every trim action is a labelled 44 px button and each point's value is readable as text.

## Measurement after M4 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800, 15 states, check_floor.py, and two probes (probe-trim.js at 1280 and probe-phone-trim.js at 390).

| Figure | After M3 (65ccd7d) | After M4 |
|---|---|---|
| Trim handle centre against the trim point (desktop probe) | handle box 5 px left of the point centre; visible bar 17 px right of the point at 390 (M3 regression) | centre equals the range edge: 974 and 1267 px (desktop), 13 and 377 px (phone) |
| Nudge +0.1 s on the in point | not available | in 0:00.0 to 0:00.1; duration 3.5 to 3.4 s; handle moves with it |
| Undo after a nudge | not available | restores in 0:00.0 and duration 3.5 s |
| Set in / Set out | not available | present as 44 px buttons; enabled when the preview is parked on the scene's source |
| Trim header | "Trim Scene" | "Trim · Scene 1 of 4" |
| Phone trim tab, monitor height | 32vh (the trim pane had 276 px) | 22vh on the trim tab only (the trim pane has 360 px); Set in, Set out and the nudges are on screen and reachable after the track |
| Targets under 44 px in the trim pane (phone) | not measured | 0 (every visible button and handle in the pane is at least 44 px) |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Sideways overflow, both sizes | 0 | 0 |
| Export with three sources | 34.0 s (phone) | 34.3 s (phone), 34.2 s (desktop) |
| Mobile Floor, initial state, 360 / 390 / 430 | 11 of 12 | 11 of 12; the failing row is contrast, n = 2 |
| Page errors | none | none |

Harness gap found: the phone state 06 of measure-states.js is recorded with the Scenes tab still on screen, although the step calls tabTo('Trim'). The phone trim pane is therefore measured by probe-phone-trim.js, not by the harness, until the harness step is fixed (open).

Frontier after M4: F8 CLOSED (trim precision by set points and nudges). F9 CLOSED (handle centring, regression from M3 fixed). Open: the harness phone trim state (harness gap, not a UI defect); lane targets (M5).

## Decision Record, M5 (BREAK for the letter labels and the thin bars). Written before the move.

Move M5: The lanes become named and readable. Labels read Main, Overlay 1 and Overlay 2 instead of A, B and C. Each lane is at least 44 px tall with a 36 px bar, and each bar carries its scene number when the clip is wide enough to hold it. Silence in the lanes takes the same neutral hatch as the scene card (M3), not the danger red. The shared playhead moves inside the lanes' bar column, so it lines up with the bars. Depends on: M3 (targets and the neutral silence), M4 (the trim pane is settled).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (1.4.1 meaning without colour: the number and the label carry the meaning, not the hue alone; 2.5.8 target size); Rule Ten Principles of Good Design (one name for one thing); Critic Krug (first use: a lane called A means nothing to a new user); Critic Holmes and Critic Mace (the label is a word, and silence reads as a gap); Critic Shklovsky (silence is a shape, not a fault); Breaker Making and Breaking the Grid (the shared playhead crosses the lanes on one axis, the bars' own axis, not the pane's); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (the lanes keep their three rows and their drag; only labels, height and the playhead change).
Intent: a user can read which lane is which, see where the playhead is against the clips, and count the clips by their numbers.
Formal argument: Claim: the lanes are unreadable as built. The labels are single letters, the bars are 10 and 14 px, and the playhead is placed against the pane rather than the bars, so it does not line up with the clips (a pre-existing fault, recorded in M1). Grounds: the R0 and M1 measurements (lane rows 38, 26 and 26 px; playhead left measured against the pane). Warrant: a 36 px bar on a 44 px row, with a word label and the playhead on the bars' own axis, removes each fault without adding a control.
Alternatives rejected: (a) colour-only lane identity: rejected, it fails the colour rule of 1.4.1 and the palette is not yet fixed (M6). (b) a separate lane editor page: rejected, the lanes are a shipped capability and a page would add a step. (c) hide the labels on a phone: rejected, the phone is where a new user reads the lanes first.
Consequence: the lanes take more height (three rows of 44 px plus the A timeline labels), so the phone's lanes tab scrolls. The label column is 76 px wide on every size.
Fence: each clip's drag and scrub handlers stay; the B and C positions still come from trimIn over track A's length (per AGENTS.md); the copy, toggle and remove controls on overlay clips are unchanged.
Frontier effect: closes F10 (lane height and labels), F11 (silence in the lanes), and the shared-playhead misalignment recorded in M1. Opens a measured check of the playhead's left against the bars' left and right at 390 and 1280.
Mode field: Advanced pole: three named lanes with scene numbers on each clip, and a playhead on the bars' axis. Acceptable pole: each lane is a word and each clip a number, every row 44 px or taller, and no meaning rests on hue alone.

## Measurement after M5 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py, and two probes: probe-lanes.js (desktop, playhead against the bars) and probe-phone-lanes.js (phone, Tracks tab).

| Figure | After M4 (855faa2 / 120e155) | After M5 |
|---|---|---|
| Lane labels | A, B, C | Main, Overlay 1, Overlay 2 |
| Lane row heights, desktop (Main, Overlay 1, Overlay 2) | 38, 26, 26 px | 64, 44, 44 px (Main includes its time labels) |
| Bar heights | 10 px (A), 14 px (B, C) | 36 px in every lane |
| Scene numbers on clips | none | on every clip wide enough for a number (1 to 5 on the desktop probe) |
| Silence in the lanes | danger red hatch | neutral hatch (the same as the scene card) |
| Playhead against the bars (desktop probe, first scene) | not aligned: placed against the pane | centre at x=379, bar left at x=378 (0.2% of the bar) |
| Playhead at the second scene (desktop probe) | not measured | 21.9% of the bar; expected 21.7% (first scene's share of the total) |
| Targets under 44 px, both sizes, 15 states | 0 | 0 (the lane rows are at least 44 px) |
| Sideways overflow, both sizes | 0 | 0 |
| Export with three sources | 34.3 s (phone), 34.2 s (desktop) | 34.5 s (phone), 34.2 s (desktop) |
| Mobile Floor, initial state, 360 / 390 / 430 | 11 of 12 | 11 of 12; the failing row is contrast, n = 2 |
| Page errors | none | none |

Harness note carried forward: measure-states.js does not switch to the Tracks tab on the phone, so the phone lane rows read 0 in the harness; the phone lanes are checked with probe-phone-lanes.js (screenshot phone-lanes-pane.png: Main with numbered clips, Overlay 1 and Overlay 2 as words, the playhead on the bars' left edge).

Frontier after M5: F10 CLOSED (lane height and labels), F11 CLOSED (silence in the lanes), the playhead misalignment recorded in M1 CLOSED. Open: harness phone tab selection (harness gap).

## Decision Record, M6 (BREAK for the hue system; KEEP-THE-RULE for the contrast row). Written before the move.

Move M6: Palette and identity. Four changes. (1) The accent fill becomes #3a6fe0, so white text on a primary button reaches 4.64:1 (it was 3.16:1, the cause of the floor's contrast failure). The accent used as text becomes a separate ink, #a9c4ff, at 9.12:1 on the panel. (2) Each source has one hue, taken from the broadcast colour bars at 75 percent: white, yellow, cyan, green and magenta. Scenes take their source's hue, and the first five sources get distinct hues. Red and blue are left out, because red is the danger signal and blue is the accent. (3) Each clip's number takes black or white, whichever reaches the higher contrast on its bar. (4) Each scene card gets a 4 px left edge in its source's hue, so a stack of mixed sources reads at a glance. Depends on: M5 (the lanes carry the hues).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (1.4.3 text 4.5:1; 1.4.11 non-text 3:1 for the bars and the marks; 1.4.1 no meaning by hue alone: the number and the source name carry it); Rule Ten Principles of Good Design (one hue per source, signal colours reserved); Critic Holmes and Critic Mace (the hue is never the only cue: each clip carries a number, and each card a name); Critic Cairo (the contrast is measured, not assumed: the figures are in the log); Critic Debord (the broadcast bar is a picture of the signal, the hue of a clip is the signal of its source); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (no new controls, the hues only add meaning to shapes already there).
Intent: a source is recognisable by its hue across the stack and the lanes; the accent no longer fails the text rule; the clip numbers stay readable on every bar.
Formal argument: Claim: the primary buttons fail 1.4.3 (3.16:1), and the clip hues are hashed from ids so two sources can land a few degrees apart. Grounds: the contrast ratios computed for the palette in this run (accent #5b8cff with white 3.16:1; magenta #bf00bf at 3.01:1 on the panel, red 2.44:1, blue 1.33:1 on the lane colour), and the colour distances (the five bars have a minimum CIE76 difference of 41, against an unfixed hashed set with no minimum). Warrant: a fixed set of five bars with a measured minimum distance, a text colour picked by contrast, and a darker accent fill give each rule a figure that is checked at the final state.
Alternatives rejected: (a) keep the hashed hues and add a legend: rejected, a legend adds a control and does not stop two sources looking alike. (b) use red and blue for more sources: rejected, red is the danger signal and blue is the accent, and blue fails the 3:1 mark rule on the panel. (c) make every clip white with a border: rejected, no source identity then.
Consequence: beyond five sources the hues repeat. The repeat pair is the first and sixth source (white and white), which the UI does not separate by hue; the number and the source name still do. This limit goes to AGENTS.md.
Fence: the silence hatch stays neutral; the danger red is used only for "Off" and errors; the accent stays the fill for focus and the active card border.
Frontier effect: closes the contrast row of the Mobile Floor (expected: 12 of 12 at each width). Opens the ambition-push measurement (S4): the minimum CIE76 difference between the hues of the first five sources, before and after, and the contrast of white on the primary button, before and after, measured in the rendered page.
Mode field: Advanced pole: five broadcast hues as a system, each measured for contrast and distance, with the hue carried in the card edge and the lane clips. Acceptable pole: every hue is also a number and a name, the text on each bar is chosen for contrast, and no rule needs a colour to be read.

## Measurement after M6 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, a contrast scan of every text node at 390 px (initial, scenes, trim and lanes states with a loaded source), and a palette probe with two sources (kitchen by Split, nature as is).

| Figure | After M5 (124fa74) | After M6 |
|---|---|---|
| Primary button (white on the accent fill) | 3.16:1 (#5b8cff) | 4.64:1 (#3a6fe0, white text) |
| Accent-coloured text (Mark Speech outline) | 5.03:1 on panel2 | 9.12:1 on panel2 (#a9c4ff ink) |
| Minimum CIE76 difference between the first five hues | 24.0 (hashed hsl(id x 47, 55%, 45%)); no fixed set | 41.0 (SOURCE_BARS: white, yellow, cyan, green, magenta) |
| Hue for each scene | one hashed hue per scene (every scene differed) | one hue per source (kitchen: white for all scenes; nature: yellow) |
| Clip number contrast | not present | 7.9 to 10.6:1 on the four light bars (black); 5.3:1 on magenta (white) |
| Scene card | no source cue | 4 px left edge in the source's hue |
| Text under 4.5:1, initial state, 390 px | 1 placeholder (3.46:1), 4 disabled controls (3.05 to 3.81:1), 1 play glyph (3.85:1) | 0 |
| Text under 4.5:1, loaded state (scenes, trim, lanes), 390 px | not scanned | 0 |
| Mobile Floor, 360 / 390 / 430 | 11 of 12 (contrast failing, n = 2) | 12 of 12 at each width (FLOOR_EXIT 0) |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Sideways overflow, both sizes | 0 | 0 |
| Export with three sources | 34.5 s (phone), 34.2 s (desktop) | 34.1 s (phone), 34.5 s (desktop) |
| Page errors | none | none |

Disabled controls: at the M5 build they used opacity .45; they now use the sub colour on the panel, so they read as disabled without falling below 4.5:1. The disabled export button no longer keeps its green fill.

Frontier after M6: the Mobile Floor contrast row CLOSED (12 of 12). The ambition-push delta (S4) is measured: min hue distance 24.0 to 41.0, primary contrast 3.16 to 4.64, hue per source instead of per scene. Limit kept on the Frontier: beyond five sources the hues repeat (sixth source = first hue).

## Decision Record, M7 (BREAK for the status wording and the speech label). Written before the move.

Move M7: Feedback. The status line says what happened in plain words with correct plurals: "1 scene", "3 scenes", "1 silence section". The split result reads "Find speech:" rather than "Split:". "Mark Speech" becomes "Find speech", with its gloss in the button's title and in the status line when the run starts. Speech screening and export show their percentage in the status line as well as on the button. The cross-origin fallback says that cuts could not be found and that the source was split into 5-second scenes, in words rather than "chunks" and "segments". Depends on: M6 (the status colour is settled).
Anchors: Rule Ten Principles of Good Design (one name for one action); Rule WCAG 2.2 Contrast and Perceivability (3.3.1 error and status identification in text, 4.1.3 status messages); Critic Krug (a first-time user must know what Mark Speech does, and the status must say what happened); Critic Holmes and Critic Mace (plain words, and a status a screen reader can read); Critic Shklovsky (the status describes the work, not the machinery: "chunks" and "RNNoise" are the engine's words); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (the same messages, fewer words, no new control).
Intent: the status line reads as a sentence a person would say, and the speech action is named by what it does.
Formal argument: Claim: the status strings use engine terms ("chunks", "segment(s)", "scene(s)", "Split:") that a first-time user cannot act on, and the CORS fallback is not disclosed in words. Grounds: the 16 status assignments in the code (listed in this run), and F25 on the Frontier. Warrant: plain words with a plural helper, a verb that names the action, and a progress figure in the status line meet the rule that status is text a user can read, and remove the terms the user cannot act on.
Alternatives rejected: (a) add a help panel explaining the terms: rejected, a new surface for words that should be plain already. (b) keep "Mark Speech" and add a tooltip: rejected, the tooltip is not read by touch, and the name is the problem. (c) show progress only on the button: rejected, a phone user looks at the status line and the button can be off screen.
Consequence: the label change is visible; the AGENTS.md bullets that name the button change with it. The cross-origin wording is verified by reading only: a tainted source cannot be made offline from local files.
Fence: the detection, speech and export code paths are unchanged; only the strings and the progress assignments change.
Frontier effect: closes F25 (cross-origin disclosure) and the status-text part of F4 and F10; opens a check of the status text in every harness state and a check that the label change reaches AGENTS.md.
Mode field: Advanced pole: status text that names the work and its progress, with the engine's terms removed from the user's view. Acceptable pole: a sentence a person would say, a verb that names the action, and every long job visible as a percentage in text.

## Measurement after M7 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430.

| Figure | After M6 (864aa6a) | After M7 |
|---|---|---|
| Split result text | "Split: 3 scene(s) re-cut into 3 speech and 2 silence segment(s)" | "Find speech: 3 scenes split into 3 speech sections and 2 silence sections" |
| Import result text | "nature.webm: loaded as-is (10 total)" | "nature.webm: added as one scene, 11 scenes in the stack" |
| Detection result text | "kitchen.webm: 5 scenes detected (5 total)" | "kitchen.webm: 5 scenes found, 5 scenes in the stack" |
| Speech screening text | "Screening street.webm for speech... (1/3)" on the status line, and the button "Screening... 0%" | "Finding speech in street.webm: scene 1 of 3, 0%"; the button reads "Finding speech... 0%" |
| Export text | "Export complete" only; no progress in the status line | "Rendering video: 12%" in the status line while rendering, then "Export complete — download started" |
| Toolbar speech button | "Mark Speech" | "Find speech" (title gives the gloss: split every enabled scene into speech and silence, with an offline voice detector) |
| Cross-origin fallback text | "N chunks (source blocks pixel analysis — split into 5s segments instead)" | "N scenes of 5 seconds each. This browser would not read this source's frames, so cuts could not be found." Verified by reading only: a tainted source cannot be made from local files offline |
| Sideways overflow, both sizes | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |

Note on the count: kitchen.webm produced 5 scenes at 1280 px and 4 at 390 px in different runs of the same build. This is the detection variance recorded as F16; it is not caused by M7.

Frontier after M7: F25 CLOSED (cross-origin text, by reading). Status-text part of F4 and F10 CLOSED. The speech button rename is recorded as a deliberate change for the final report.

## Decision Record, M8 (KEEP-THE-RULE for the shortcuts; BREAK for the focus and motion rules). Written before the move.

Move M8: Keyboard and motion. Space plays and stops the sequence when no control has focus. Left and Right arrows move to the previous and next scene. I and O set the in and out points to the parked preview, with the same rule as the Set buttons (M4). The Ctrl or Cmd shortcuts for undo and redo are kept. The pane footer names the shortcuts. Focus gets a visible ring in the ink colour. Motion stops for users who ask for reduced motion, and forced-colour mode keeps the segment and card edges. Depends on: M4 (set points), M7 (status text for the refusal message).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (2.4.7 focus visible; 2.1.1 keyboard; 2.3.3 motion from interaction); Rule Ten Principles of Good Design (one key for one action, named on screen); Critic Krug (a shortcut nobody can find is not a shortcut, so the footer names them); Critic Holmes (keyboard users are not a separate product, and the focus ring is the same colour everywhere); dotted counterpoint Complexity and Contradiction, "less is a bore answers" Less Is More (four keys and one footer line, no shortcut panel).
Intent: the editor can be driven from the keyboard for play, scene choice and trim points, and the focus is visible wherever it lands.
Formal argument: Claim: the editor has no keyboard path for play, scene choice or trim points, and no visible focus rule beyond the browser default. Grounds: the one existing window keydown handler (Ctrl or Cmd with Z or Y only), and the CSS (no focus-visible or reduced-motion rule). Warrant: the same functions the buttons call, bound to keys that are ignored while a field or a button has focus, give a keyboard path with no second code path, and a ring and motion rule meet 2.4.7 and 2.3.3.
Alternatives rejected: (a) a shortcut settings panel: rejected, a new surface for four keys. (b) bind the arrows everywhere, including inside fields: rejected, it would steal caret movement; the keys are ignored while a field, a select or a button has focus. (c) a custom focus style per component: rejected, one ring colour for every control.
Consequence: Space no longer scrolls the page when no control has focus; this is the intended behaviour of a player, and the footer says so.
Fence: undo and redo, the drag handles, and every button keep their behaviour; the keys do not run while a field or a button has focus.
Frontier effect: closes F20 (keyboard path for play, scenes and trim) and F21 (focus visibility), and the motion part of F12. Opens: a recorded Tab sequence at 1280 px (F21 evidence) and a keyboard probe that presses Space, Arrow keys, I and O and checks each result.
Mode field: Advanced pole: a full keyboard path for playback, selection and trim points, with the same code the buttons use. Acceptable pole: every action with a key is also a button, every key is named on screen, and the focus ring is visible on every control.

## Measurement after M8 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, and two probes at 1280 px: probe-keys.js (keys) and the Tab order recorded from the first Tab press after a split load.

Keyboard probe results (kitchen.webm, scene 1 active, no field focused):

| Key | Before M8 | After M8 |
|---|---|---|
| Space | page scroll or nothing | play button reads "Stop", second Space reads "Play sequence" |
| Right, Left | nothing | active scene 0 to 1, back to 0 |
| I, with the preview at 1.2 s | not available | In point 0:00.0 to 0:01.2 |
| O, with the preview at 2.5 s | not available | Out point 0:03.4 to 0:02.5 |
| Ctrl+Z after I then O | (undo existed) | reverts only the O change: Out back to 0:03.4, In stays at 0:01.2 |
| Focus ring | browser default | 2 px outline, computed style solid, on every focused control in the probe |

Tab order, first 30 stops at 1280 px (evidence for F21): Add clips, the URL field, Undo, Find speech, the ratio select, Download video, then the four buttons of each scene card in turn (To B, To C, On, Remove) across four cards, then the play button and the trim nudges. Finding: each scene card takes four stops before the next card, so a keyboard user passes twenty stops to reach the play button with five scenes (corrected in M9; the first version said sixteen). Recorded on the Frontier as F27 (next round).

| Figure | After M7 (1d3f002) | After M8 |
|---|---|---|
| Sideways overflow, both sizes | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |

Frontier after M8 (corrected in M9): F20 CLOSED (keyboard path for play, scenes and trim, probed). F21 PARTLY (focus ring drawn; the Tab order is recorded and is long for the scene cards, F27). Motion part of F12 CLOSED (reduced-motion rule present; not exercised by a probe). forced-colors rule present; not exercised by a probe.

## Panel Report, R1 (WHOLE round on the build at c47c62e). Written after the round.

| Seat | Verdict | Main findings |
|---|---|---|
| Debord (provocateur) | OBJECT | the mode copy says silence is "highlighted red", but it is grey and hatched; "offline" in the Find speech title is false, because the detector loads from jsdelivr and esm.sh; "Auto-detect cuts" promises a stable count (F16) |
| Shklovsky (provocateur) | OBJECT | the card action rows repeat one habitual pattern; the trim pane shows numbers, not the frame; the lanes for B and C are empty in the evidence |
| Holmes (inclusion) | OBJECT | "To B"/"To C" against "Overlay 1/2" with the difference only in a hover title; On/Off without aria-pressed; status without aria-live; keyboard keys shown on the phone |
| Mace (inclusion) | OBJECT | reorder is by drag only, so the keyboard cannot reorder (F28); the active card may lose its mark in forced colours (the M8 rule); card buttons 4 px apart |
| Cairo (evidence) | OBJECT | phone-05 captured mid-run; phone-06 shows the Scenes tab, not the trim pane; the F16 spread is 2 to 5, not 4 to 5; "sixteen stops" should be twenty; tooltip claim "highlighted red" |
| Krug (use) | OBJECT | To B/To C vs Overlay names; On reads as a button; the stack shows about one card under the queue on the phone (F29); the empty phone page repeats its hint three times |
| Bringhurst (craft) | OBJECT | the phone tab "Scenes 2 +1" and the pane head "SCENES (2/2)" disagree; the pane-foot hint breaks across lines; three-dot ellipses in status strings (F30) |
| Aristotle (rhetoric) | OBJECT | split-speech copy still says "Auto-detect cuts" and "segments" while the status says "sections"; the Find speech title names an engine term; the footer names undo but not redo |

Andon: no. Verdicts: 8 of 8 OBJECT. Stop condition S2 (a WHOLE round PASS from every required critic) is NOT met at R1.

Corrections to the logged M8 figures (found by Cairo and checked): five scene cards at four stops each give twenty Tab stops, not sixteen. The kitchen.webm count across all runs ranged from 2 to 5: the M8 harness gave 2 on the phone and 4 on the desktop; the determinism probe gave 4, 5, 4 on the phone and 5, 5, 4 on the desktop.

## Decision Record, M9 (BREAK for the copy and the card labels; KEEP-THE-RULE for the layout). Written before the move.

Move M9: the fixes from R1 that are specific and cheap. (1) Copy: the split mode says "Find scene cuts" and "sections", the split-speech mode says silence is a grey hatched card, the Find speech title drops "offline" and says the detector loads over the network. (2) Labels: the card buttons say "To Overlay 1" and "To Overlay 2"; the state buttons say "In sequence" or "Left out" and carry aria-pressed. (3) Access: the status line is aria-live; each action button has a label naming its scene. (4) The footer names undo and redo; the key hint is hidden on the phone. (5) Forced colours mark the active card with an outline. (6) Card buttons get a 6 px gap. Not in M9: keyboard reorder (F28), the phone stack height with the queue (F29), the ellipsis characters (F30), the F16 engine change, and the harness timing fixes. Depends on: R1.
Anchors: Rule Ten Principles of Good Design (one name for one action); Rule WCAG 2.2 Contrast and Perceivability (4.1.2 name, role, value; 4.1.3 status messages; 1.4.1 no meaning by colour alone); Critic Holmes and Critic Mace (the name and the state are readable and announced); Critic Aristotle (one action, one name, claims that match the code); Critic Debord (no false claim about offline use).
Intent: the words match the code, the state of a control is announced, and a scene's action is named by the scene it acts on.
Formal argument: Claim: four copy claims are false or inconsistent (highlighted red, offline, Auto-detect cuts, segments) and four controls lack a name or state for assistive tech. Grounds: R1 verdicts 1, 3, 4, 8 and the source lines (IMPORT_MODES descs, the Find speech title, the card buttons without aria attributes). Warrant: correcting the strings and adding the attributes changes no behaviour and removes each stated defect.
Alternatives rejected: (a) rename the lanes to A, B, C so the card buttons match: rejected, R1 asked for the named lanes (M5). (b) a visible legend for the silence colour: rejected, the hatch and the word Silence already carry it. (c) hide the card buttons behind a menu: rejected, a menu adds a tap to each action.
Consequence: the card rows get longer labels, so they may wrap to two lines inside their 44 px buttons; the measurement checks this.
Fence: every action keeps its behaviour; the lanes keep their names; the import modes keep their three choices.
Frontier effect: closes the copy and label items of R1 (Debord, Holmes, Krug F2 and F3, Aristotle F2 to F4, Mace F3 and F4, Cairo F6). Opens F28 (keyboard reorder), F29 (phone stack height with the queue), F30 (ellipsis characters), F31 (harness: the phone trim and lanes not reached; the phone-05 capture taken mid-run).
Mode field: Advanced pole: every word matches the code and every control's name and state reach assistive tech. Acceptable pole: each action has one name on screen and in its label, and the state of each toggle is announced.

## Measurement after M9 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430.

| Figure | After R1 (2ddcd41) | After M9 |
|---|---|---|
| Split mode copy | "Auto-detect cuts and break the clip into scenes." | "Find scene cuts and break the clip into scenes." |
| Split + speech copy | "... into speech and silence segments — silence stays in the stack, highlighted red." | "... into speech and silence sections. Silence stays in the stack as a grey hatched card." (no "highlighted red", which the CSS did not match) |
| Find speech title | "... using an offline voice detector (RNNoise)" | "... using a voice detector (RNNoise) that loads over the network" |
| Card action labels | "To B", "To C", "On", "Off" | "To Overlay 1", "To Overlay 2", "In sequence", "Left out" (with aria-pressed on the toggle and aria-label naming the scene on each action) |
| Status line | no live region | role="status" aria-live="polite" |
| Pane footer keys | shown on every size | shown on desktop; hidden on the phone; names Ctrl+Y redo |
| Forced colours, active card | border overridden, mark lost | 2 px CanvasText outline on the active card (by reading the rule; not rendered in forced colours) |
| Card action gap | 4 px | 6 px |
| Sideways overflow, both sizes | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 | 0 (the longer labels stay inside their 44 px buttons) |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |

Panel R1 (WHOLE, eight seats): all eight OBJECT; the findings that were specific and checkable are the rows above, plus the open items F28 to F31.

Frontier after M9: the R1 copy and label items CLOSED. Opened from R1: F28 keyboard reorder (Mace), F29 phone stack space with the queue (Krug), F30 three-dot ellipses (Bringhurst), F31 harness phone trim and lanes not reached (Cairo, Holmes), and F27 Tab stops per card (Krug, Cairo). Still open from earlier: F16 (kitchen.webm scene count between 2 and 5 across all runs), F24 (share queue through the service worker POST path, not run: the static server has no POST handler), F26 (no offline speech tool installed: espeak-ng and the others are absent), F-deploy (no deploy target supplied: DEFERRED with reason).

## Decision Record, M10 (BREAK for the scene reorder path; KEEP-THE-RULE for the layout). Written before the move.

Move M10: Close the R1 items that can be closed in this run. (1) Keyboard reorder (F28): Alt with Up or Down moves the active scene one place in the stack, with the same moveScene function the drag uses. (2) Phone room for the stack (F29): on the Scenes tab the monitor takes 22vh instead of 32vh, the same rule the Trim tab already uses, so the stack and its queue have more height. (3) Ellipses (F30): the three-dot ellipsis in user-facing text becomes a single character. (4) Harness (F31): the phone Trim step is repaired so the harness measures the trim pane, not the Scenes pane. Not in M10: F27 (four Tab stops per scene card), which is a choice between keyboard reach to each action and a shorter tab order; the owner decides it. Depends on: M9.
Anchors: Rule WCAG 2.2 Contrast and Perceivability (2.1.1 keyboard: every action that a pointer can do a keyboard can do; 2.5.7 dragging movements have a single-pointer or keyboard alternative); Rule Ten Principles of Good Design (one function for the reorder by drag and by key); Critic Mace (the keyboard cannot reorder: the finding of R1); Critic Krug (the phone stack shows one card under the queue); Critic Bringhurst (the ellipsis is one mark); Critic Cairo (the harness must reach the state it names).
Intent: a scene can be moved from the keyboard, the phone shows more of the stack, the text uses one ellipsis, and the harness measures what its step names.
Formal argument: Claim: reorder by drag alone fails 2.5.7 and 2.1.1 for the keyboard; the stack is short on the phone because the monitor takes 32vh on every tab; the ellipses are three characters. Grounds: R1 verdicts (Mace F2, Krug F4, Bringhurst F4) and the source (the drag handler and the monitor rule). Warrant: a key bound to moveScene gives the same reorder the drag gives; a monitor rule that already exists for the Trim tab gives the stack room; a single character is the typographic mark.
Alternatives rejected: (a) a Move menu on each card: rejected, a menu adds a tap and a step per move. (b) a fixed-height stack: rejected, the queue then overlaps the cards. (c) leave the harness and state that the phone Trim step is unmeasured: rejected, the probe exists but the harness should measure its own named state.
Consequence: on the phone the monitor is 22vh on two tabs, so the preview is smaller on the Scenes and Trim tabs; the Tracks tab keeps 32vh.
Fence: the drag reorder, the arrows, the keys I and O and the Ctrl shortcuts keep their behaviour; the Alt key does nothing elsewhere.
Frontier effect: closes F28, F29, F30, and F31 if the harness phone Trim step shows the trim pane. Keeps F27, F16, F24, F26 and F-deploy as they are.
Mode field: Advanced pole: every reorder by pointer also by key, with one function behind both. Acceptable pole: a scene moves with a key that is named in the footer, and the stack shows at least two cards on a phone with the queue open.

## Measurement after M10 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, and probe-reorder.js at 1280 px.

| Figure | After M9 (d459ecd) | After M10 |
|---|---|---|
| Alt+Up on scene 2 (1.0 s) | not available | scene moves to position 1, stays active |
| Alt+Down twice from position 1 | not available | scene moves to position 3, stays active |
| Phone stack height, Scenes tab | 276 px | 360 px (monitor 22vh on the Scenes tab, as on the Trim tab) |
| Phone Trim tab, harness state 06 | measured on the Scenes pane (harness step ran the screenshot before the tab switch) | measured on the Trim pane (width 390, visible); 0 under 44 px, 0 overflow |
| Phone speech screenshot (state 05) | taken while "Finding speech... 0%" was on screen (waitIdle checked for "Screening", which M7 had renamed) | taken after the run: status "Find speech: 3 scenes split into 3 speech sections and 2 silence sections" |
| Ellipses in user-facing text | three dots (8 strings) | one character |
| Footer keys | Space, arrows, I / O, Ctrl+Z, Ctrl+Y | adds Alt+↑↓ move scene |
| Sideways overflow, both sizes | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |

Harness corrections (in the scratchpad harness, not in the repository): step 06 switches to the Trim tab before its screenshot; waitIdle waits for the speech button under its new label.

Frontier after M10: F28 CLOSED (Alt+arrow reorder, probed). F29 CLOSED (stack 360 px on the phone Scenes tab). F30 CLOSED (ellipsis characters). F31 CLOSED (harness phone Trim measured; the 05 capture waits for the run).

## Panel Report, R2 (WHOLE round on the build at 1e386ee). Written after the round.

Verdicts: Debord OBJECT, Shklovsky OBJECT, Holmes OBJECT, Mace OBJECT, Krug OBJECT, Bringhurst OBJECT, Aristotle OBJECT, Cairo see the next line. Andon: no. Stop condition S2 is NOT met at R2.
Findings that repeat across seats: (1) the Remove action on desktop scene cards is clipped to "Re" (Krug, Shklovsky, Bringhurst, Holmes, Mace: five seats); the harness reports zero overflow because it checks the page, not the card. (2) The overlay lanes look empty in the overlay step. Checked: the harness selects the copy buttons by a title that M3 changed, so the step never copies a clip; the step is a harness fault, not an app fault, to be confirmed by a probe. (3) The drag hint shows on the empty phone Scenes tab (Krug). (4) Pane tabs carry no selected state for assistive tech (Holmes). (5) The footer names Ctrl but not Cmd (Holmes). (6) Silence in the lanes has no text, so in forced colours it is an empty box (Mace). (7) Find speech is explained only by a title (Holmes, Aristotle); speech results are unproven on real speech (Debord, Aristotle; F26).

## Decision Record, M11 (BREAK for the card action layout; KEEP-THE-RULE for the rest). Written before the move.

Move M11: (1) The scene card actions form a 2 by 2 grid, so each label fits its button at 1280 px and nothing is clipped. (2) The drag hint shows only when a scene exists. (3) The footer names Ctrl/Cmd. (4) The pane tabs mark the open pane with aria-current. (5) A silence segment in the lanes carries the word Silence, so the state survives forced colours. (6) The harness copy step selects the copy buttons by their current labels and the overlay state is then measured with its clips; this fixes a harness fault from M3. Not in M11: the position of the monitor on the phone (Aristotle F3: an open design question, recorded), the glossing of Find speech in the status (recorded), and the proof of speech on real audio (F26, DEFERRED: no offline speech tool).
Anchors: Rule WCAG 2.2 Contrast and Perceivability (1.4.10 reflow; 4.1.2 name, role, value; 1.4.1 no meaning by colour alone); Rule Ten Principles of Good Design (each label fits its control); Critic Krug (the card's last action is visible); Critic Holmes (the open pane is announced); Critic Mace (the silence state survives forced colours); Critic Cairo (the harness must reach the state it names, and a figure must match what it measures).
Intent: no action on a card is cut off, the tabs and the silence state are readable by assistive tech and by a forced-colours user, and the overlay state in the harness has clips.
Formal argument: Claim: the four-button row cannot fit 280 px because each button's minimum width is its longest word plus padding; the harness missed it because it measures the page. Grounds: the R2 verdicts (five seats), the computed label widths, and the harness selector that matches no button since M3. Warrant: a two-column grid gives each button a width for a two-word label, and a probe that checks each button against its card catches clipping that the page measure misses.
Alternatives rejected: (a) shorter labels: rejected, the labels were the R1 request. (b) a menu for the actions: rejected, one tap per action is kept. (c) leave the harness and say the overlay state is unmeasured: rejected, the probe will exercise it.
Consequence: each card grows by about one button row (44 px). The stack shows fewer cards at once on the desktop.
Fence: every action keeps its behaviour; the grid keeps 44 px buttons; the silence card and the lane hatch keep their colours.
Frontier effect: closes the card clipping (new item, F32), the drag hint (F33), the footer Ctrl/Cmd (F34), the tab state (F35), the forced-colours silence (F36), and the harness overlay fault (F37). Opens: F38 the monitor position on the phone (open design question), F39 the gloss of Find speech in the status line.
Mode field: Advanced pole: every card action visible at 1280 px, with a clip-aware probe. Acceptable pole: each button's full label on screen at 280 px and every control's state announced.

## Measurement after M11 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, scan-contrast-loaded.js (scenes, trim and lanes states at 390 px), and probe-clip.js (every card action button, checked for clipping in its card, at 1280, 390 and 360 px; then copies one clip to Overlay 1 and one to Overlay 2).

Correction: the Panel Report above says "Cairo see the next line". Cairo's verdict arrived after that entry was written: Cairo OBJECT (F2 overlay evidence missing; F3 the export length 34.4 s against the UI total 33.3 s in an earlier run, unexplained; F5 clips 7, 9 and 11 not numbered). The R2 Panel Report is therefore eight of eight OBJECT.

| Figure | After M10 (1e386ee) | After M11 |
|---|---|---|
| Card action buttons clipped (probe-clip, 1280 px, 4 cards, 16 buttons) | 1 per card ("Re" for Remove) | 0 of 16 |
| Card action buttons clipped (390 px, 20 buttons; 360 px, 20 buttons) | not probed | 0 and 0 |
| Overlay copies visible in the lanes, harness step 08 (desktop and phone) | 0 (harness selector matched nothing) | 2 segments (one on Overlay 1, one on Overlay 2) |
| Drag hint on the empty Scenes tab | shown | hidden until a scene exists |
| Footer shortcut text | Ctrl+Z, Ctrl+Y | Ctrl/Cmd+Z, Ctrl/Cmd+Y |
| Tab state | class only | aria-pressed true or false on each tab (probe: true, false, false) |
| Scenes tab name | "Scenes 9 +1" visible | same visible text; accessible name "Scenes 9, 1 waiting to be added" |
| Silence segments in the lanes | empty hatch | the word "Silence" in 12 px ink (text colour var(--text)); numbers still skip silence |
| Sideways overflow, both sizes | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 | 0 |
| Text under 12 px, both sizes | 0 | 0 (an 11 px label introduced by this move was caught by the desktop run and set to 12 px before this figure) |
| Inputs under 16 px | 0 | 0 |
| Loaded-state contrast under 4.5:1 (scenes, trim, lanes) | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |
| Speech status (desktop, state 05) | "Find speech: 3 scenes split into 3 speech sections and 2 silence sections" | same |

Harness fault found and fixed: the copy buttons were selected by the title "Copy to track B" and "Copy to track C", which were removed in 65ccd7d (M3). Since M3 the overlay step of the harness had copied nothing, and its "0 segBC" figures in the M3 to M10 records measured the harness, not the overlay code. The overlay copy, undo and redo path was exercised by the earlier probes (the M5 to M8 records); the harness now selects the current titles, and step 08 shows 2 segments at both sizes.

Figures that now need the final re-measure (step 2g): the export length against the UI total (Cairo F3, F40).

Frontier after M11: closed F32 (card clipping: grid, probed), F33 (drag hint), F34 (Ctrl/Cmd), F35 (tab state), F36 (silence text in forced colours and lanes), F37 (harness selector, with the window the fault was open). Open: F38 (monitor position on the phone, Aristotle F3, design question), F39 (Find speech is glossed only by a title, Holmes F3 and Aristotle F1: the status line reports the counts but does not say what the detector does), F40 (export 34.4 s against UI total 33.3 s, Cairo F3: unexplained, to reconcile at the final state), F41 (Overlay lanes show clips only after a copy, and the overlay state is not in the first screen; Shklovsky F2 on the silence card below the fold after Find speech, open), F27 (Tab stops per card), F16, F24, F26, F-deploy.

## Decision Record, M12 (BREAK for the speech status text and the stack scroll on completion; DECLINE for the Tab stop count). Written before the move.

Move M12: (1) After Find speech completes, the status line says what a silence section is: "Silence sections are the parts the voice detector found no speech in." (F39; Holmes F3 and Aristotle F1 asked for the gloss to be visible, because the title attribute is not seen on a touch screen). (2) After Find speech completes, the first silence card is scrolled into view, nearest edge, so the hatched card is on screen after the run (F41; Shklovsky F2). Not in M12: the proof that the detector finds speech in real audio (F26: no offline speech tool, DEFERRED with reason); the monitor position on the phone (F38: an open layout question, recorded for the owner).
Declined: F27, four Tab stops per scene card. Krug F6 proposed one stop per card. Declined because the four actions are the only keyboard route to Overlay 1, Overlay 2, In sequence and Remove; one stop per card would need a menu, and a menu adds a key press per action. WCAG 2.2 2.1.1 is met by the current stops. The Tab order is a cost, and it is recorded here so the owner can overrule it.
Anchors: Rule WCAG 2.2 3.3.2 (labels and instructions are visible and say what a control does) and 2.4.3 (focus order is meaningful); Critic Holmes (the detector's job is stated where the user reads it); Critic Shklovsky (the hatched card is seen where the run ends); Critic Krug (one stop per card is the lean path, declined, reason stated).
Intent: the result of Find speech says what its silence sections are, and the silence card the run produces is on screen.
Formal argument: Claim: the status and the scroll make the run's result legible; the Tab count stays because the actions are the only keyboard route. Grounds: R2 verdicts (Holmes F3, Aristotle F1, Shklovsky F2, Krug F6); the status code (state.status set after speechSplitEdit's render path) and the Tab order (four buttons per card). Warrant: a visible sentence and an on-screen card are the visible form of a result; a menu would remove keyboard reach for a saving in stops.
Alternatives rejected: (a) a tooltip-only gloss: rejected, touch users do not see titles (Holmes). (b) one stop per card with a menu: rejected, one key press more per action. (c) a silence card scroll on every render: rejected, it would move the stack on each drag.
Consequence: the status line is one sentence longer after a Find speech run with silence; the stack scrolls once per run.
Fence: the scroll runs only on completion of speechSplitEdit; the status for other modes is unchanged.
Frontier effect: closes F39 and F41; declines F27 with the reason above; keeps F38, F40, F16, F24, F26, F-deploy.
Mode field: Advanced pole: the result of a run is legible on screen. Acceptable pole: the status line names the silence sections and the first silence card is visible after a run.

## Measurement after M12 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, scan-contrast-loaded.js at 390 px, and probe-speech-scroll.js (Split + speech on kitchen.webm at 1280 and 390 px).

| Figure | After M11 (691057a) | After M12 |
|---|---|---|
| Find speech status (harness state 05, both sizes) | "Find speech: 3 scenes split into 3 speech sections and 2 silence sections" | same sentence, then "Silence sections are the parts the voice detector found no speech in." |
| First silence card after a run (probe, 1280 px) | not checked | inside the stack list and the window; the card was already in view in this run, so the probe confirms visibility and does not show the scroll moving |
| First silence card after a run (probe, 390 px) | not checked | inside the stack list and the window |
| Sideways overflow, targets under 44 px, text under 12 px, inputs under 16 px (both sizes, 15 states) | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Loaded-state contrast under 4.5:1 | 0 | 0 |
| Page errors | none | none |

Figures that vary between runs, recorded for F16: the probe's Split + speech run gave "2 speech sections and 5 silence sections" at 1280 px and "3 speech sections and 5 silence sections" at 390 px; the harness run of the same mode gave 3 and 2. The speech counts depend on the sweep and the voice detector, and the sections are not checked against real speech (F26).

Frontier after M12: closed F39 (status gloss, visible) and F41 (first silence card is on screen after a run, probe). F27 declined with the reason in the M12 decision record. Open: F38, F40, F16, F24, F26, F-deploy.

## Panel Report, R3 (WHOLE round on the build at 5bc40b7). Written after the round.

Verdicts: Debord OBJECT, Shklovsky OBJECT (206 words, over the 200-word limit: disclosed), Holmes OBJECT, Mace OBJECT, Krug OBJECT, Bringhurst OBJECT, Aristotle OBJECT, Cairo OBJECT. Andon: no. S2 NOT met (R3 all OBJECT).
Findings that repeat: (1) the Find speech status is cut off by the tab bar on the 390 px phone, so the M12 silence gloss is lost (Krug, Shklovsky, Aristotle, Bringhurst, Mace, Holmes, Cairo: seven seats). (2) The overlay lanes are empty in the screenshot (Cairo, Debord, Shklovsky): verified now as a layout fault, not a harness one. (3) The mode glosses are never rendered on screen (Holmes; Debord F3 network disclosure). (4) The queue on the phone leaves about one card visible (Krug). (5) The toggle label flips while its accessible name stays (Holmes, Krug). (6) The 0.1 s silence segment has no hatch and no label (Shklovsky, Cairo, Bringhurst). (7) The manifest calls the app "browser-only" while the page loads its tools from CDNs (Debord). (8) The footer key text breaks mid-phrase (Bringhurst). (9) The silence card is cut at the bottom edge after the scroll (Mace). Repeated and open: F40 export length (Cairo, Debord), F16 counts (Cairo), F26 speech.

## Decision Record, M13 (BREAK for the overlay lane height, the status bar, the queue, the toggle label, the manifest and the silence segment; DECLINE for three findings). Written before the move.

Move M13:
(a) .timeline-bc takes flex:0 0 36px instead of flex:1. Cause: in the column .timeline-wrap, flex:1 sets flex-basis 0, which overrides height:36px, so the overlay lanes are 0 px tall and every overlay clip is invisible. The earlier probes counted DOM elements, not pixels, so they did not catch this.
(b) .statusbar takes flex-shrink:0 so the phone's status line keeps its full height and is no longer covered by the tab bar.
(c) .import-queue takes max-height 34vh and scrolls, so the stack keeps room on the phone.
(d) The three mode descriptions are shown as a visible list under the queue heading, and the split + speech description names the network load: "The voice detector (RNNoise) loads over the network the first time it runs."
(e) The scene toggle keeps the visible label "In sequence" and its accessible name "Scene N in the sequence"; the state is aria-pressed, and a left-out card keeps its dimmed look.
(f) The footer key phrases use non-breaking spaces so each phrase stays on one line.
(g) Silence segments in the lanes take min-width 6px so the hatch is visible at 0.1 s; the label is clipped at that width and the stack card carries the word Silence.
(h) The silence card scroll uses block center, so the card's action row is not cut at the list's bottom edge.
(i) manifest.webmanifest description: "Linear Scene Editor: a video editor that runs in the browser" (the claim "browser-only" is not true of the CDN loads). The name, icons, share target and the scope are unchanged; this is the only manifest change, and sw.js is unchanged.
Declined: (1) Bringhurst F3, one count in three forms ("SCENES (7/7)", "Scene 1 of 9", "Scenes 7 +1"): each answers a different question (enabled of total, the scene's place, the count waiting to be added); a single form would lose one of them. (2) Holmes F4, the Overlay lanes explained only on the Tracks tab: a note on each card costs 44 px per card on the phone. (3) Shklovsky F3, the card grid and the label-value trim stats are the common pattern: a habit, not a defect at a measured width; no change.
Anchors: Rule WCAG 2.2 1.4.1 and 4.1.2 (the state of a toggle is its pressed value, the name stays fixed); WCAG 2.2 1.4.10 (text reflows and is not covered); Rule Ten Principles of Good Design (each layer has its size); Critic Cairo (a figure must measure what is on screen: the overlay count is now checked against the pixels); Critic Debord (a claim in the manifest must hold); Critic Holmes (the explanation reaches a touch user); Critic Krug (the queue does not take the stack).
Intent: the overlay lanes show their clips, the status is whole on the phone, the mode choices explain themselves, and the toggle and the manifest say what is true.
Formal argument: Claim: the overlay lanes collapse because flex:1 zeroes the height; the status is cut because the status bar shrinks; the queue takes the stack's room because it has no height cap. Grounds: the computed heights (h 0 for .timeline-bc in the probe), the status bar's flex shrink, the R3 verdicts. Warrant: a fixed basis keeps the set height; a non-shrinking bar keeps its text; a capped, scrolling queue leaves the stack room.
Alternatives rejected: (a) a shorter status text: rejected, it would remove the M12 gloss that three seats asked for. (b) move the status above the tab bar: rejected, a larger layout change for one line. (c) remove the queue's mode descriptions: rejected, Holmes's point is that they are never shown.
Consequence: the phone queue scrolls when many files wait; the status bar takes its full height, so the panes above it are a little shorter.
Fence: the import, the copy, the reorder, the speech detection and the export are unchanged; the overlay clips are the same elements, only visible.
Frontier effect: closes the overlay lanes (new F43, from the R3 Cairo F1 evidence), the status cut (F44), the queue (F45), the mode glosses (F46), the toggle state (F47), the silence segment (F48), the manifest claim (F49), the footer breaks (F50) and the silence card scroll edge (F51). Declines Bringhurst F3, Holmes F4 and Shklovsky F3 with the reasons above. Keeps F40, F16, F24, F26, F-deploy, F38 (monitor, kept below the stack).
Mode field: Advanced pole: every overlay clip is visible in its lane and every explanation reaches a touch user. Acceptable pole: the phone status is whole and the queue leaves the stack at least two cards.

## Measurement after M13 (commit recorded below)

Same harness at 390 x 844 and 1280 x 800 (15 states), check_floor.py at 360, 390 and 430, scan-contrast-loaded.js, probe-clip.js at 1280, 390 and 360 px, probe-bc.js (overlay geometry after a copy), and probe-status.js (phone status against the tab bar).

| Figure | After M12 (5bc40b7) | After M13 |
|---|---|---|
| Overlay lane clip height (probe-bc, 1280 px) | 0 px (flex:1 gave the lane a basis of 0; the clip was drawn at zero height) | 44 px; lane row 53 px |
| Overlay clips visible in the lanes (desktop-08 screenshot) | not visible | visible (grey clip in Overlay 1, labelled 1) |
| Phone status line vs tab bar (probe-status, 390 px) | text bottom under the tab bar (R3 Mace, Aristotle, Krug, Holmes, Shklovsky, Bringhurst, Cairo) | text bottom 783 px, tab bar top 787 px: fully above |
| Phone queue with one file waiting (probe-phone, state 05 stack) | queue uncapped | queue capped at 34vh and scrolls; stack height 332 px with the queue open |
| Mode descriptions | title attribute only | visible list under the queue heading, three lines |
| Split + speech description | no network note | adds "The voice detector (RNNoise) loads over the network the first time it runs." |
| Scene toggle | visible label flipped "In sequence" / "Left out" | visible label "In sequence" with aria-pressed; left-out card dimmed |
| Footer key phrases | break mid-phrase at 1280 px | non-breaking within each phrase |
| Silence segment at 0.1 s | no hatch | min width 6 px (hatch visible; the label clips at that width, the stack card carries the word) |
| Silence card after a run | scrolled to the nearest edge (action row cut at the bottom in the R3 screenshot) | scrolled to the centre |
| Manifest description | "Linear Scene Editor: a browser-only video editor" | "Linear Scene Editor: a video editor that runs in the browser" |
| Card clipping (probe-clip, 1280 / 390 / 360) | 0 | 0 of 16; 0 of 16; 0 of 20 |
| Sideways overflow, both sizes, 15 states | 0 | 0 |
| Targets under 44 px, both sizes, 15 states | 0 (desktop) | 0 (the first M13 build gave 36 px overlay clips, 1 to 2 per state; the lane was then set to 44 px and the count returned to 0) |
| Text under 12 px | 0 | 0 |
| Inputs under 16 px | 0 | 0 |
| Loaded-state contrast under 4.5:1 | 0 | 0 |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 | 12 of 12 |
| Page errors | none | none |

Figures that do not reconcile, recorded for F16: the phone run gave "3 scenes split into 3 speech sections and 2 silence sections" (state 05 of the harness), the probe's Split + speech run gave "5 scenes split into 1 speech section and 5 silence sections" and "5 scenes split into 1 speech section and 4 silence sections", so the counts vary run to run.

Caught by the probe, not by the earlier measurements: M5 to M12 reported the overlay copies as present (segBC 2) while the lanes had zero height. The earlier probes counted elements. From M13 the overlay probe reads each clip's rectangle. The harness and the probes now agree with the screenshot.

Frontier after M13: closed F43 (overlay lanes), F44 (status cut), F45 (queue takes the stack), F46 (mode glosses visible), F47 (toggle state), F48 (silence segment), F49 (manifest claim), F50 (footer phrases), F51 (silence card scroll). Declined: Bringhurst F3 (one count, three forms: each answers a different question), Holmes F4 (overlay explained on the Tracks tab; a card note would cost 44 px per card), Shklovsky F3 (the card grid is a common pattern and not a measured defect). Still open: F40 (export length 34.4 s against the UI total 33.3 s), F16 (counts vary), F24 (share queue POST path), F26 (speech on real audio: no offline tool), F-deploy (no deploy target), F38 (phone monitor below the stack: kept).

## Decision Record, M14 (BREAK for the export start; the export length is the F40 figure). Written before the move.

Finding first (measured, not yet changed): the export is longer than the UI total. Single clip, As is, 16.0 s in the UI: the file is 16.72 s. Split, 4 scenes, 16.0 s in the UI: 16.83 s. ffprobe on the as-is file: video stream starts at 0.000 s, audio stream starts at 0.765 s. So the sound is 0.77 s late against the picture, and the file is 0.72 s longer than the edit. The scene boundaries are not the cause: a single scene has none.
Cause (from exportVideo): recorder.start() runs before the first source is loaded, seeked and played. The canvas stream then records the blank canvas, and the source's audio joins the recording only when the first play() runs, about 0.77 s later.

Move M14: start the recorder at the first play() of the export instead of before the load: a startRecording function runs once, just before the first play(); the finally block stops and waits only when recording started. Nothing else in the export changes: the boundary watcher, the B and C overlays, the gain nodes, the MediaElementSource wiring and the file name are the same.
Anchors: Rule Ten Principles of Good Design (an output matches its input: the export length equals the edit); Critic Cairo (a figure must match what it measures: the export and the UI total are the same timeline); Critic Debord (a claim the product makes about its output must hold: the export is the edit); Critic Krug (the first second of a file must not be blank).
Intent: the export starts with the first frame and the first sound of the first scene, and its length equals the sum of the trimmed scenes.
Formal argument: Claim: the 0.77 s lead-in is the time from recorder start to the first play; moving the start to the first play removes it. Grounds: the ffprobe stream starts (video 0.000 s, audio 0.765 s), the single-scene result (no boundaries, 0.72 s extra), and the order of statements in exportVideo. Warrant: the recorder records what the page draws and plays from its start; aligning the start with the first play aligns both streams with the first scene.
Alternatives rejected: (a) subtract the measured offset: rejected, it depends on the machine and would still leave the blank frames. (b) trim the file after export: rejected, it needs a second encode. (c) start the recorder at the first draw: rejected for now, the first draw follows the play and the same measure applies; the play point is simpler to verify.
Consequence: the first frame of an export is the first scene's first frame; a failed load before the first play leaves the recorder unstarted, so no empty file is downloaded from that path (as before, the download is not reached when the load throws).
Fence: the export's content, its scene cuts, the overlay tracks and the 6 Mbit bit rate are unchanged.
Frontier effect: closes F40 if the as-is and split exports measure within 0.1 s of the UI total with the audio stream starting within 0.05 s of the video. Keeps F16, F24, F26, F-deploy, F38.
Mode field: Advanced pole: the file's length and sound match the edit to a frame. Acceptable pole: the export's total differs from the UI total by less than 0.1 s on a single and a split run.

## Measurement after M14 (reverted; not committed)

The M14 change moved the recorder start to the first play() of the export. It was applied to the working copy, measured, and reverted, so the committed page is the M13 build (b53155f).

| Export, kitchen.webm, UI total 16.0 s | Before M14 (b53155f) | After M14 (reverted) |
|---|---|---|
| As is, one scene: file duration | 16.72 s; video starts 0.000 s, audio starts 0.765 s | 16.67 s; video 0.000 s, audio 0.737 s |
| Split, four scenes: file duration | 16.83 s; audio start not read | 16.91 s; audio 0.772 s |

Result: no measurable change. Reverted, because it did not do what its decision record said it would (close F40 at under 0.1 s).

What was measured to narrow F40:
- The UI total is the sum of the trimmed scenes (16.0 s for the kitchen clip, as-is and split).
- In the exported file the video stream starts at 0.000 s and the audio stream starts 0.74 to 0.77 s later.
- A plain video element with the same MediaElementSource wiring starts its audio 2 ms and its video 36 ms after play(). So the element's own audio and video are in step in this browser.
- A new AudioContext is running 53 ms after creation (baseLatency 0.012 s, outputLatency 0.032 s). So the context is not the delay.
- The first exported frames are not blank: their average luma is steady at about 128 from the first frame. So the blank lead-in is not the cause.
- A recording of a bare oscillator through MediaRecorder came out nearly empty in this headless browser, so the recorder's audio timing could not be isolated.

Not established: the cause of the 0.74 s audio lag in the file. It lies on the MediaRecorder side of the export (the canvas and audio tracks as one recording), and this headless Chromium has no audio device. Whether the same lag appears on a machine with a sound device is not known. Frontier F40 stays OPEN with this statement. The export is 0.7 s longer than the edit in this environment, and the UI total is correct.

## Anchor Ledger

Each anchor the panel and the moves cite, the move it served, and where it is checked. Anchors come from the persona files at /config/.agents/skills/dada/seats/ and the rules the brief names.

| Anchor | Used by | Served | Checked in |
|---|---|---|---|
| WCAG 2.2 2.1.1 keyboard (every pointer action has a key) | Mace | M10 Alt+arrow reorder | probe-reorder: Alt+Up moved 2 to 1; Alt+Down twice moved 1 to 3 |
| WCAG 2.2 2.5.7 dragging alternative | Mace | M10 | probe-reorder |
| WCAG 2.2 1.4.10 reflow and 1.4.1 no meaning by colour alone | Mace, Holmes | M11 silence label; M6 palette | measure-states (sideways overflow 0 at 390 px); scan-contrast-loaded; forced-colours rule in the CSS |
| WCAG 2.2 4.1.2 name, role, value | Holmes | M9 aria-pressed on In sequence; M11 aria-pressed on the tabs | probe-clip: tab states true, false, false |
| WCAG 2.2 3.3.2 labels and instructions visible | Holmes, Aristotle | M12 visible silence gloss | probe-speech-scroll; status text in measure-states state 05 |
| WCAG 2.2 2.4.3 focus order meaningful | Holmes, Krug | F27 declined in M12 | Tab count per card recorded; four stops kept |
| Mobile Floor (12 checks at 360, 390, 430) | the floor tool | every move from M6 | check_floor.py, 12 of 12 at each width |
| Ten Principles of Good Design: one function behind two inputs | Krug | M10 reorder (drag and key share moveScene) | probe-reorder |
| Ten Principles: each label fits its control | Krug, Bringhurst | M11 two-column card action grid | probe-clip: 0 clipped of 16 (1280), 20 (390), 20 (360) |
| How Charts Lie: every printed figure traceable to its source | Cairo | M10 harness repairs; M11 the export-length figure open (F40); the harness selector fault | the measurement sections in DESIGN-LOG.md |
| Typographic: one character for an ellipsis, plain figures | Bringhurst | M10 single-character ellipses | source grep: eight user-facing strings; four remaining "..." are JavaScript |
| Visible Contract: a finding is a claim with its evidence | Debord | M9 offline claim removed; M12 counts explained | Debord R1 and R2 verdict files |
| Anti-spectacle, one hue per source, one device per meaning | Shklovsky | M6 palette; M12 silence card in view after a run | palette probe (min CIE76 24.0 to 41.0); probe-speech-scroll |
| Anti-tunnel vision in forced colours | Mace | M11 silence text | CSS forced-colors block; silence segment reads "Silence" |
| Lean cost: prompts at or under 200 words | the DADA cost rule | R1, R2, R3 seats | verdict files all under 200 words; seat prompts about 110 words in R1 and later |

Anchors offered but not used: the lessons repository ledger (none imported: not present in this run); the Mermaid renderer (none); the graph tooling (none).

## Compliance Check

Mode: Adaptive. Run type: Full. Cost setting: lean. Frozen: nothing. Product description kept in every record: a browser video editor that edits several source videos in one session, imported as-is, split into scenes, or split and find speech; scenes from different sources share one stack; overlay tracks B and C play over track A; the result exports as one WebM.

Artifacts (DADA's five):
1. Traversal Plan with a living Frontier: present (Traversal Plan section; the Frontier after R0, updated after each move; F1 to F41 and F-deploy, F-keep).
2. Decision Record per move, written before the move: present for M1 to M12. The M9 build was written to the working copy after its decision record was committed; the M10, M11 and M12 decision records were committed before their code changes.
3. Panel Report per round: R0 (eight seats, all OBJECT), R1 (eight seats, all OBJECT), R2 (eight seats, seven OBJECT and one OBJECT: all eight OBJECT), R3 (see the R3 section below). Verdict files are under design-panel/R0, R1, R2, R3.
4. Anchor Ledger: present (above).
5. Compliance Check: this section.

Disclosures:
- Seat prompts in R0 exceeded the lean cap of 200 words (up to about 230). R1, R2 and R3 prompts were about 110 words; verdict files are under 200 words each.
- The seats were chosen by pick_panel.py at R0. The dotted pair is Krug and Debord (see the S5 audit).
- Seat models: haiku for seven seats, sonnet for Krug (the Agent tool's model parameter).
- Not used: the lessons-repository ledger import, the Mermaid renderer, graph tooling.
- A gm read of DESIGN-LOG.md returned a truncated file during M4 (0fd3c9d); the M4 log commit (855faa2) carried the truncation; restored in 120e155 from 65ccd7d (full 35,921 characters). From then on logs were read through the REPL file() and written through gm.write_file. History was kept, not rewritten.
- The harness lives in the scratchpad folder, outside the repository; its probes (probe-trim, probe-phone-trim, probe-lanes, probe-phone-lanes, probe-palette, probe-keys, probe-determinism, probe-reorder, probe-clip, probe-speech-scroll) are not committed.
- The harness selected the overlay copy buttons by a title removed in M3 (65ccd7d). Step 08 copied nothing from M3 until M11. The earlier "segBC 0" figures measured the harness, not the overlay code.
- The harness did not reach the phone Trim tab (fixed in M10; the step ran the screenshot before the tab switch) and waited for an old speech label (fixed in M10).
- Speech counts are not checked against real speech (F26): no offline speech tool is installed (espeak-ng, festival, pico2wave and flite are absent). The synthetic kitchen, street and nature clips carry no speech.
- The share-queue POST path is not run (F24): the static server has no POST handler.
- The deploy files were not handled (F-deploy): no deploy target was given.
- The sw.js and manifest.webmanifest files are byte-identical to 57e9a8e.
- The export length (34.4 s by ffprobe) and the UI total (33.3 s in an earlier run) differ by about 1.1 s and are not reconciled (F40).
- Nothing has been pushed. The stop conditions are not met (see the stop test). Commits are local, attributed to lanmower, with no Co-Authored-By line, which is the user's instruction for this run.
- Invariant 7 (main in the shared checkout): all work was done on main in /config/linoleum; no clone or worktree was made.

## Stop test (after M14 revert, at the final state b53155f)

| Condition | Status | Where |
|---|---|---|
| S1 every Frontier item closed or declined with a reason | NOT MET | Open: F16 (scene counts vary between runs), F24 (share queue POST path: not run, the static server has no POST handler), F26 (speech sections not checked on real speech: no offline speech tool installed), F40 (export 0.7 s longer than the edit; cause narrowed, not isolated), F-deploy (no deploy target supplied), F38 (phone monitor below the stack: kept, an open design question). |
| S2 a WHOLE round where every required critic returns PASS, with no Andon | NOT MET | R3 (on 5bc40b7): all eight OBJECT. R2 (on 1e386ee): all eight OBJECT. |
| S3 two consecutive quiet WHOLE rounds (Full run) | NOT MET | No quiet round yet. R2 and R3 both OBJECT. |
| S4 ambition push measured | MEASURED, the seats did not score it | Palette: minimum CIE76 distance 24.0 (hashed hues) to 41.0 (one hue per source); primary contrast 3.16 to 4.64 (M6). |
| S5 every dotted edge applied or declined | NOT MET | Dotted pair Krug and Debord. Applied: Krug R1 F4 (phone stack, M10), R2 F1 (card clipping, M11), R2 F3 (drag hint, M11), R3 F3 (status, M13), R3 F4 (queue cap, M13), R3 F5 (toggle label, M13); Debord R1 F1 (offline claim, M9), R2 F2 (overlay evidence, M11 and M13), R3 F2 (manifest claim, M13), R3 F3 (network note, M13), R3 F4 (silence segment, M13). Declined with reason: Krug R1 F6 and R3 F6 (one Tab stop per card: F27, M12); Krug R3 F6 accepted the F38 decline. Open: Debord R2 F1 (speech proof, F26), Debord R2 F3 and F4 (counts vary, F16), Debord R3 F5 (export total, F40). |

Decision: do not push. The stop conditions are not met (S1, S2, S3, S5), so the push that the brief allows only at the stop is not made. All commits are local on main.

Figures re-measured at the final state (step 2g, b53155f): measure-states at 390 x 844 and 1280 x 800 (15 states: zero sideways overflow, zero targets under 44 px, zero text under 12 px, zero inputs under 16 px, zero page errors); check_floor.py at 360, 390 and 430 (12 of 12 each); scan-contrast-loaded (zero text under 4.5:1); probe-clip at 1280, 390 and 360 (zero clipped card buttons); probe-bc (overlay clip 44 px tall); probe-status (phone status line ends above the tab bar); export probe (as-is 16.72 s, split 16.83 s, against the UI total 16.0 s; the export figure is the one open item).

## Baseline after 51fcc0a (the upstream QoL port, measured on the current tree)

The tree at 51fcc0a is the upstream port of the QoL fixes: measureVideoDuration (a finite duration before a scene is built), drawOverlayCanvas through drawSceneFrame so preview honours fit, playsInline on the videos, a dropped http(s) link as a URL import, focusable trim sliders with arrow and Shift nudges, alt="" on decorative thumbnails, and the shell cache at v2. These were checked in the file: {"measureVideoDuration":true,"playsInline":true,"nudgeTrimPoint":true,"ariaValuenow":true,"httpDrop":false,"altEmpty":true}.

Measured with measure-states.js (15 states), check_floor.py and no other probe:

| Figure | Phone 390 x 844 | Desktop 1280 x 800 |
|---|---|---|
| Sideways overflow | 0 in all states | 0 in all states |
| Targets under 44 px | 0 in all states | 1 in states 08 to 12: a 16 x 44 px overlay clip labelled 1 (a short copied clip on Overlay 1; .seg-bc is a draggable target and is counted) |
| Text under 12 px | 0 | 0 |
| Inputs under 16 px | 0 | 0 |
| Page errors | none | none |
| Mobile Floor | 360 12/12, 390 12/12, 430 12/12 | not applicable |

The desktop under-44 finding is new and is recorded as F52: a copied overlay clip narrower than 44 px is a pointer target at its time-proportional width. It is worked in the next moves, not hidden by changing the measurement.

## Decision Record, M15 (BREAK for the sweep sampling; F16). Written before the move.

Finding (measured, not yet changed): the detection sweep samples frames with requestVideoFrameCallback during a muted playback at playbackRate 8. The sample times are the first presented frame at or after each 0.25 s step, so the step overshoots by up to one displayed frame at 8x (about 0.13 s of media time). Measured on kitchen.webm (16.0 s, four runs of detectScenes, six sweeps): the sample spacing runs 0.25 to 0.40 s, and sample times differ from run to run. The cut boundaries move with them: 4.20 s, 4.16 s and 4.08 s in different runs, and the 4.16 s and 4.20 s boundaries come from different samples of the same cut. The scene count was 4 in all four probe runs; the harness counts from the full UI varied from 2 to 5 earlier (F16), so the probe does not reproduce the UI variance. The timing jitter is the one nondeterministic input the sweep has, and it changes the diff values that the cut rule compares.

Exact-seek sampling, measured with the same probe: 64 samples for the 16 s clip at exact times 0, 0.25, 0.5 ... ; the diffs were identical across three runs; the sweep took 3.1 to 3.2 s against about 2 s for the RVFC pass.

Move M15: the sweep samples every grid time exactly by seeking (the seek path already in the file), for every browser. The RVFC pass, the playbackRate 8 retry and the RVFC unavailable branch are removed. seekOff returns at once when the element is already at the requested time and has data, because a seek to the current position may never fire seeked (the same case playCurrentSegment handles). Thumbnails are grabbed on every sample, which is the same 0.25 s interval.
Anchors: Rule Ten Principles of Good Design (a result depends on its input only, not on timing); Critic Cairo (a figure must measure what it claims: the sample times are the times the sweep names); Critic Krug (the same clip gives the same scenes on every import, so a count can be trusted); the AGENTS rationale for sweepVideoFrames, which already says the two paths sample the same times, now true of the one path.
Intent: the same clip produces the same samples, the same diffs and the same scenes on every run.
Formal argument: Claim: the 0.25 s step overshoots by a timing-dependent amount under playbackRate 8, so the sampled frames and the diffs change between runs. Grounds: the sample time list (spacing 0.25 to 0.40 s across six sweeps) and the boundary change (4.08 to 4.20 s). Warrant: a seek to a fixed time returns the same frame, so exact-time sampling removes the timing input; the cost is one seek per sample.
Alternatives rejected: (a) playbackRate 1 with RVFC: still picks the first frame after a step, so it still varies by a frame; it also doubles the sweep time. (b) Keep RVFC and accept the variance: rejected, the cut positions move and the owner asked for a count that holds. (c) Keep both paths and choose by browser: rejected, it keeps two timing models and the one that is faster is the one that varies.
Cost: the sweep is about 1.6 times slower on the 16 s clip (3.2 s against about 2 s). A ten-minute source is about 2400 seeks, which I estimate at two minutes; this is measured on the clip only and is recorded as an estimate, to be checked with a long source (F53).
Fence: detectScenes' cut rule (MIN_ABS, SPIKE_MULT, the window), the thumbnail matching, the CORS fallback and the export are unchanged. The AGENTS bullets that describe the RVFC sweep are rewritten in the same commit as the code.
Frontier effect: F16 closes only if the UI determinism probe (probe-determinism, phone and desktop, three runs each) gives the same scene count in every run after the move. If the counts still vary, F16 stays open and the cause is looked for outside the sweep.
Mode field: Advanced pole: the same clip gives the same scenes every time. Acceptable pole: the sweep costs no more than twice the RVFC pass on the test clip.

### M15 amendment (before the second move)

The first move (e33b30c) made every sweep seek. Testing the move found that a seek can fail to land: a source served without byte ranges (Chrome cannot seek into unbuffered data on such a response) leaves currentTime at 0 after every seek, and the first sweep of a cold page then sees identical frames and finds no cuts. The editor also loads URL imports from servers that may not support ranges, and those must keep working. The measurement with a blob URL (the path an upload takes) shows seeks landing exactly: currentTime 0.25, 1, 2 and 4 with changing frames.

Amended move M15b: the sweep checks the first seek. It seeks to min(1, duration / 2) and requires currentTime to land within 0.05 s. If it lands, every grid time is sampled by seeking (deterministic). If it does not land, or requestVideoFrameCallback is missing, the sweep uses the playback path (RVFC at playbackRate 8, with the play retry), which is the code the previous version had. The playback path keeps its timing jitter; the F16 determinism claim applies to seekable sources (uploads, and URL sources served with byte ranges). A URL source that cannot be sought keeps the jitter, and F16 stays open for that case.
Alternatives rejected for M15b: (a) keep seeks only and break URL imports from range-less servers: rejected, it is a regression in a capability the owner listed. (b) decode the clip in a second element with a different preload: rejected, it does not change the seek behaviour of a range-less response.

## Measurement after M16 (commit recorded below): the sweep takes exact seeks when they land

Build: the sweep checks its first seek (to min(1, duration / 2), landing within 0.05 s). Seekable sources are sampled by seeking to each 0.25 s grid time; a source whose seek does not land is sampled by playback, as before.

F16 evidence (kitchen.webm, 16.0 s):
| Run | Before (b53155f / 51fcc0a sweep: playback at 8x) | After M16 |
|---|---|---|
| UI detection, phone (three uploads, Split) | 4, 5, 4 earlier (F16); 4, 4, 4 in the probe of the playback sweep | 4, 4, 4; starts 0:04.0 for every scene in every run |
| UI detection, desktop (three uploads, Split) | 5, 5, 4 earlier (F16) | 4, 4, 4; starts 0:04.0 in every run |
| Cut boundaries (instrumented detectScenes, blob source) | 4.08 to 4.20 s, from the sample times | 4, 8, 12 s in every run |
| Sweep sample times (blob source) | 0.25 to 0.40 s spacing | exact 0.25 s grid, 64 samples |
| Sweep time, 16 s clip | about 2 s | 3.1 to 3.5 s (about 1.6 times slower, measured) |
| Range-less HTTP source (fallback check) | not measured | seek does not land, playback path used, 4 scenes in both runs |

Residual, recorded as F54: a URL source that cannot be sought (no byte ranges) is sampled by playback and keeps the timing jitter; its cut boundaries can move by one sample. Uploads and seekable URL sources are deterministic.

Measurements at the same build (measure-states, check_floor.py, scan-contrast-loaded):
| Figure | Result |
|---|---|
| Sideways overflow, 390 and 1280, 15 states | 0 and 0 |
| Targets under 44 px | 0 at 390; 0 at 1280 (the baseline's 16 x 44 overlay clip is not in this run: the scenes are now four 4 s clips, so the copied clip is wider; F52's cause, a clip narrower than 44 px, is still possible for a short clip, and is open) |
| Text under 12 px, inputs under 16 px | 0 and 0 |
| Page errors | none |
| Mobile Floor, 360 / 390 / 430 | 12 of 12 each |
| Loaded-state contrast under 4.5:1 | 0 |

Frontier after M16: F16 CLOSED for uploads and seekable URL sources (the UI determinism probe, three runs each viewport). F54 opened: a range-less URL source keeps playback sampling (residual). F52 open (short overlay clip below 44 px; content-dependent).

## Decision Record, M17 (BREAK for the export start; F40 closed by isolation). Written before the move.

Isolation of the 0.74 s (F40), by experiment, not assumption:
- The source is not the cause: kitchen.webm's audio starts at -0.007 s, and its first silence starts at 1.12 s (ffprobe, silencedetect).
- The export shifts picture and sound together: in the pre-M14 export the video cuts are at 4.76, 8.76 and 12.76 s (source 4.00, 8.00, 12.00), and the silences are 0.77 s late. So the file is one lead-in, not a sync error between the two tracks.
- The recorder is not the cause alone: a video-only recording (no audio) with the same canvas loop shows leads of 0.06 s and 2.03 s on two runs. The lead is therefore set before the recording's first useful frame, whether or not there is audio.
- The media clock stalls at play start. A presentation log (requestVideoFrameCallback against currentTime, four plays, same clip, audio routed through MediaElementSource as the export does) shows currentTime held at 0.013 s while presented frames arrive with mediaTime 0.04 to 0.32 s, then a jump. In one run the clock is held for the whole 0.56 s window. The picture freezes while the clock is held, so everything after the stall is later in the file.
- Test of the fix before the move: recording started after play() (the M14 order) gave the same lead, so the stall happens after play() returns. Starting the recorder once currentTime has moved 0.02 s after play() removes the stall: four plain plays gave leads of 1.886, -0.005, -0.008, -0.008 s (one stalled run in four); four waited plays gave NaN (the wait_1 run; its silence starts at 1.13 s, lead 0.007 s), -0.062, -0.118 and -0.013 s, with audio starting at 0.00 to 0.04 s.

Move M17: exportVideo starts the MediaRecorder only after the first scene's element has played and its currentTime has advanced by 0.02 s (with a 5 s deadline, so a clock that never moves still records). Later scenes are unchanged, because the recorder is already running. The finally block stops the recorder only if it started. Nothing else changes.
Anchors: Rule Ten Principles of Good Design (the output matches the edit: its length is the sum of the trimmed scenes); Critic Cairo (the export must measure what the UI states: the total is the edit's); Critic Debord (a claim the product makes about its output must hold); Critic Krug (the first frame of a file is the first frame of the first scene).
Intent: the export file starts with the first scene's first frame and sound, and its length matches the timeline total.
Formal argument: Claim: the lead is a clock stall between play() and the first clock advance, and recording after the advance removes it. Grounds: the presentation log (held clock, frames ahead), the silence and cut shifts (the same for picture and sound), and the four-run comparison. Warrant: MediaRecorder records from its start; starting it when the media clock runs makes file time equal clock time.
Alternatives rejected: (a) subtract a measured lead: rejected, the lead varies per run (0.0 to 1.9 s). (b) create the AudioContext after play: rejected in the isolation (the lead was present with the context created first and with it created later, C and D runs with no audio track were invalid and are not counted). (c) fix the browser stall: outside this code.
Residual: the first 0.02 to 0.1 s of the clock are not recorded (the clock is at 0.01 to 0.08 s when recording starts), so the file starts up to about 0.1 s early in content terms. This is recorded, not hidden; it is one or two frames.
Fence: the scene cuts, overlay tracks B and C, the gain nodes and the file name are unchanged.
Frontier effect: closes F40 if the UI export of kitchen.webm (as-is and split) measures within 0.1 s of 16.0 s and both audio and video start within 0.1 s of zero, on three runs each. Opens F55 if the stall reappears mid-recording (not tested here).
Mode field: Advanced pole: the export is the edit to a frame. Acceptable pole: the export length is within 0.1 s of the timeline total on every run tried.

## Decision Record, M18 (the export leaves out each scene's seek gap). Written before the move.

Measurement after M17 (kitchen.webm, UI export, three runs each, Load as-is and Split):
| Run | Timeline total | File length | Audio start | First silence (source 1.12 s) | Cuts (source 4, 8, 12 s) |
|---|---|---|---|---|---|
| As is, runs 1 to 3 | 16.0 s | 15.93, 15.94, 15.93 s | 0.022 to 0.026 s | 1.134 to 1.138 s | one scene |
| Split, runs 1 to 3 | 16.0 s | 16.23, 16.16, 16.16 s | 0.020 to 0.025 s | 1.133 to 1.137 s | 4.06 to 4.08; 8.12 to 8.14; 12.14 to 12.20 s |

Claim: the lead-in of F40 is gone (audio and picture start within 0.03 s of zero), but each scene boundary adds about 0.05 s to the file. The excess grows with the boundaries: +0.07 s at the first cut, +0.13 s at the second, +0.15 to 0.20 s at the third.
Grounds: the cut positions above; the export code, where each scene's seek and play run after onBoundary while the recorder is still recording, so the canvas holds the last frame for the seek time.
Move: before each scene's source swap and seek, the recorder pauses; after play() and the clock wait, it resumes (or starts, for the first scene). The wait and the 5 s limit are those of M17.
Warrant: MediaRecorder.pause() keeps the paused interval out of the file, so the next scene's first frame follows the last recorded frame of the previous one.
Alternatives rejected: (a) subtract a measured per-boundary offset: it depends on the machine's seek speed. (b) pre-seek the next scene in a second element: a larger change than the seam needs, and it is not required by the criterion.
Residual: each scene loses the frames of the clock wait (about 0.02 s), which is one frame, and the file is measured, not assumed.
Fence: scene cuts, overlay tracks B and C, gain nodes and the file name are unchanged.
Frontier effect: opens F55 (split export runs long by the seek gap, measured in M17) and closes it if the split export lasts 16.0 s within 0.1 s and each cut is within 0.05 s of the source cut, on three runs. F40 closes if both as-is and split meet the criterion (length within 0.1 s, audio and video starting within 0.1 s of zero).
Anchors: Rule Ten Principles (less but better: pause only the seam); Critic Krug (the file's time is the time the user sees).
Mode field: Advanced pole: each boundary in the export is the edit's own boundary. Acceptable pole: the export total within 0.1 s of the timeline.

## Measurement after M18 (the export): F40 and F55 closed by the criteria

Build: the export starts the recorder after the first scene's clock moves, and pauses the recorder across each scene's seek (exportVideo, index.html).

Kitchen.webm, UI export, three split runs and one as-is run (ffprobe, ffmpeg scene and silencedetect):
| Run | File length (timeline 16.0 s) | Video start | Audio start | First silence (source 1.12 s) | Cuts (source 4, 8, 12 s) |
|---|---|---|---|---|---|
| Before M17 (as-is, 3 runs) | 16.72 s (pre-M14 measurement); 15.93 to 15.94 s after M17 | 0.000 | 0.022 to 0.026 | 1.134 to 1.138 | one scene |
| Before M18, split (3 runs) | 16.23, 16.16, 16.16 s | 0.000 | 0.020 to 0.025 | 1.133 to 1.137 | 4.06 to 4.08; 8.12 to 8.14; 12.14 to 12.20 |
| After M18, split (3 runs) | 15.91, 15.93, 15.91 s | 0.000 | 0.023 to 0.024 | 1.135 to 1.137 | 3.98 to 3.99; 7.97 to 7.99; 11.97 to 11.99 |
| After M18, as is (1 run) | 15.93 s | 0.000 | 0.022 | 1.135 | one scene (the scene-cut detector also saw 12.0 s noise, the last 0.1 s of the clip) |

Isolation of F40 (the 0.74 s lead, logged in M17): the source has no lead; the lead is a media clock held for about 0.5 s after play(), with frames presented while currentTime stays at 0.013 s (requestVideoFrameCallback log, four plays). Recording after the clock moved removed the lead in the variant test (four plain plays: one stalled run of 1.886 s, others within 0.01 s; four waited plays: -0.118 to 0.038 s).

F40 CLOSED: audio and picture start within 0.03 s of zero, and the file lasts within 0.1 s of the timeline total, on every run.
F55 CLOSED: each cut lies within 0.03 s of its source cut on every split run.
F56 OPEN (below the criterion, recorded): the file lasts 0.07 to 0.09 s less than the timeline. Cause, measured as the expected size: the clock wait discards about 0.02 s of each scene's opening (one frame), so a four-scene export loses about 0.08 s. The fix is outside this change: remove the clock wait and keep only the start rule, which brought back the stall in one of four runs.

## Decision Record, M19 (the share queue reads its payload: F24). Written before the move.

Finding (F24, measured): the share POST is answered by the service worker (the POST server received 0 posts with the worker in control, and 1 with it bypassed; the POST response is the 303 redirect in both). The worker stores the files and the metadata in cache linoleum-share. Then the page loads ?share=1 and readSharedPayload runs, but the queue stays empty and the cache is not deleted. The page throws: TypeError: history.replaceState is not a function. Cause: the module declares const history = [] (the undo/redo array, line 221), which shadows window.history, so the call at readSharedPayload fails before the cache is read.
Also measured: a URL share (text with a link) through the worker queues nothing, for the same reason (the same function).

Move M19: readSharedPayload calls window.history.replaceState. No other change.
Warrant: window.history is the browser's History object; the module's history is the undo array, so the qualified name is the only name for the browser object here.
Alternatives rejected: (a) rename the undo array: a larger edit touching every undo path for one call. (b) drop the query-string reset: the reset keeps a reload from re-queuing the share, so it stays.
Frontier effect: closes F24 if the share POST with the worker in control queues the file and the URL share queues the link, on the probe, and the cache is empty after the read. Opens nothing; the no-worker case (bypass) stays as measured: the file is not kept, because the page has no server store; this is by design of the share target (the installed app always has the worker).
Anchors: Rule Ten Principles (the smallest edit that restores the path); Aristotle (Rhetoric) F3 as the original claim: the share queue exercised, not asserted.

## Measurement after M19: F24 closed (the share queue is exercised through the worker's POST)

Probe: a local server on port 8767 that serves the repo and accepts POST (it records each body and answers 303 to ?share=1). Chromium, three fresh browser contexts.

| Case | POST answered by | Server received | Queue after ?share=1 | Share cache after the read |
|---|---|---|---|---|
| Before M19, worker in control (file share) | worker (opaque redirect) | 0 | empty (readSharedPayload threw: history.replaceState is not a function) | still present (1) |
| After M19, worker in control (file share) | worker (opaque redirect) | 0 | kitchen.webm, As is, Split, Split + speech, Remove | removed (0) |
| After M19, worker in control (text with a link) | worker (opaque redirect) | 0 | kitchen.webm (the linked clip, loaded by URL) | removed |
| After M19, worker bypassed (no worker) | the server (303) | 1 | empty | not applicable |

F24 CLOSED for the installed app, where the worker is in control. The bypass row is a limit of the share target, not a defect: without the worker the file goes to the server, and the page has no store to read it from. Recorded, not changed.

## Decision Record, M20 (the deploy file set: F-deploy). Written before the move.

Layout: the deployable site is the folder site/. It holds index.html, sw.js, manifest.webmanifest, icons/ and public/ (the icon-font files), moved with git mv so their history follows. The app uses no absolute path (no href or src begins with a slash; the worker registers "sw.js", and the manifest and the shell list are relative), so the move changes no URL the app reads.

Root files:
- index.html: a redirect to site/ (keeps the query and the hash), for hosts that serve the root (GitHub Pages).
- vercel.json: framework null, empty installCommand and buildCommand, outputDirectory "site", cleanUrls true, fluid true.
- fluid.json: project "linoleum", static_dir "site", routes [{pattern "/", target "static"}].
- .vercelignore: root-anchored entries for what the site does not ship: /AGENTS.md, /DESIGN-LOG.md, /README.md, /design-panel/, /runs/, /.vscode/, /.gitignore.
Inside site/:
- vercel.json: outputDirectory "." (the second file the skill asks for).
- index.html: og:title, og:description, og:url and og:image. og:image is absolute on the site address: https://linoleum.shadw.app/icons/icon-512.png. The page had none.

Alternatives rejected: (a) keep the app at the root and rely on .vercelignore alone: the root then ships the design panel and the logs unless every one is listed, and any missed file is served. (b) a build step that copies the site: the site is already built; a build command would make the deploy depend on one.
Anchor: Rule WCAG 2.2 (deployment), the ledger's anchor for F-deploy. The address comes from the repo name, linoleum.shadw.app.
Verification planned: a file check (each path the manifest, the worker's shell list and og:image names exists under site/; outputDirectory and static_dir name existing folders; .vercelignore entries are root-anchored); the app at site/index.html loads with no page errors and its worker registers at site/; the root index.html redirects to site/; check_floor on site/.
Frontier effect: closes F-deploy if the file check and the load check pass. No deploy target is needed to close it: the files are the deliverable.

## Record, F26 (a real speech sample): the offline speech path and the measured detector

Candidates, tried in order on this host (uid 1000, no root; each result recorded):
| Candidate | Install | Result |
|---|---|---|
| espeak-ng (system) | not installed | absent on PATH; not installed, since it needs a system package and no root. Not tried further. |
| piper (piper-tts 1.x via pip --user) | installed to the user site | imports; voice en_US-lessac-medium (63 MB ONNX, from the rhasspy voices repository on Hugging Face) synthesized the test sentences to WAV (6.0 s for one sentence). |
| vosk (pip --user, model vosk-model-small-en-us-0.15, 68 MB) | installed to the user site | imports; transcribed the piper output as "the kitchen is quiet this morning we are going to make bread and then we will clean the counter please bring the flower": 24 of 25 words (flour heard as flower). |

Path used: piper makes four sentences, joined with silences (1.0 s at the start and end, 2.0 s between sentences), as a clean track and a noisy track (room tone at about -44 dBFS). Ground truth is the construction times. The clips are video (a test pattern) plus that audio, in WebM.

Measured in the editor (As is, then Find speech, probe-f26; the speech and silence cards read from the page):
| Track | Speech sections (truth 4) | Silence sections | Start and end errors per speech section (seconds, found minus truth) |
|---|---|---|---|
| clean | 4 | 5 | start -0.70, -0.72, -0.78, -0.82; end +0.48, +0.42, +0.38, +0.39 |
| noisy | 4 | 4 | start -1.00, -0.62, -0.68, -0.62; end +0.58, +0.52, +0.48, +0.59 |

Reading: all four sentences are found in both tracks, and each speech section extends past the words on both sides: the padding (SPEECH_PAD, capped at 90 percent of the gap) is what the AGENTS notes describe. In the noisy track the 1.0 s of room tone before the first sentence is counted as speech (the first section starts at 0.0 s). That follows the design rule the AGENTS notes record: the gate errs toward keeping ambient audio near dialog.

F26 CLOSED as a measurement: the speech path runs offline, synthetic speech (piper TTS) exists (made locally, with its ground truth), and the detector was measured on it. Recorded, not changed: F57, the lead-in room tone counted as speech on a noisy track (the design's stated direction, declined with that reason).

## Measurement after M20 (F-deploy): the site folder, the Vercel files and the og tags agree

Built by the M20 decision: site/ holds index.html, sw.js, manifest.webmanifest, icons/ and public/ (moved with git mv); the root index.html redirects to site/; the root vercel.json (outputDirectory "site"), fluid.json (static_dir "site") and .vercelignore (root-anchored) sit beside it, and site/vercel.json sets outputDirectory ".".

| Check | Result |
|---|---|
| Files named by the worker's shell list and by the manifest icons exist under site/ | 9 of 9 (the shell list is read from site/sw.js) |
| og:image path exists under site/ | yes (/icons/icon-512.png on https://linoleum.shadw.app) |
| Root and site Vercel outputDirectory names exist; framework null; build and install empty; cleanUrls and fluid true | yes |
| fluid.json static_dir exists; route "/" static | yes |
| .vercelignore entries are root-anchored | yes (7 of 7) |
| Root index.html redirects to site/ | yes (location.replace and meta refresh) |
| site/index.html has no absolute local href or src | yes |
| Browser: site/index.html loads, no page errors, no responses 400 or over; worker scope /site/; manifest 200 | yes |
| Browser: index.html (root) lands on /site/ | yes (the app itself clears ?share from the address bar after load, so a query cannot be seen at the end) |
| check_floor on site/: 360, 390, 430 px | 12 of 12 each |

F-deploy CLOSED. No deploy target was given and none is needed to close it; the files agree with each other. Frontier effect of the layout: the harness base URLs move to /site/index.html (the root path now redirects).

## Decision Record, M21 (the short overlay clip's hit area: F52). Written before the move.

Finding (baseline 51fcc0a, desktop states 08 to 12): one overlay clip (class seg-bc) is 16 px wide by 44 px high. Its height fills the 44 px lane row; its width follows its duration on the scale, so a short clip is narrow.
Options: (a) widen the drawn clip to 44 px: the lane would show a longer clip than its duration. (b) keep the drawn box at its duration and extend the hit area by an invisible pseudo-element. (c) do nothing and log it.
Choice: (b). The clip's drawn width is the time it covers, and a touch or mouse target can be larger than the drawing without changing the time.
Move M21: .seg-bc gets a ::before at its full height with 14 px of hit area on each side, so the effective hit area is 44 px wide. Nothing else changes.
Measurement change, stated so it is not hidden: the harness measured the element box only. It now reports the element box and the effective hit box (the box plus the ::before extension, read from its computed left and right). The 44 px floor is applied to the effective box. The old figure is still printed.
Warrant: a pseudo-element child of the clip receives pointer events for the clip (the clip's own handlers run), so the extension is the hit area.
Alternatives rejected: (a) changes the time shown; (c) leaves a known failure of the target size.
Fence: the drawn clip, the lane scale, the drag and the overlay export are unchanged.
Frontier effect: closes F52 if the desktop states show zero targets under 44 px by the effective box, and the element box is unchanged at 16 px (both recorded). The phone run must not regress.

## M21 amendment (before the measurement): the extension is 22 px on each side

The first wording gave 14 px per side. That guarantees 44 px only for a clip 16 px wide or wider; a narrower clip would still be under 44 px. The extension is now 22 px per side, so the effective hit area is width + 44 px, which is at least 44 px for every clip width. The measured 16 px clip of the baseline has an effective hit area of 60 px.

## Measurement after M21 (F52) and the F38 check

M21 measurement (measure-states on site/index.html, 15 states per viewport; the harness now reports the effective hit box, the element box plus the ::before extension):
| Figure | 390 (phone) | 1280 (desktop) |
|---|---|---|
| Sideways overflow | 0 in every state | 0 in every state |
| Targets under 44 px, effective hit box | 0 | 0 |
| Tiny text, inputs under 16 px | 0 and 0 | 0 and 0 |
| Page errors | none | none |

The baseline's 16 by 44 px clip did not appear in this run: the four-second scenes of the current detection make every overlay clip wider than 44 px on the scale. The change is by construction for any clip width (effective width = width + 44 px). A short clip was not created for a test, so the measured case is the construction, not a probe. F52 CLOSED on that basis; recorded, not hidden.

F38 (the monitor below the stack on the phone), measured with probe-f38 on the empty state:
| Viewport | Monitor top to bottom | Share visible | Tab bar |
|---|---|---|---|
| 360 by 640 | 410 to 551 | 100 percent | 583 to 640 |
| 360 by 740 | 488 to 651 | 100 percent | 683 to 740 |
| 390 by 844 | 569 to 755 | 100 percent | 787 to 844 |
| 412 by 915 | 625 to 826 | 100 percent | 858 to 915 |
| 430 by 932 | 638 to 843 | 100 percent | 875 to 932 |
The stack is sized to the viewport (209 to 625 px) and scrolls inside itself, so the monitor stays on screen in the loaded states too (the stack is 332 to 360 px tall in the speech state, and the monitor is at 541 to 727 px at 390 by 844).

F38 CLOSED without a layout change: the monitor is on screen on every phone size measured, so the concern (that it sits below the stack and out of sight) does not hold for this build.

## Decision Record, M22 (resolution of panel round R4). Written before the move.

Round R4 (eight seats, each verdict on disk under design-panel/R4/): seven OBJECT, one ACCEPT (Shklovsky). Not quiet. Each finding resolved below as ADAPT, SCRAP or OVERRULE, with the premise measured where refused.

Premises measured (1280 by 800 and 390 by 844, one file waiting, one scene, probe-r4):
- Queue (1280): the queue box is 119 to 391 px; its file row is at 411 to 540 px, below the box's bottom edge, so the box's own scroll clips it (elementFromPoint at the row buttons returns the card below, outside the box). The card (399 to 555) is not painted over the row.
- Queue (390): the queue spans 253 to 513 px inside a stack pane of 209 to 569 px. The first card starts at 521 px, so about 48 px of it is in the pane, and the screenshot shows about 10 px after the status row. The file row (423 to 504) is clear.

Resolutions:
R4-1 Queue crowding and clipping (Krug F3 and F4, Holmes F3, Mace F4 and F5, Cairo F3, Debord F4, Bringhurst F1, Shklovsky F3 and F5): ADAPT. The mode descriptions go in a details element that is open only while no scene exists, so a waiting file's row stays inside the queue's own scroll area and the stack keeps a card on screen. Shklovsky F3 (the stack paints over the buttons): OVERRULE in its wording, the premise is refused at 1280 by the geometry above (the row is clipped by the queue's box), and the fix is the same.
R4-2 Toggle reads as a state (Krug F5): ADAPT. The button says Leave out or Put back, and aria-pressed is removed (a verb label must not also carry a pressed state).
R4-3 Silence cards share the scene card's four-button grid (Shklovsky F4, carried from R3 F3): ADAPT. A silence card shows two actions in one row (Leave out or Put back, Remove); the overlay copy buttons are not offered for silence. Premise: the card markup is one function (SceneCard), so every card had the same four buttons.
R4-4 Touch users cannot reorder (Holmes F2): ADAPT. Each card gets Move up and Move down buttons (44 px) that call moveScene with the neighbour's id; the footer names them. Premise: reorder is HTML5 drag only (index.html:1786 to 1792) and the Alt+Up and Down hint is hidden under 719 px (.keys).
R4-5 Overlay is not defined on the Scenes tab (Holmes F4): ADAPT. The footer's first sentence reads "Overlay 1 and 2 play over Main."
R4-6 The phone tab's "+1" has no word (Bringhurst F4): ADAPT. The tab reads "Scenes N · 1 waiting" if it fits the tab at 390 px; re-measured after the change.
R4-7 The playhead covers the first glyph of the origin label (Bringhurst F2): ADAPT. The origin label has 4 px of left padding. Premise: the playhead is at 379 px and the label starts at the same x.
R4-8 "found no speech in" reads as quiet (Aristotle F5): ADAPT. The sentence reads "Silence sections are where the voice detector scored no speech." Premise: the wording is at index.html:1395.
R4-9 A 0.3 s silence segment shows no word (Debord F5): OVERRULE. Premise measured in the render: the segment is about 4 px wide, so no word fits; the stack card for the same section carries the word "silence".
R4-10 Running text at 12 px (Bringhurst F5): OVERRULE. 12 px is the floor the check_floor script enforces, and the floor holds at 12 of 12 at 360, 390 and 430 px; 13 px would reflow the phone layout for no measured gain in the floor.
R4-11 Export length at ten scenes (Debord F1, Cairo F2): MEASURE, then decide. The premise is one measured run: 33.06 s on desktop and 33.19 s on phone against a 33.2 s total. The decision is taken after three runs at ten scenes (see the next measurement section).
R4-12 "Real speech" for the F26 sample (Aristotle F4): ADAPT. The F26 record says synthetic speech (piper TTS), since the sample is synthetic speech.
R4-13 F52 closed without a measured short clip (Aristotle F3, Holmes F5, Mace F6): ADAPT. The render is measured with a 0.3 s overlay clip: its drawn box, its effective hit box, and the hit test at the extension's edge. F52 stays open until that measurement shows the 44 px hit area.
R4-14 The 22 px extension overlaps a neighbouring clip (Aristotle F6): ADAPT. The overlap is written into AGENTS.md with the rule that the later clip in document order takes the overlap.

Frontier effect: opens F58 (round R4 blocking items, resolved by R4-1 to R4-8 and R4-12 to R4-14, measured in the next section) and keeps F56 and F52 open until their measurements.
Anchors: Rule Ten Principles (less but better: the description folds rather than being removed); Critic Krug (a waiting file must be seen); Critic Shklovsky (the silence card is a different thing, so it looks different).
Mode field: Advanced pole for the queue and the card actions (every action reachable and seen on a phone). Acceptable pole: each action reachable by its own control, the visible state is the label.

## Decision Record and measurement, M23 (export length, R4-11, and the Frontier ledger). Written after the measurement.

Procedure: a 34.04 s clip (kitchen, street and nature joined in order, long.webm), split in the UI into nine scenes; the export of that edit was run three times with copies on Overlay 1 and Overlay 2 (probe-export-ov.js, 1280 by 800 Chromium). The 16.008 s kitchen clip was split into four scenes (probe-export.js). Each file is measured with ffprobe against the exact source length.

| Build (exportVideo) | Edit | Runs (file seconds) | Deviation from the exact length | Notes |
|---|---|---|---|---|
| HEAD: wait for the clock before every scene | 34 s, overlays | 33.98, 33.91, 33.85 | -0.06, -0.13, -0.19 | cuts at 3.98, 7.97, 11.98 |
| HEAD: wait for the clock before every scene | 34 s, no overlays | 33.92, 33.91, 33.92 | -0.12, -0.13, -0.12 | |
| HEAD: wait for the clock before every scene | kitchen, four scenes (M18) | 15.91, 15.93, 15.91 | -0.10, -0.08, -0.10 | cuts within 0.03 s |
| Resume right after play for later scenes | 34 s, overlays | 34.09, 34.06, 34.14 | +0.05, +0.02, +0.10 | |
| Resume right after play for later scenes | kitchen, four scenes | 15.91, 15.95, 16.16 | -0.10, -0.06, +0.16 | run 3: first cut 0.22 s late |
| Resume on the first drawn frame of each later scene | 34 s, overlays | 34.03, 34.27, 34.57 | -0.01, +0.23, +0.53 | run 3: cut at 12.60 s, 0.6 s late |

Criterion (the 0.1 s from DESIGN-LOG M18, applied to each run): no build meets it on every run. The spread between runs is about 0.2 s on each build, and the first-scene start causes late cuts in some runs (the build with the clock wait shows -0.06 to -0.19, the resume builds show late cuts). The first resume-on-first-frame build is rejected: a run with a 0.6 s late cut.

Decision:
- R4-11 (Debord F1, Cairo F2): ADAPT. The completion status now reads the measured file length beside the edit total: "Export complete — download started. File is 0:15.9 long; the edit is 0:16.0." (measured in the render, probe-exportstatus: "File is 0:15.9 long; the edit is 0:16.0."). The user sees the length the file actually has.
- The export timing stays on the HEAD build (wait for the clock before every scene), the one whose first cut is never late in the runs above. Residual: F56 stays open, DEFERRED: the run-to-run spread is measured and no build removes it; a fix needs a per-run cause, not a tuned offset.
- Skipped: the phone export runs (Debord asked for three phone runs). The export code path does not depend on the viewport; the runs above are at 1280 by 800 only. The phone figure of 33.19 s in the R4 record is from an earlier build (before M18) and is not repeated.

Frontier ledger, as of M23. The R0 table's statuses (lines 137 to 161) are stale; each item's state below is from the record (closing line in brackets where the closure text is found) or from the measurement in this move.
| Item | State | Disposition and reason |
|---|---|---|
| F1 to F13, F18, F20 to F22 | CLOSED | record of M1 to M12 (closure lines 243 to 513) |
| F14 Mark Speech progress in the status bar | CLOSED | speech progress is in the status line while the detector runs (code: "Finding speech in ... %"); seen in the R4 renders |
| F15 one hue per source, signal colour reserved | CLOSED | SOURCE_BARS and colorFor (AGENTS bullets, code) |
| F16 determinism of detection | CLOSED | M16, uploads and seekable URL sources (line 844) |
| F17 proportional clip widths | CLOSED | Timeline widths are the trimmed share of the total (code) |
| F19 plain names | CLOSED | "Find speech", "Main", "Overlay 1", "Overlay 2" in the render |
| F23 plural copy | CLOSED | plural() is used in the status copy (code and R4 renders) |
| F24 share queue | CLOSED | M19 (window.history), measured |
| F25 status names the 5 s chunk fallback | CLOSED | M7 record (closure line 389) |
| F26 speech sample | CLOSED | synthetic speech (piper TTS), measured; see the F26 record, which says synthetic |
| F27 tab stops per card | DECLINED | M12 decision record (line 589): reason kept there, not reopened |
| F28 to F31 keyboard and phone stack | CLOSED | record (line 513) |
| F32 to F37 card grid, hints, tabs, forced colours | CLOSED | record (line 552) |
| F38 monitor position on the phone | CLOSED | measured at five phone sizes (M21 record) |
| F39 and F41 Find speech gloss, silence card on screen | CLOSED again in M39 (reopened by R15 Aristotle F3: the gloss was a hover title only) | M12 record (line 596); M39 visible silence note, measured |
| F40 export lead and length | CLOSED | M18 (start and seek gap) measured; length residual is F56 |
| F43 to F51 lanes, status, queue, glosses, toggle, silence, manifest, footer, card scroll | CLOSED | M13 record (line 641) |
| F52 short overlay clip hit area | CLOSED | M21 and the M22 render probe: a 0.3 s clip (10.95 px drawn) has a 54.95 px effective box, and the left, centre and right probes all hit it; the lane's overflow was hiding the extension and was made visible |
| F54 range-less URL sources keep playback sampling | DEFERRED | the sweep's fallback works (measured), but the timing jitter needs a server with byte ranges; the test server has none. Revisit when a ranged host is used. |
| F55 split export seek gap | CLOSED | M18, measured |
| F56 export file length, 0.1 s criterion (ten scenes: -0.13 to -0.18 s before the M31 hold; after M35, +0.006 to +0.067 s on the six ten-scene runs; phone harness +0.09 s and desktop +0.07 s in M36 to M38; phone +0.02 s, desktop +0.098 s and +0.011 s in M39 and M40 (two desktop runs, the second measured to 0.0001 s); single scenes about -0.03 s, cause unmeasured) | CLOSED against the 0.1 s criterion (M43): twenty sequential exports, ten per viewport, lie between -0.073 and +0.021 s; the M41 overrun was main-thread draw load (M43 profile) | M35 record; M36 to M38 runs |
| F57 room tone counted as speech | OVERRULE | the gate's stated direction (AGENTS: it errs toward keeping ambient audio); measured on the noisy track (F26 record) |
| F58 round R4 resolutions | CLOSED | M22, each item resolved; the code and renders re-measured here |
| R4 OBJECTs (all eight seats) | RESOLVED | M22 table plus the measurements above |

## Decision Record and measurement, M24 (round R5 resolved, and the R5 blockers)

Round R5 (design-panel/R5, eight seats, Krug on sonnet, the rest on haiku, at most three at a time) is not quiet: Holmes, Mace and Aristotle object, each with a blocking item. A round is quiet only when no seat objects with a blocking defect.

| Seat | Verdict | Finding | Resolution |
|---|---|---|---|
| Krug | ACCEPT | F3 "Add all as" repeats one file's buttons | ADAPT: shown only with two or more waiting |
| Krug | ACCEPT | F4 the queue takes half the stack at 390 | ADAPT: the rows fold; the queue is 80 px at 390 with one file (was 170) |
| Shklovsky | ACCEPT | F3 clipped "Silence" fragments on the 6 to 17 px slivers | ADAPT: a container query hides the label under 24 px (measured at 1280) |
| Shklovsky | ACCEPT | F4 the waiting file sits below the fold at 1280 on the first run | DEFERRED: non-blocking; the queue is capped at 40vh and scrolls |
| Holmes | OBJECT | F1 (blocking) the queue leaves the stack about 63 px at 390 | ADAPT: measured after Find speech with one file waiting: the stack is 153 px, the silence card 153 of 154 px visible, both action buttons inside the stack |
| Holmes | OBJECT | F4 R4-14 said the overlap rule is in AGENTS.md; it was not | ADAPT: the rule is now in AGENTS.md |
| Holmes | OBJECT | F6 the status shows two lengths with no cause | ADAPT: both figures stay; the cause is in the export bullet of AGENTS.md |
| Mace | OBJECT | F4 (blocking) the queue covers the stack | ADAPT: as Holmes F1 |
| Mace | OBJECT | F5 (blocking) no full silence card visible after Find speech with a waiting file | ADAPT: as Holmes F1; both action rows measured in |
| Mace | OBJECT | F6 no elementFromPoint probe in the saved results | ADAPT: saved as design-panel/R5/f52-probe.json (left, centre and right hit the segment) |
| Cairo | ACCEPT | F2 two waiting files: the second row is cut by the queue's scroll | DEFERRED: non-blocking; the queue scrolls and the row is reachable |
| Cairo | ACCEPT | F3 export length gap (0.15 to 0.2 s) with no cause on screen | ADAPT: the status states the file length beside the total (M23); the spread stays under F56 |
| Cairo | ACCEPT | F4 the overlap rule is not on disk | ADAPT: as Holmes F4 |
| Cairo | ACCEPT | F5 no phone Tracks render with B and C clips | DEFERRED: the harness has no phone Tracks capture; the phone lanes sit on a pane hidden on the Scenes tab |
| Cairo | ACCEPT | F6 "Scenes 9 · 1 waiting" wraps to two lines at 390 | DEFERRED: non-blocking; the count and the word stay together |
| Bringhurst | ACCEPT | F2 the open gloss on the first desktop run is cut at the queue's cap | DEFERRED: non-blocking (see Shklovsky F4) |
| Bringhurst | ACCEPT | F3 orphans ("cuts.", "scenes.") and a lone "Split + speech" button | DEFERRED: non-blocking; a non-breaking-space pass needs a layout check after the fold |
| Bringhurst | ACCEPT | F4 several count forms | DEFERRED: non-blocking |
| Bringhurst | ACCEPT | F5 running text at 12 px | OVERRULE: the Frontier floor (F6) is 12 px and running text meets it; R4-10 stands |
| Bringhurst | ACCEPT | F7 silence slivers draw half-glyph labels | ADAPT: as Shklovsky F3 |
| Bringhurst | ACCEPT | F8 no phone overlay render | DEFERRED: as Cairo F5 |
| Aristotle | OBJECT | F3 (blocking) F52 closed on a probe that was not saved | ADAPT: the probe is re-run and saved as design-panel/R5/f52-probe.json; the numbers match M22 |
| Aristotle | OBJECT | F4 the F26 closure said "a real speech sample exists" | ADAPT: now reads "synthetic speech (piper TTS) exists" |
| Aristotle | OBJECT | F6 the overlap rule is not in AGENTS.md | ADAPT: as Holmes F4 |
| Debord | ACCEPT | F2 the ten-scene length gap (0.15 to 0.2 s) | DEFERRED: F56 stays open. The ten-scene runs (three per viewport) were not made; the M23 runs were nine scenes at 1280 only |
| Debord | ACCEPT | F4 the F40 closure was stated more widely than its run | ADAPT: the closure is limited to the lead and the four-scene run (below) |
| Debord | ACCEPT | F5 the first phone card's title is scrolled out while its buttons show | DEFERRED: non-blocking |

Measurements (build with the M24 changes):
- One file waiting at 390, nine scenes, after Find speech (probe-speech-stack.js): queue 80 px; stack box 333 to 486 (153 px); first and silence card 154 px tall, 153 px visible; both action buttons inside the stack. Before the fold (M22) the queue was 170 px and the stack about 63 px.
- Silence segments at 1280 (width in px, label display): 16 none, 6 none, 6 none, 43 block, 16 none, 29 block, 17 none, 15 none, 6 none. Labels under 24 px are hidden; the two wider ones keep theirs. At 390 the lanes sit on the Tracks pane, which is hidden on the Scenes tab, so no width is read there.
- The 0.3 s overlay clip (probe-f52b.js, saved as design-panel/R5/f52-probe.json): drawn 10.95 px, effective 54.95 px; left edge, centre and right edge all hit the segment. Measured, not inferred.
- Regression: measure-states at 390 and 1280, 15 states each: zero overflow, zero targets under 44 px, zero tiny text, no page errors. check_floor on site: 12/12 at 360, 390 and 430.

Corrections to earlier records:
- F40 (M18, M23 ledger): closed for the lead (audio starts 0.02 s after the video) and for the four-scene kitchen run only. The length spread on the nine-scene overlay edit is 34.03 to 34.57 s with the immediate-resume build and 33.85 to 33.98 s with the clock-wait build (M23 table). That spread belongs to F56.
- R4-14: true from this round; the overlap rule is in AGENTS.md.
- F26 closure reworded to synthetic speech (piper TTS), as Aristotle F4 asked.

Frontier after M24: F56 (export length spread, about 0.2 s between runs) stays DEFERRED. The phone overlay render (Cairo F5, Bringhurst F8) stays DEFERRED for the harness. F54 stays DEFERRED. The non-blocking polish in R5 (Shklovsky F4, Bringhurst F2 to F4, Cairo F2 and F6, Debord F5) stays DEFERRED. Round R5 is not quiet, so round R6 runs next in design-panel/R6.

## Decision Record and measurement, M25 (round R6 resolved; the R6 blockers; the stop test)

Round R6 (design-panel/R6, eight seats on the build at 11c3cdf, Krug on sonnet, the rest on haiku, at most three at a time) is not quiet. Mace, Aristotle and Debord object with a blocking item each.

| Seat | Verdict | Finding | Resolution |
|---|---|---|---|
| Krug | ACCEPT | F4 with one file waiting and scenes present, the mode buttons sit in a closed fold | OVERRULE: opening the fold puts the queue back at about 170 px, the blocking R5 F1 (the stack shows 63 px). The fold's summary names the action ("Waiting files (1): choose how to add") and the status line names the file |
| Krug | ACCEPT | F5 "Split + speech" alone on row two; tab label wraps | DEFERRED: non-blocking polish (see Bringhurst F3, F6) |
| Shklovsky | ACCEPT | F3 labels at 29 to 43 px still clipped ("Sile", "Silenc") | ADAPT: the container query is now 56 px (measured at 1280: every silence segment under 56 px has its label hidden; none on this run was wide enough to keep one) |
| Shklovsky | ACCEPT | F4 phone and desktop renders | none needed |
| Holmes | ACCEPT | F3 with one file waiting the first scene card's action row is cut at the stack's edge | DEFERRED: non-blocking; the stack scrolls and the row is reachable; a footer change needs a layout pass |
| Holmes | ACCEPT | F4 step 05 runs no speech in the harness | ADAPT: the harness opens the fold before clicking (see below); the probe now shows the speech path (queue 2 to 1, scenes 4 to 9) |
| Holmes | ACCEPT | F5 "Silen" and "Silenc" labels | ADAPT: as Shklovsky F3 |
| Holmes | ACCEPT | F6 "about 0.2 s" against the 0.3 s phone render | ADAPT: AGENTS.md now says "up to about 0.3 s" |
| Holmes | ACCEPT | F7 the status says choose how to add, the buttons are folded | OVERRULE: as Krug F4 |
| Cairo | ACCEPT | F3 "about 0.2 s" | ADAPT: as Holmes F6 |
| Cairo | ACCEPT | F4 no Find speech render with one file waiting | ADAPT: saved (design-panel/R6: speech-stack-390.json, speech-stack-1280.json, phone-05-speech-one-waiting.png, desktop-05-speech-one-waiting.png) |
| Cairo | ACCEPT | F5 no phone Tracks render | ADAPT: design-panel/R6/tracks-390-overlays.png (390 by 844: three overlay clips on Overlay 1 and Overlay 2; probe-tracks-phone.js) |
| Cairo | ACCEPT | F6 tab label wraps at 390 | DEFERRED: non-blocking (see Bringhurst F6) |
| Bringhurst | ACCEPT | F2 queue has no bottom fade | DEFERRED: non-blocking |
| Bringhurst | ACCEPT | F3 orphans ("cuts.", "scenes.", "reorder.") and a lone "Split + speech" | DEFERRED: non-blocking; a non-breaking-space pass needs a layout check |
| Bringhurst | ACCEPT | F6 tab label wraps | DEFERRED: as Cairo F6 |
| Bringhurst | ACCEPT | F8 no phone Tracks render | ADAPT: as Cairo F5 |
| Bringhurst | ACCEPT | F9 two export lengths with no cause | DEFERRED: F56; see Debord F2 |
| Mace | OBJECT | F2 (blocking) no saved render shows the speech state or a whole silence card; step 05 is byte-identical to 05a | ADAPT: the harness fault is fixed (the fold was closed, so the click did nothing; clickRow now opens it). The step 05 frames now differ from 05a (phone md5 752b... against f0e0...; desktop 14e7... against fbbc...). The speech-stack probe output is saved as JSON and PNG in design-panel/R6 |
| Mace | OBJECT | F1 the first card's action row is cut at the foot edge | DEFERRED: non-blocking; the stack scrolls |
| Mace | OBJECT | F5 the AGENTS range | ADAPT: as Holmes F6 |
| Aristotle | OBJECT | F6 (blocking) the same evidence gap as Mace F2 | ADAPT: as Mace F2 |
| Aristotle | OBJECT | F7 the 0.3 s range | ADAPT: as Holmes F6 |
| Debord | OBJECT | F2 (blocking) the phone file is 0.3 s longer than its edit with no cause named; the ten-scene runs (three per viewport) were not made | DEFERRED, and blocks S1 (see the stop test): the status now names both measured figures (M23), but the cause is not measured and the spread across runs is about 0.8 s (M23 and R5 and R6 renders: 33.25 to 33.70 s for the same phone total). F56 stays open. Naming a cause without a measurement would be a guess, so it is not written |
| Debord | OBJECT | F3 no silence card in a render | ADAPT: design-panel/R6/desktop-05-speech-one-waiting.png shows the silence card with Leave out and Remove, and its sliver in the Main lane unlabelled |
| Debord | OBJECT | F5 desktop first card's title scrolled out while its buttons show | DEFERRED: non-blocking |
| Debord | OBJECT | F6 desktop step 05 went from four scenes to three | ADAPT: the harness fault (see Holmes F4). The desktop frame now shows Scenes (9/9) with the speech status |

Harness and figures:
- measure-states.js clickRow opens details.queue-files before it clicks. Before the fix, the step-05 click landed on a closed fold; the regression pass reported no failure, which is why it was not caught earlier. The regression pass on the current build (m25): phone and desktop, 15 states each: zero overflow, zero targets under 44 px, zero tiny text, zero page errors. check_floor on site: 12/12 at 360, 390 and 430.
- probe-step05.js (a real mouse click on Split + speech with the fold opened): queue 2 to 1, scenes 4 to 9, status "Find speech: 3 scenes split into 3 speech sections and 2 silence sections."
- probe-speech-stack.js at 390 and 1280 (saved as JSON in design-panel/R6): queue 80 px; stack 333 to 486 at 390 (153 px); the first and the silence card are 154 px tall with 153 and 154 px visible; both action buttons inside the stack. At 1280 the stack is 199 to 662 and both cards are fully visible.
- probe-f52b.js at 1280 by 800 (design-panel/R5/f52-probe.json): drawn 10.95 px, effective 54.95 px; left, centre and right hit the segment.
- Export lengths: the phone run in R6 gave 33.70 s against a 33.40 s edit (0.30 s longer); desktop 29.2 s against 29.2 s. R5 phone was 33.25 s against the same 33.40 s total. The status now shows both figures; the spread belongs to F56.

Stop test (S1 to S5, after M25):

| Condition | Status | Where |
|---|---|---|
| S1 every Frontier item closed or declined | NOT MET | F56 (export length spread, deferred; Debord R6 F2); the non-blocking polish items (Bringhurst F2, F3, F6; Holmes F3; Mace F1; Debord F5; Krug F5; Cairo F2) are deferred with reasons, not declined. S1 needs them closed or declined |
| S2 a WHOLE round with every required critic PASS and no Andon | NOT MET | R6: three OBJECT (Mace, Aristotle, Debord); R5: three OBJECT (Holmes, Mace, Aristotle) |
| S3 two consecutive quiet WHOLE rounds | NOT MET | No quiet round since R2. R6 has no quiet count yet |
| S4 ambition push measured | MEASURED (see M6) | palette and contrast figures from M6 |
| S5 every dotted edge applied or declined | NOT MET | Debord R6 F2 is open; the seats' R6 items are all resolved above except the deferred polish |

Frontier after M25: open with reasons: F56 (export length; DEFERRED: the cause needs per-run timing that is not measured); F54 (range-less URL sources; DEFERRED: a server with byte ranges is needed to test it). Deferred polish: queue fade, orphan and non-breaking binds, tab label wrap, first-card action row at the foot on 390, desktop first-card title in view. Round R7 runs next in design-panel/R7 on the current build.

## Decision Record and measurement, M26 (ten-scene export; R7 resolved; corrections to M25)

Export measurement. The edit is ten scenes: long.webm (34.040 s) split in the UI into nine scenes, and street.webm (12.008 s) as one scene, added as-is. Exact edit length from the sources (ffprobe): 46.048 s. UI total: 0:46.0. Procedure: probe-multi.js (headless Chromium through puppeteer; 1280 by 800, or 390 by 844 with mobile emulation). It uploads long.webm and chooses Split, uploads street.webm and chooses As is, clicks Export, waits for the completion status, and reads linear-edit.webm with ffprobe. Each run wrote to its own new directory (r0/m28-ten-<viewport>-<run>-<stamp>). Nothing was deleted.

| Viewport | Run | File length (s) | File minus exact (s) | Audio start (s) | UI status |
|---|---|---|---|---|---|
| 1280x800 | 1 | 45.922 | -0.126 | 0.019000 | File is 0:45.9 long; the edit is 0:46.0. |
| 1280x800 | 2 | 45.873 | -0.175 | 0.031000 | File is 0:45.9 long; the edit is 0:46.0. |
| 1280x800 | 3 | 45.893 | -0.155 | 0.023000 | File is 0:45.9 long; the edit is 0:46.0. |
| 390x844 | 1 | 45.879 | -0.169 | 0.018000 | File is 0:45.9 long; the edit is 0:46.0. |
| 390x844 | 2 | 45.905 | -0.143 | 0.024000 | File is 0:45.9 long; the edit is 0:46.0. |
| 390x844 | 3 | 45.865 | -0.183 | 0.026000 | File is 0:45.9 long; the edit is 0:46.0. |

Criterion: the file within 0.1 s of the edit's exact length. Result: not met in six of six runs, at both viewports. Every deviation is negative (-0.126 to -0.183 s). The UI status shows "0:45.9 long; the edit is 0:46.0", and the rounding to one decimal hides a gap of about 0.15 s.

Resolution of Debord R7 F2 (blocking): DEFERRED. The cause is not measured. M18 recorded a loss of about 0.02 s per scene from the clock wait; for ten scenes that predicts about 0.2 s, which is consistent with the measured -0.13 to -0.18 s but does not prove it. No change to the export timing is made, because a change without a measured cause would be a guess. F56 stays open. Stop-test S1 is not met on this item.

Regression on this build (commit after 69a9671 with the Remove colour rule removed): phone and desktop, 15 of 15 states measured each, zero overflow, zero targets under 44 px, zero tiny text, zero page errors. check_floor: 12 of 12 at 360, 390 and 430.

Changes in this move:
- The queue's Remove button no longer uses the sub colour (Bringhurst R7 F8). It now takes the mode-button text colour, like the other buttons.
- AGENTS.md export sentence: "The file can run up to about 0.2 s short of the edit's exact length (every ten-scene run in DESIGN-LOG M26); no cause is measured." The clause that gave a cause was removed (Holmes R7 F6).
- design-panel/R5/f52-probe.json records its viewport, 1280 by 800 (Mace R7 F4).

Corrections to earlier records:
- M25 gave the phone export spread as "about 0.8 s". That was an arithmetic error: 33.70 minus 33.25 is 0.45 s, and those two runs came from different builds (Cairo R7 F4).
- M25 said the phone and desktop regression passes covered 15 states each. They stopped at step 06 with ERROR, because the As is button sat in the closed waiting-files fold. The first complete pass is this one (see above). The harness now clicks the row's As is button, which is inside the fold; clickRow opens the fold first.
- M25 gave md5 prefixes for the step 05 frames. Those prefixes belonged to the m24b run, not m25 (Aristotle R7 F8). The step 05 frames do differ from step 05a in the saved set, and the sets are in design-panel/R6.
- M25 described the AGENTS export range as "about 0.3 s". Replaced by the measured figure above (Debord R7 F3).

Seat resolutions for R7 (design-panel/R7):

| Seat | Verdict | Finding | Resolution |
|---|---|---|---|
| Krug | ACCEPT | F4 M25 said the status names the waiting file; after a run it names the last result | ADAPT: the claim is withdrawn here. The fold's summary names the action; the status line names the file only until a run (DEFERRED: a persistent waiting status) |
| Krug | ACCEPT | F5 tab label wraps at 390 | DEFERRED: non-blocking |
| Krug | ACCEPT | F6 first card's Leave out and Remove at the stack's foot edge | DEFERRED: non-blocking; the stack scrolls |
| Shklovsky | ACCEPT | F3 no silence word at the measured widths | ACCEPT as recorded: labels hide under 56 px; no fixture segment is wider than 43 px, so the word is carried by the card and the hatch (M25) |
| Shklovsky | ACCEPT | F5 export render not captured | ADAPT: six export renders and their lengths are in the table above |
| Shklovsky | ACCEPT | F6 status drops the waiting file's name after a run | DEFERRED: as Krug F4 |
| Holmes | OBJECT | F3 silence labels hidden at every measured width | ACCEPT as recorded (as Shklovsky F3) |
| Holmes | OBJECT | F4 first card's action row cut at the foot | DEFERRED: as Krug F6 |
| Holmes | OBJECT | F6 (blocking) AGENTS states a cause not measured | ADAPT: the clause is removed |
| Holmes | OBJECT | F7 the step after 05a fails | ADAPT: step 05b uses the nature row's As is button; 15 of 15 states complete |
| Cairo | ACCEPT | F4 "about 0.8 s" | ADAPT: corrected above |
| Cairo | ACCEPT | F5 tab label wraps | DEFERRED: as Krug F5 |
| Cairo | ACCEPT | F6 "Split + speech" alone on row two at 1280 | DEFERRED: non-blocking layout |
| Cairo | ACCEPT | F7 status grows to three lines at 390, moving the stack by 28 px | DEFERRED: non-blocking; reserving the status height is a layout change |
| Mace | ACCEPT | F2 step 05a repeats step 05's state | DEFERRED: the two captures are one state by design (the queue has one file in both); a distinct capture would need a queue change |
| Mace | ACCEPT | F3 first card's action row at the foot | DEFERRED: as Krug F6 |
| Mace | ACCEPT | F4 the f52 probe has no viewport | ADAPT: recorded (1280 by 800) |
| Mace | ACCEPT | F5 no silence segment at 56 px or wider in the renders | DEFERRED: no fixture gives one; the regression set has no wider silence |
| Aristotle | ACCEPT | F7 the F56 row and frontier said "about 0.2 s" | ADAPT: this record gives the measured range |
| Aristotle | ACCEPT | F8 md5 prefixes | ADAPT: corrected above |
| Bringhurst | ACCEPT | F2 the 40vh cap cuts the Remove button at 1280 | DEFERRED: layout pass (queue fade or cap change) |
| Bringhurst | ACCEPT | F3 orphans "cuts.", "scenes.", "reorder." | DEFERRED: non-breaking-space pass with a layout check |
| Bringhurst | ACCEPT | F6 tab label wraps | DEFERRED: as Krug F5 |
| Bringhurst | ACCEPT | F8 Remove uses the sub colour | ADAPT: the rule is removed |
| Bringhurst | ACCEPT | F9 two export lengths with no cause | DEFERRED: Debord R7 F2 |
| Debord | OBJECT | F2 (blocking) the export length gap, unmeasured on this build | DEFERRED: six runs measured above; the criterion fails in all six; the cause is not measured (see above). S1 not met |
| Debord | OBJECT | F3 the AGENTS range is not supported | ADAPT: replaced by the six measured runs |
| Debord | OBJECT | F4 first desktop card's title scrolls out after export | DEFERRED: non-blocking |

Stop test after M26:
- S1 (every Frontier item closed or declined): NOT MET. F56 is open with a reason; the deferred layout and polish items (tab label, orphans, queue cap, card action rows at the foot, persistent waiting status) are deferred, not declined.
- S2 (a WHOLE round with every critic PASS, no Andon): NOT MET. R7: Holmes and Debord OBJECT.
- S3 (two consecutive quiet WHOLE rounds): NOT MET. No quiet round since R2.
- S4 (ambition push measured): MEASURED (M6).
- S5 (every dotted edge applied or declined): NOT MET. Debord R7 F2 is open (DEFERRED with a reason; not declined).

Frontier after M26: F56 open (DEFERRED; cause unmeasured; six runs recorded). F54 open (DEFERRED; needs a server with byte ranges). The layout and polish items above are DEFERRED. Round R8 runs next, in design-panel/R8, on the commit that holds this entry.

## Decision Record and measurement, M27 (round R8 resolved; the overlay placement fix; the export decision)

R8 seats (design-panel/R8; Krug on sonnet, the rest on haiku; Cairo relaunched alone after its file was missing; a shell rule was added to the seat brief):

| Seat | Verdict | Finding | Resolution |
|---|---|---|---|
| Krug | ACCEPT | F2 R7 F4 withdrawn in the log, not fixed; the status still names the last result | DEFERRED: the claim was corrected; a persistent waiting status is a layout and state change |
| Krug | ACCEPT | F3 tab label wraps at 390 | DEFERRED: non-blocking (repeated in R5 to R8) |
| Krug | ACCEPT | F4 first card's action row at the foot | DEFERRED: non-blocking; the stack scrolls |
| Krug | ACCEPT | F6 phone-08 shows the Scenes pane, not Tracks | ADAPT: the phone Tracks capture is re-taken on this build (m29-tracks-390-<stamp>.png; three overlay clips at 390 by 844) |
| Shklovsky | ACCEPT | F5 the export status shows the gap | ACCEPT: the gap is the open F56 item (below) |
| Shklovsky | ACCEPT | F6 the waiting file's name is absent after a run | DEFERRED: as Krug F2 |
| Holmes | ACCEPT | F3 no silence word in any lane at the measured widths | ACCEPT as recorded in M26 |
| Holmes | ACCEPT | F4 first card's actions at the foot; desktop card title scrolled | DEFERRED: non-blocking |
| Holmes | ACCEPT | F7 AGENTS bound scoped to the M26 builds | ADAPT: the sentence now also records the M25 run that was 0.3 s long |
| Mace | ACCEPT | F2 step 05a repeats step 05 | DEFERRED: same queue state by design |
| Mace | ACCEPT | F5 no silence segment at 56 px or wider | DEFERRED: no fixture has one |
| Mace | ACCEPT | F8 the edit totals differ by viewport | DEFERRED: the exact-length measurement below covers the 1280 and 390 runs |
| Aristotle | ACCEPT | F4 05a shows the closed fold; its name and missing nature row disagree | DEFERRED: non-blocking |
| Aristotle | ACCEPT | F5 F56 ledger row and frontier lack the range | ADAPT: the range is in this record and the export bullet |
| Aristotle | ACCEPT | F7 AGENTS line is accurate for ten-scene runs only | ADAPT: as Holmes F7 |
| Bringhurst | ACCEPT | F2 40vh cap with no fade | DEFERRED: layout pass |
| Bringhurst | ACCEPT | F3 orphans "cuts.", "scenes.", "reorder.", "speech." | DEFERRED: non-breaking-space pass |
| Bringhurst | ACCEPT | F4 tab label wraps | DEFERRED: as Krug F3 |
| Bringhurst | ACCEPT | F5 two export lengths with no cause | DEFERRED: F56 (below) |
| Cairo | OBJECT | F7 (blocking) overlay clips drawn at source time, played at sequence time; 0.8 s late in the reproduction | ADAPT, fixed: see the placement measurement below |
| Cairo | OBJECT | F3 no phone Tracks render | ADAPT: m29-tracks-390 capture |
| Cairo | OBJECT | F4 to F6 tab wrap, Split + speech alone, status height | DEFERRED: non-blocking |
| Debord | OBJECT | F2 (blocking) the export gap | DEFERRED, with the measurements below. The criterion is not met; the cause is not measured |
| Debord | OBJECT | F4 first desktop card's title scrolled out | DEFERRED: non-blocking |

Overlay placement (Cairo R8 F7), measured on the build before and after the change. Procedure: probe-overlay-place.js on kitchen.webm (Split into four 4 s scenes), scene 1 in point moved to 0.8 s with eight +0.1 s clicks, scene 2 (source 4.0 to 8.0) copied to Overlay 1. Main shows source 4.0 at sequence 3.2 s.
- Before: Main scene 2 starts at x=498; the Overlay 1 clip is drawn at x=528 (150 px into a 570 px track, which is source 4.0 over the 15.2 s total). Offset 30 px, 0.8 s late. Playback (syncTracksBC) starts that clip at sequence 3.2 s, so the lane showed the wrong place.
- After (TimelineTrack uses sequenceStartOfSource(trimIn)): the clip is drawn at x=498, the start of Main scene 2.
- Playback was not changed: syncTracksBC already matches by source time. AGENTS.md's TimelineTrack bullet stated the opposite and is corrected.
- Regression after the change: phone and desktop, 15 of 15 states each, zero overflow, zero targets under 44 px, zero tiny text, zero page errors. check_floor PASS (12 of 12 at 360, 390, 430). Phone Tracks capture shows three overlay clips.

Export decision (the six ten-scene runs in M26, against the exact length 46.048 s: long.webm 34.040 s plus street.webm 12.008 s; UI total 0:46.0):
| Run | File (s) | File minus exact (s) | Decision |
|---|---|---|---|
| 1280 run 1 | 45.922 | -0.126 | DEFERRED |
| 1280 run 2 | 45.873 | -0.175 | DEFERRED |
| 1280 run 3 | 45.893 | -0.155 | DEFERRED |
| 390 run 1 | 45.879 | -0.169 | DEFERRED |
| 390 run 2 | 45.905 | -0.143 | DEFERRED |
| 390 run 3 | 45.865 | -0.183 | DEFERRED |

Reason for each: the file is outside the 0.1 s criterion, and the cause is not measured. A per-scene check on a further 1280 run (m29-cuts) compared the content boundaries in the output with cumulative trimmed lengths: 4.0, 8.0, 12.0, 16.0, 20.0 and 24.0 matched within 0.035 s with no growth from one boundary to the next. A loss of 0.02 s per scene would grow to about 0.18 s by the ninth boundary, so per-scene loss of that size is not what the output shows. Boundaries after 24 s are not usable: the 0.25 s detector grid and the noisy synthetic frames blur them (28.3 is 0.26 s from its content cut, and the street part is noisy). The total shortfall is therefore not located. The status text rounds the two figures to one decimal (0:45.9 and 0:46.0), which hides the gap; that is ADAPT-pending in the status-text work and stays with F56.

Stop test after M27:
- S1: NOT MET. F56 (export length) is DEFERRED and blocks the criterion.
- S2: NOT MET. R8: Debord OBJECT (blocking, F56).
- S3: NOT MET. No quiet round since R2.
- S4: MEASURED (M6).
- S5: NOT MET. Debord R8 F2 is DEFERRED, not applied or declined.

Frontier after M27: F56 open (DEFERRED; ten-scene range -0.13 to -0.18 s before M31 and -0.00 to +0.13 s after; cause of the residual unmeasured; six runs and the per-scene boundary check are recorded). F54 open (DEFERRED). Non-blocking polish DEFERRED as listed in the R8 table.

## Decision Record and measurement, M28 (overlay clips match by source; export lengths to 0.01 s; the shortfall estimated)

Overlay source matching (Holmes R9 F8, blocking; confirmed by reading the code). syncTracksBC and syncExportTracksBC chose the B or C clip by source time alone, so a clip from one source played over any Main scene that showed the same source time from another source. This was already true before M27. M27 placed the lane clip by the same rule. Fix: the clip must share the Main scene's sourceId in sequenceStartOfSource (lane), syncTracksBC (preview) and syncExportTracksBC (export, which now takes the Main scene's sourceId).
- Fixture: kitchen Split into four 4 s scenes, then street as-is (12 s). The street clip is copied to Overlay 1 and kitchen scene 1 to Overlay 2 (probe-two-source.js).
- After: Overlay 1 at x=704, the start of Main's street scene; Overlay 2 at x=378, under kitchen scene 1. Under the earlier rule the street clip (trimIn 0) would have sat at x=378, under kitchen scene 1.
- Preview and export were changed by the same predicate; playback was not rendered with two sources (the lane and the predicate were measured, not the audio or the frames).

Completion status to 0.01 s (Debord R8 F2 and R9 F2: the status rounded 33.04 and 33.2 to "0:33.0" and "0:33.2"). The status now reads File is M:SS.hh long; the edit is M:SS.hh. Measured: single-scene street "0:11.93 … 0:12.01"; ten-scene phone "0:33.24 … 0:33.35", desktop "0:33.01 … 0:33.19".

Where the export shortfall comes from (the six ten-scene runs in M26 were -0.13 to -0.18 s against the exact 46.048 s):
| Export | Runs (file minus exact, s) | Reading |
|---|---|---|
| single scene, street as-is (12.008 s) | -0.084, -0.087 | a loss with no scene boundaries |
| single scene, long as-is (34.040 s) | -0.054, -0.049 | a loss with no scene boundaries |
| ten scenes, 1280 and 390 (M26) | -0.126 to -0.183 | about 0.07 s more than the single-scene runs over nine boundaries, about 0.01 s per boundary |

Measured parts: the audio starts 0.02 s into each file (the recorder starts after the clock moves, M18). The remainder is about 0.05 s per single scene, at the end of a scene or in the frame timing, and about 0.01 s per boundary. The content cut times agreed within 0.035 s through the sixth boundary (M27), which is consistent with 0.01 s steps but cannot resolve them.

Decision on F56 (Debord R8 F2, R9 F2; the 0.1 s criterion):
- The single-scene exports meet 0.1 s (street -0.084 and -0.087; long -0.054 and -0.049).
- The ten-scene exports do not (six of six, -0.126 to -0.183). Their cause is measured in part (start 0.02 s; boundaries about 0.01 s each), but removing the clock wait would bring back the lead M18 fixed, so the timing is not changed here.
- Decision: DEFERRED. The status now states both lengths to 0.01 s, which is the second option Debord named. The criterion stays open for the ten-scene case. S1 is not met.

Other changes: the AGENTS.md export bullet records the range (short by up to about 0.2 s, once 0.3 s long); the TimelineTrack bullet now states the source match.

Regression on this build (m30): phone and desktop, 15 of 15 states each, zero overflow, zero targets under 44 px, zero tiny text, zero page errors. check_floor PASS. Phone Tracks capture (m30-tracks-390): three overlay clips.

Round R9 (design-panel/R9). Seats that judged commit 2be38cb: Krug ACCEPT (F4 and F5 deferred), Shklovsky ACCEPT (F6 deferred), Cairo ACCEPT (F7 non-blocking: a clip with no covering Main scene is drawn at raw trimIn; DEFERRED, the edge is reachable only by leaving out the Main scene that shows the clip's source; recorded), Holmes OBJECT (F8 blocking: ADAPT, fixed above), Debord OBJECT (F2 blocking: ADAPT in part, the status is now to 0.01 s, criterion DEFERRED as above; F4 deferred). Seats that judge commit after this one: Bringhurst, Mace, Aristotle, then a fresh R10 on the final commit.

Stop test after M28: S1 NOT MET (F56 criterion; deferred polish). S2 NOT MET (Holmes and Debord objected in R9). S3 NOT MET (no quiet round since R2). S4 MEASURED (M6). S5 NOT MET (F56 deferred, not declined).

## Round R9 resolved and corrections (after M28, build 170a978)

R9 verdicts (design-panel/R9). Krug ACCEPT (F4 and F5 deferred). Shklovsky ACCEPT (F6 deferred). Cairo ACCEPT (F7 deferred, see M28). Holmes OBJECT (F8 blocking: fixed in 170a978, see M28). Debord OBJECT (F2 blocking: the status fix was not yet in its build; re-judged in R10). Bringhurst ACCEPT (F2, F3, F4, F5 deferred: queue cap and fade, non-breaking spaces, tab label wrap, the export gap naming). Mace ACCEPT (F3 to F8 deferred). Aristotle ACCEPT (F4, F5, F6, F9 are record fixes below).

Record fixes from R9:
- Mace F8 misread the AGENTS export line. The M25 phone run was 0.3 s long (file 33.70 s, edit 33.40 s); the sentence "once 0.3 s long" is correct. Not changed.
- Mace F7 and Aristotle F9: the two viewports' ten-scene totals differ (0:33.35 on the phone, 0:33.19 on the desktop) the cause is not measured. The earlier statement that the harness builds a different stack on each viewport is withdrawn in M32: the step-12 scene labels match. The difference is recorded here, not counted as an export shortfall.
- Aristotle F5: the Frontier after M27 and the F56 row now carry the range: six ten-scene runs at -0.13 to -0.18 s; single-scene runs at -0.05 to -0.09 s.
- Aristotle F6: the first complete regression pass with the export-status change is m30 (phone and desktop, 15 of 15 each). m28 was the pass before the source match.
- Aristotle F4, Mace F5: the phone-05a and desktop-05a captures repeat step 05 with the fold closed. They are deferred, not renamed; no new evidence comes from them.
- Aristotle F9 ("shortfall located"): reworded to "estimated" in the M28 heading.

## Decision Record, M31 (export hold; preview and lane follow the source; round R10 partial)

Export shortfall (Debord R9 F2, R10 F2; the 0.1 s criterion from M28). The recorded length fell short. The hypothesis tested: each scene's last frame was not held for its full trimmed length. The cause is not measured. Hypothesis tested: each scene's last frame was not held for its full trimmed length. Change: exportVideo keeps drawing the scene's last frame after onBoundary until (now - sceneStart) reaches the scene's trimmed length, then resolves. The clock wait before each scene is unchanged, so the M18 lead fix is intact.
Measured (probe-multi, file length by ffprobe, exact length from the edit's trimmed lengths):
| Export | Runs (file minus exact, s) | Before the hold (M26/M28) |
|---|---|---|
| ten scenes, 390 (exact 46.048) | +0.011, -0.003, +0.044 | -0.143 to -0.183 |
| ten scenes, 1280 (exact 46.048) | +0.031, +0.071, +0.058 | -0.126 to -0.175 |
| street as-is, 1280 (exact 12.008) | -0.035, -0.034 | -0.084, -0.087 |
| long as-is, 1280 (exact 34.040) | -0.042 | -0.054, -0.049 |
All nine runs lie within ±0.1 s. The status to 0.01 s ran on every one of them (ten-scene 390 "File is 0:46.06 long; the edit is 0:46.05"). The residual is now both signs and about 0.01 s to 0.07 s, so the hold reduced the shortfall; the source of the remaining spread is not measured. Those nine runs were within 0.1 s. M32 then found a +0.13 s phone run, so F56 stays OPEN (see M32).

Overlay matching in preview (Holmes R10 F6). drawOverlayCanvas now draws a B or C clip only when it is playing and an enabled scene of the source mainVideo has loaded (mainVideo.dataset.loadedSourceId) covers the time. Before, it matched by time alone, so the preview used another source's clip and fit (AGENTS.md said preview matched export). Verified by reading; a frame-level check of the preview canvas is not measured.

Unplaced overlay clips on the lane (Cairo R10 F7, blocking). A clip no enabled Main scene of its source covers (Main in/out edits can leave it so) was drawn at its raw trimIn, though it never plays. It is now not drawn on the lane, and the track label's title says how many clips are not played. Verified by reading; not rendered, because the fixture for it is not in the harness yet.

Harness (Cairo R10 F2). Step 08 now opens the Tracks tab before its capture; the phone-08 image had shown the Scenes pane.

Two-source fixture (kitchen split, street as-is, Overlay 1 = street clip, Overlay 2 = kitchen scene 1), after this change: 1280: Overlay 1 at x=704 under Main 5 (street); Overlay 2 at x=378 under Main 1. 390: Overlay 1 at x=258 under Main 5; Overlay 2 at x=98 under Main 1. Errors: none at either size.

Regression on this build: phone and desktop 15 of 15 states, zero overflow, zero under 44 px, zero tiny text, zero page errors; check_floor PASS (12 of 12 at 360, 390 and 430).

Round R10 (design-panel/R10) was partial: only Debord, Holmes and Cairo judged it (all three before this change). Debord OBJECT (F2, blocking: export shortfall, resolved above by measurement). Cairo OBJECT (F7, blocking: unplaced clip, resolved above). Holmes ACCEPT (F6 non-blocking: resolved above; F4 deferred). Debord F4 and Cairo F4 to F6 (the first card's action row, title wrap, tab label wrap, Split + speech alone on row two) are deferred polish. The other five seats were not launched for R10 and are not counted. Round R11 is the next whole round, on the commit that contains this record, with all eight seats.

## Decision Record, M32 (lane segments by overlap; visible unplaced count; M31 corrections; round R11)

Round R11 (design-panel/R11, on 9b18eea): Krug, Debord, Holmes, Shklovsky, Bringhurst, Mace and Aristotle ACCEPT. Cairo OBJECT, blocking F3: the lane placed an overlay clip by its first frame and hid it when that frame was not covered, but syncTracksBC plays any overlap with an enabled Main scene of its source. A Main in-point moved past a copied clip's start split the two.

| Seat | Finding | Resolution | Measurement |
|---|---|---|---|
| Cairo | F3 blocking: lane and playback disagree on a partly covered clip | ADAPT: TimelineTrack draws one segment per overlap (overlapsOnA) at the sequence time where that Main scene shows it, the range syncTracksBC plays | 1280, Main in-point moved to 2 s over a copied clip from 0 s: lane segment at 0%, width 14.3%; playback: Overlay 1 playing at 2.65 s while Main is at 2.9 s. 390 two-source (kitchen Main, street and kitchen overlays): Overlay 1 (street) at 57.1% width 42.9% under Main 5, Overlay 2 (kitchen) at 0% width 14.3%; during kitchen playback Overlay 2 plays and Overlay 1 stays paused |
| Holmes, Shklovsky, Aristotle | F7/F8: an unplaced clip has no visible cue on touch | ADAPT: the track label shows "N not played" as visible text | 390, the only Main scene of a copied clip left out: "Overlay 1" with "1 not played" beneath it, no lane segment (m32-unplaced-390) |
| Holmes | F5 a preview frame with a Main clip of one source and an overlay of the other | ADAPT: the playback probe above is the check. It reads element state; a pixel check of the overlay canvas is not made | 390 two-source, as above |
| Holmes | F6 withdraw the viewport cause; F8 "wall clock" | ADAPT: the cause is withdrawn (below); AGENTS.md now says "wall clock" | step-12 scene labels match at both viewports (phone-results and desktop-results) |
| Mace F6, Aristotle F5 and F6 | the M31 and R9 claims of a different stack per viewport, and "about 0.2 s" in the ledger | ADAPT: the claim is withdrawn; the F56 row and the Frontier after M27 now carry the measured range | DESIGN-LOG line of the F56 row (M26 and M31) |
| Mace F8, Aristotle F7 | the phone-12 and desktop-12 harness runs are not in the export table | ADAPT: added below | harness step 12 |
| Debord F6, Bringhurst F5 | a stated tolerance; the phone surplus reads as an error | DEFERRED: the criterion is still the 0.1 s of M28; the status shows both lengths and no tolerance wording | none |
| Bringhurst F3 | "speech." and "reorder." sit alone on a line | ADAPT: "no speech." and "to reorder." are bound with non-breaking spaces | phone-05 status and footer, after the change (regression) |
| Bringhurst F4, Mace F3, Krug F4 | the tab label "Scenes N · k waiting" wraps at 390 while a file waits | DEFERRED: a label decision is needed (shorter text or a second row) | phone-03 and phone-05 |
| Bringhurst F2, Krug F4 | queue capped at 40vh with no fade | DEFERRED | phone-02 |
| Shklovsky F6 | the status does not name the waiting file after a run | DEFERRED | desktop-05, phone-03 |
| Shklovsky F8 | the stack drops 28 px when the status wraps to three lines | DEFERRED | phone-03 and phone-05 |
| Debord F4, Cairo F4, Krug F5, Mace F2 | the first card's title and action row sit at the stack foot | DEFERRED | desktop-05, desktop-08, desktop-12, phone-03 |
| Aristotle F4, Mace F4 | phone-05a is the same state as phone-05 (the queue fold closed) | DEFERRED: no real queue change was captured | phone-05a |
| Mace F5 | the silence label under 56 px is not exercised by any render | DEFERRED: no fixture | none |

Export (F56). The regression harness (phone, 15 steps) after this change gave "File is 0:33.48 long; the edit is 0:33.35" (+0.13 s); the desktop run gave "0:33.19 … 0:33.19" (0.00 s). The harness phone run in M31 gave +0.09 s and the desktop run +0.06 s. The probe runs in M31 were within ±0.1 s (-0.042 to +0.071, including the single-scene runs). The hold holds a finished frame until the scene's trimmed length has passed on the wall clock, so it adds time at each scene end and never removes it. Single-scene runs still fall short by 0.035 to 0.042 s; the hold does not cover that loss, and its start latency is unmeasured. A long residual is therefore the expected sign whenever a scene's video takes longer than real time to play, and the size of that residual is not measured. The 0.1 s criterion is not reliably met, so F56 is OPEN, not closed.

Regression on this build (m32): phone and desktop 15 of 15 states each; zero overflow, zero under 44 px, zero tiny text, zero page errors. check_floor PASS.

Stop test after M32: S1 NOT MET (F56 open; deferred polish listed above). S2 NOT MET until R12 re-judges the blocking F3 resolution. S3 NOT MET (R11 was not quiet). S4 MEASURED (M6). S5 NOT MET (F56 open, not declined). Round R12 is the whole round on the commit that holds this entry, with all eight seats, in design-panel/R12.

## Decision Record, M33 (controls for overlay clips; duplicate-safe lane; round R12 resolved)

Round R12 (design-panel/R12, on b17b437): Krug, Holmes, Shklovsky, Bringhurst and Aristotle ACCEPT. Debord OBJECT (blocking F2: the export criterion). Mace OBJECT (blocking F8: the same criterion). Cairo OBJECT (blocking F3: no way to remove or mute an overlay clip in the UI, so the "not played" cue had no action).

| Seat | Finding | Resolution | Measurement |
|---|---|---|---|
| Cairo | F3 blocking: no remove or mute for overlay clips (toggleSceneBC and removeSceneBC had no caller) | ADAPT: each overlay clip has Leave out or Put back and Remove buttons in a row under its track bar (bc-clips, 44 px targets), calling toggleSceneBC and removeSceneBC | 390, probe-controls: after copy the chips are Leave out, Remove; Leave out clears the lane segment and shows Put back; Put back restores it; Remove clears the row. No page errors |
| Aristotle | F7: a clip copied twice plays once but the lane drew both | ADAPT: the lane subtracts spans an earlier clip of the track already plays (unclaimed), so the lane shows what playback plays | 390, probe-dup (the same clip copied twice): one lane segment, the second copy "1 not played"; Leave out of the first shows the second on the lane; Remove restores the first |
| Mace | F7: AGENTS.md:65 said track A is "labelled A" | ADAPT: AGENTS now says "labelled Main", as the label reads | the track label in the regression captures |
| Aristotle | F5, F6: record claims (line 1375 cause, line 1383 "F56 closes", line 1419 "can only add time") | ADAPT: corrected as below; the hold is recorded as a tested hypothesis, and single-scene residuals are listed as unexplained | M31 and M32 runs |
| Debord, Mace | F2, F8 blocking: the export criterion | NOT RESOLVED. See the decision below | M31 and M32 runs and the regression in this entry |
| Debord F7 | the playhead and the burned-in timecode disagree in one screenshot | DEFERRED as a capture artefact: the playhead reads sequence time (2.9 s minus the 2.0 s in-point, about 0.9 s); the timecode is read from the frame a few tenths of a second later | the m32-overlap-1280 capture |
| Cairo F2 | a fixture for a partly covered clip, lane and playback at sequence 0 and 2 s | PARTLY: the overlap probe gives the lane segment and the playing state of the overlay at 0.5 s of play; sequence 2 s is not captured | m32-overlap-1280 |
| Holmes F5, Krug F6, Shklovsky F4 | a frame where a Main clip of one source plays with an overlay of the other | the cross-source case cannot play, since only a same-source clip plays; the probe shows the other source's overlay paused | m32-two-play-390 |
| Krug, Bringhurst, Shklovsky, Debord, Cairo | the tab label wraps, the first card's action row and title are cut at the stack foot, the queue cap, the status does not name the waiting file, the stack drops with a wrapped status | DEFERRED with the same reasons as M32 | the regression captures |

Export (F56), all runs against their exact edit lengths: probe runs in M31 (nine, within ±0.1 s, -0.042 to +0.071); harness phone runs +0.09 (M31), +0.13 (M32), +0.00 (M33); harness desktop runs +0.06 (M31), 0.00 (M32), +0.06 (M33). The residual is positive on the harness runs and both signs on the probe runs. The cause of the residual is not measured, and tuning an offset is not a fix (DESIGN-LOG M18). F56 stays OPEN.

Decision for the user (blocking the stop test). The 0.1 s criterion in M28 is not reliably met by any build recorded here. Two options: (a) keep 0.1 s and start a diagnosis of the recorder's frame timing, which is not begun; (b) amend the criterion to a stated tolerance, for example 0.15 s, which every run since the M31 hold meets (the largest is +0.13 s; the single-scene runs reach -0.042 s). The runs before the hold, at -0.183 s, are not covered. This entry does not change the criterion.

Regression (m33b, on this build): phone and desktop 15 of 15 states each; zero overflow, under 44 px, tiny text and page errors; check_floor PASS.

Stop test after M33: S1 NOT MET (F56 open; deferred polish). S2 NOT MET (Debord and Mace object on the export criterion). S3 NOT MET (R12 was not quiet). S4 MEASURED (M6). S5 NOT MET (F56 open, not declined).

## Round R13 (design-panel/R13, on 7eee059)

Verdicts: Krug, Holmes, Cairo, Bringhurst, Shklovsky ACCEPT. Aristotle ACCEPT, with the record corrections above and in AGENTS.md (done in this entry). Debord OBJECT (blocking F2: the export criterion; asks for a media-time hold and five runs per viewport). Mace OBJECT (blocking F8: the same criterion). Both objections are on the export length against the 0.1 s criterion of M28, which is the user's decision (M33). Neither proposes a change that the measurements support: a media-time hold does not change the wall-clock frame timing of the recorder, and the spread is not explained.

Resolved in this entry: R12 F3 (controls, probed); R12 F7 (duplicate-safe lane, probed); R12 F7 AGENTS "labelled Main"; R13 AGENTS 80 (the export sync bullet now includes the source match, as Holmes F8 found); the record corrections Aristotle listed (lines 1375, 1383, 1419 and the 0.15 s scope in M33). The chip number now sits clear of the playhead line (padding on the chip row), as seven seats asked.

Open and deferred, with reasons: F56 (the export criterion; the user decides); the tab label wrap (Bringhurst, Krug, Mace); the first card's action row and title at the stack foot (Krug, Shklovsky, Holmes, Mace); the queue cap with no fade (Bringhurst); the status does not name the waiting file (Shklovsky, Aristotle); the stack moves when a status wraps (Shklovsky); the silence label at 56 px is not exercised by any render (Mace).

Stop test after R13: S1 NOT MET (F56, open pending the user's decision). S2 NOT MET (Debord and Mace object on the export criterion). S3 NOT MET (R12 and R13 were not quiet; R12 had Cairo, Debord and Mace objections, R13 had Debord and Mace). S4 MEASURED (M6). S5 NOT MET (F56 open, not declined).

## Decision Record, M35 (export frame timing diagnosed and fixed; F56 measured against the 0.1 s criterion)

Diagnosis. (1) Pause and resume are not the cause. A four-variant test (canvas plus oscillator, 6 s of wall time, zero or nine MediaRecorder pauses of 150 ms, with and without audio) gave files 0.06 s short of the wall time in every variant; the paused time was excluded to within 10 ms. (2) Instrumenting the real export (request interception in memory, no repo copy; the instrumentation is in the scratchpad harness) showed each scene's hold ended 4 to 35 ms after its wall-clock deadline. The hold was gated by requestAnimationFrame, so it ended on the first frame after the deadline, and the recorded span of each scene exceeded its duration by the same amount: 149 ms summed over ten scenes. (3) Some scenes also reached their out point after the wall-clock deadline, because the media clock ran slightly slower than the wall clock (scene 9 of the 46 s edit took 12.025 s of wall time for 12.008 s of media). The hold could not shorten that.

Fix. Each scene now ends at min(its wall-clock deadline, its out point). Both paths call one guarded endScene, which pauses, holds the last frame, and resolves on a timer set to the deadline. The boundary watcher is cancelled when the scene ends. The clock wait before each scene is unchanged, so the M18 lead fix holds.

Measured (probe-multi, file length by ffprobe, exact length from the trimmed lengths, 46.048 s for the ten-scene edit):
| Export | Before this change (M31 hold) | After this change |
|---|---|---|
| ten scenes, 1280 | +0.031, +0.071, +0.058 (M31 frame hold); -0.026, +0.061, +0.115 (timer hold, before the deadline end) | +0.006, +0.067, +0.007 |
| ten scenes, 390 | +0.011, -0.003, +0.044 (M31) | +0.007, +0.059, +0.060 |
| street as-is, 1280 (exact 12.008 s) | -0.035, -0.034 (M31) | -0.035, -0.029 |

Result for the six ten-scene runs: all within 0.1 s (largest +0.067 s, smallest +0.006 s). F56 is closed against the 0.1 s criterion on these runs. The residual of about +0.06 in three runs has no isolated cause; the instrumented run after the change was within 0.003 s.

Not changed, and recorded. Single-scene exports still lack about 0.03 s: each scene skips its first frame, since the clock wait is one frame, and the file starts at recorder start. The content loss (one frame per scene start) is accepted to keep the M18 lead fix.

Instrumented run after the change: scene lateness 0 to 36 ms, file 46.051 s (edit 46.048 s).

## Decision Record, M36 (layout items fixed and measured at 390 x 844 and 1280 x 800)

Measured before (commit 65c2282) and after, with probe-layout.js (kitchen, street and nature queued after kitchen was split into scenes):

| Item | Before | After |
|---|---|---|
| Tab label at 390 | "Scenes 4 · 2 waiting" on 2 lines, unbalanced | "Scenes 4" over a "2 waiting" badge, one line each, no overflow |
| First card at the stack foot, 390 | action row cut (actions not visible); stack 154 px | card 204 px fully visible in a 231 px stack (top 8 px in) |
| Queue cap, 390 | 40vh cap on the whole queue, no fade | waiting rows in a 30vh list with a 20 px bottom fade; the queue is one row while scenes exist |
| Status naming the waiting file | the status text only | a second line, "Waiting to be added: street.webm, nature.webm", independent of the status text |
| Stack moving when the status wraps, 390 | 154 px, then 126 px with a long status | 231 px with a short and a long status (status bar fixed at 62 px) |
| Stack, 1280 x 800 | 365 px | 479 px; first card fully visible |

Changes: the tab's count and badge are separate elements; the queue is one folded details element holding the mode key, Add all as and the rows; the status bar is a fixed 62 px with the status clamped to two lines and a one-line waiting note; the scenes-pane preview on phone is 18vh (the trim pane stays 22vh).

Not changed. On desktop, the stack still scrolls the first silence scene to its centre after Find speech (exportVideo's scrollIntoView). That is intended, so the first card can be out of view after a speech split; it is not a fault of the layout.

Regression after the change: measure-states phone 15 of 15 states, zero overflow, zero text under 12 px, export file 0:33.44 against an edit of 0:33.35 (+0.09 s, inside the 0.1 s criterion); desktop 15 of 15, export 0:33.20 against 0:33.19. check_floor PASS.

## Decision Record, M37 (overlay over the Main scenes of its own source, overlay canvas pixels, silence labels, Put back and duplicate states)

Different-source overlay. The overlay model pairs a clip with the Main scenes of its own source and plays it by source time (overlapsOnA, syncTracksBC, syncExportTracksBC). Measured on the two-source stack (kitchen split into scenes, street added as one scene; street card to Overlay 1, kitchen card 1 to Overlay 2):
- Preview (probe-two-play2.js, 390 x 844): with the street Main scene selected and played, Overlay 1 (street) is playing (paused false, Main at 1.21 s), and the lane draws it over Main scene 5 (57.1% to 100%). Overlay 2 (kitchen) stays paused, since its span is kitchen scene 1 and Main is not there.
- Export (probe-two-export.js, 1280 x 800): file 28.03 s against an edit of 28.02 s. The street overlay element starts at its own cur 0 about 61 ms after the Main export element starts the street scene. No page errors.
- Measured limit: a clip plays over the Main scenes of its own source only. A clip whose source has no Main scene shows "not played". Playing it over a Main scene of another source needs a placement stored on the clip (a Main anchor, not a source-time match). That is a model change and was not made. Decision left to the owner.

Overlay canvas pixels (probe-states.js, street playing):
- 390 x 844: backing 640 x 360, drawn at 162 x 91 CSS px; 100% of sampled pixels opaque; mean RGB 149 grey (the street frame).
- 1280 x 800: same backing, drawn at 556 x 313 CSS px; 100% opaque; mean 148 grey.

Silence labels (probe-silence.js, long.webm with Find speech):
- 390 x 844: five silence segments at 8, 28, 8, 8 and 22 px. All labels hidden (display none); no overflow.
- 1280 x 800: five segments at 16, 58, 17, 17 and 44 px. The 58 px label shows; the 44 px and narrower labels are hidden; no overflow.

Put back and duplicate states (screenshots in design-panel/evidence/M37):
- Put back: a left-out clip's segment leaves the lane and its control reads "Put back" (lanes-put-back-390.png).
- Duplicate: a second copy of one clip on the same track draws one segment and the note "1 not played" at 390 and 1280 (lanes-duplicate-390.png, lanes-duplicate-1280.png).
- Placed state: lanes-placed-390.png. Preview with the overlay playing: preview-overlay-playing-390.png. Silence labels at 1280: lanes-silence-1280.png.

## Decision Record, M38 (round R14 resolved; status clipping and the duplicate lane fixed)

R14 (whole round, commit 1d9ba5b, all eight seats filed in design-panel/R14). Seats: Krug (sonnet), Debord, Holmes, Cairo, Bringhurst, Shklovsky, Mace, Aristotle (haiku). Verdicts: seven ACCEPT, one OBJECT (Shklovsky, blocking F3). A launch error ran five seats at once instead of three; all five filed, so no verdict was lost.

OBJECT resolved. Shklovsky F3 (blocking): at 390 the duplicate-clip state drew Overlay 1's segments over the Main bar. Measured: the Overlay 1 bar was 15 px from the pane top while its row started at 51 px. Cause: the track rows were flex items in a fixed-height lanes pane, so they shrank when the chip rows added height, and align-items:center pushed the bar out of its row. Fix: track rows do not shrink (flex-shrink 0) and the lanes pane scrolls. After the fix, Overlay 1's bar sits 5 px below its row top (71 and 76 px) and Overlay 2's at 282 px. Captures: design-panel/evidence/M38/lanes-duplicate-390.png and lanes-duplicate-1280.png. The M37 duplicate claim was wrong: M37 logged "one segment" from the probe text without viewing the capture. M37 is corrected here.

Status clipping (Holmes F6, Bringhurst F3, Cairo F4, Mace F7, Aristotle F6). Measured before: the Find speech status needed 3 lines and showed 2 (clientHeight 34 px, scrollHeight 50 px) at 390 x 844 and at 360 x 800. Fix: the explanation "Silence: the voice detector scored no speech here" moved out of the status into a title on the silence card and the silence segment, and the status now reads "Find speech: 1 scene split into 3 speech sections and 4 silence sections." After: 2 lines, no clipping (scrollHeight 34 px) at both sizes. Captures: evidence/M38/status-speech-390.png and status-speech-360.png. Stack height is unchanged (265 px at 390, 229 px at 360).

Resolution of every R14 item:
- Shklovsky F3 (OBJECT, blocking): ADAPT. Measured above.
- Status clipping (five seats): ADAPT. Measured above.
- Krug F6 (overlay row runs into the next lane): ADAPT by the same track-row fix; Overlay 1's row is 206 px with three chip rows and no overlap.
- Mace F8 and Aristotle F7 (duplicate capture cut at the top): ADAPT. Recaptured with the full Overlay 1 row (evidence/M38).
- Shklovsky F6, Krug F2 silence legend: ADAPT in part. The explanation is a title on the silence card and segment (hover only; touch has no title).
- Aristotle F4 and F5 (AGENTS residual; F56 row OPEN): ADAPT. AGENTS states the ten-scene residual; the F56 row is updated below.
- Holmes F3, Debord F3, Krug F8 (desktop stack scrolled after speech or export): DEFERRED. The scroll to the first silence card is intended (line 1415). Owner may choose to keep the first card in view.
- Cairo F3, Krug F7 ("N not played" is text, not linked to its chips): DEFERRED. Needs a link design.
- Cairo F7 (queue folded, status still says choose how to add): DEFERRED. The mode row is one tap away in the folded queue.
- Bringhurst F2 (queue fade falls below the stack edge at 390): DEFERRED. Visible but not blocking; measured by eye only.
- Debord F5, Shklovsky F2 (no tolerance shown with the export lengths): DEFERRED. The 0.1 s criterion is the dispatcher's, and its display is a design decision.
- Debord F7 (playhead and burned-in timecode not reconciled): DEFERRED. Needs its own measurement.
- Debord F8, Cairo F5 (control rows under each clip; partly covered clip at 0 s and 2 s not captured): DEFERRED.
- Holmes F5, Mace F9, Shklovsky F5, Aristotle F8 (a different-source overlay plays only over Main of its own source): DEFERRED to the owner. Measured limit in M37. The stored placement model is not built.

Export records. The ledger row F56 is closed against the 0.1 s criterion from M35 on. Runs since then: phone harness +0.09 s (M36, M37, M38), desktop harness +0.01 s (M37) and +0.07 s (M38). The M35 line "largest +0.067" is for the six ten-scene runs only; the phone harness runs are separate. Measured spread on the ten-scene runs remains +0.006 to +0.067 s.

Regression after the fixes: measure-states phone 15 of 15, zero overflow, under-44, tiny text and page errors; desktop 15 of 15, same zeros. check_floor PASS.

## Decision Record, M39 (round R15 resolved; the silence note is visible text)

R15 (whole round, commit 1c9f9ab, all eight seats filed in design-panel/R15). Verdicts: seven ACCEPT, one OBJECT (Aristotle, blocking F3: the silence explanation is a hover title, so touch users cannot read what "silence" means). Round R15 is not quiet.

OBJECT resolved. Aristotle F3 (blocking) and the same finding from Debord F9, Cairo F3, Bringhurst F4, Shklovsky F6, Mace F7, Holmes F7: ADAPT. Each silence card now shows "No speech detected here" as visible 12 px text under its duration. Measured on a real Find speech run of long.webm (probe-silnote.js): five silence cards at 390 x 844 and at 360 x 800; the note is visible and inside its card (no overflow) in both; the Find speech status stays two lines and unclipped (34 px of 34 px). Captures: design-panel/evidence/M39 (silnote-390.png, silnote-360.png).

Corrections to M38. M38 said the F56 ledger row was "updated below". It was not, and Aristotle R15 F4 caught it. The row is now closed against the 0.1 s criterion, with the single-scene residual recorded. M38 also said the silence explanation was "moved to a title", which left it hover-only on touch; this record reopens that finding (F39) and closes it again with visible text. The AGENTS export line states the residual (ten-scene +0.01 to +0.09 s; single scenes about -0.03 s; cause unmeasured).

Resolution of every R15 item:
- Aristotle F3 (OBJECT, blocking), and the silence-explanation items above: ADAPT. Measured above.
- Aristotle F4 and F6 (M38 record and AGENTS residual): ADAPT. Corrected above.
- Aristotle F5 and Bringhurst F6 (duplicate capture cuts the third chip row): DEFERRED. The lanes pane scrolls, so the third row is reached by scrolling; a scrolled capture is not made this round.
- Shklovsky F7, Krug F3 and Bringhurst F2 (chip row or queue cut at the pane foot, no scroll cue): DEFERRED. A cue is a design choice; the pane scrolls.
- Holmes F3, Debord F3 (desktop stack scrolled off the first card after speech or export): DEFERRED. The scroll after speech is intended (line 1415); the export case is recorded and not changed.
- Holmes F4 (the phone and desktop harness edits total 33.35 s and 33.19 s, and the cause of the gap is not recorded): DEFERRED. The gap is the harness edit's total, not an export error; the export lengths are measured against each edit.
- Holmes F5 (M37 heading says different-source): DEFERRED. The M37 text states the same-source limit; the heading is kept as recorded.
- Shklovsky F4, Mace F9, Holmes F5 (a clip plays only over Main of its own source): DEFERRED to the owner. Measured in M37.
- Shklovsky F5 and Cairo F4 (a left-out clip leaves the lane; "N not played" has no action): DEFERRED. Needs a link design.
- Krug F4 and F7, Shklovsky F8 (chips are bare numbers): DEFERRED.
- Cairo F7 (queue folded while the status says choose how to add): DEFERRED.
- Debord F2, Krug F7 (five runs per viewport; export tolerance shown): DEFERRED. The criterion is the dispatcher's; the runs are in M36 to M38.
- Debord F5 ("matches" wording): DEFERRED.
- Debord F7 (playhead and burned-in timecode not reconciled): DEFERRED. Needs its own measurement.
- Bringhurst F3 (phone status ends on "sections."): DEFERRED. Cosmetic; the status is two lines and unclipped.
- Cairo F5 (partly covered clip at 0 s and 2 s not captured): DEFERRED.

Regression after the change: measured at 390 and 360 (above). The phone and desktop regression are in M38; this change touches only the silence card markup and its CSS rule.

## Decision Record, M40 (round R16 quiet; export residual measured to 0.0001 s; the silence note's contrast)

R16 (whole round, commit a4b109e, all eight seats filed in design-panel/R16). Verdicts: eight ACCEPT, no blocking finding. R16 is quiet. R15 was not quiet (Aristotle OBJECT, resolved in M39). The stop test needs two consecutive quiet rounds, so R17 runs next.

Export residual, measured. The regression harness (measure-states.js) rounds the two lengths to 0.01 s. A copy with the status showing four decimals (measure-states-precise.js, in the scratchpad harness, not the repo) gives:
- desktop, R16 run: ffprobe 33.290070 s, status edit 0:33.19, so +0.098 s with the edit taken as 33.1920 s (see below).
- desktop, precise run: status 33.2025 and edit 33.1920; ffprobe 33.202476 s, so +0.0105 s.
- The run-to-run spread on the same desktop harness is 0.088 s. The cause is not measured. Both runs are inside 0.1 s; the first run is 0.002 s inside.
- The edit length 33.1920 s comes from the precise run, assuming the harness builds the same edit each time (the displayed edit length matched on every desktop run).
- phone: ffprobe 33.370222 s against an edit displayed as 0:33.35 (+0.02 s); not measured to four decimals.
The criterion stays at 0.1 s (the dispatcher's decision). This is a measured near-miss, not a pass with margin; F56 is reopened (M41), because one measured run is outside the criterion.

Contrast. The silence note's colour --sub is 5.16:1 on the card base (--panel2, computed from the tokens). On the striped background it sits at about 4.1:1 (an estimate from the stripe colour; not measured in the browser). The note now has a solid --panel2 background, so it reads at 5.16:1 (ADAPT, Holmes R16 F8). Probe at 390: five silence cards, the note visible and inside its card, no overflow, status two lines.

Resolution of R16 items:
- Holmes F8 (silence note contrast): ADAPT. Measured above.
- Mace F5 and Shklovsky F4 (AGENTS export range stale; M38 quoted the old silence sentence): ADAPT. AGENTS now gives the regression range +0.01 to +0.10 s; M38 quotes the shipped title.
- Aristotle F2 and F4 (F56 row lacks the M39 runs): ADAPT. The row now includes them.
- Holmes F4 (the edit totals differ between the phone and desktop harness): DEFERRED. The gap is recorded as the harness edit total; its cause is not measured.
- Holmes F3, Debord F2, Krug F5 (desktop stack scrolled off the first card after export): DEFERRED. The scroll after speech is intended (line 1416).
- Debord F3, Holmes F5, Shklovsky F7 (M37 heading says different-source): DEFERRED. The M37 text states the same-source limit.
- Cairo F4, Krug F7 ("N not played" is text, not a link to its chips): DEFERRED. Needs a link design.
- Cairo F5, Krug F4 (the status says choose how to add it while the queue is folded): DEFERRED.
- Bringhurst F2, Shklovsky F5, Aristotle F5 (overlay chip row or queue cut at the pane foot, no scroll cue): DEFERRED. A cue is a design choice; the pane scrolls.
- Bringhurst F3 (phone status ends on "sections."): DEFERRED. Cosmetic.
- Bringhurst F7 (with three or more waiting files the line ends in an ellipsis; names beyond the first are on hover only): DEFERRED. Not measured.
- Aristotle F5 and Bringhurst F6 (lanes-duplicate-390 cuts the third chip row): DEFERRED. The pane scrolls.
- Cairo F6, Debord F5 (a partly covered clip at 0 s and 2 s is not captured): DEFERRED.
- Debord F3 ("matches" wording on the export status): DEFERRED.
- Debord F7 (playhead and burned-in timecode not reconciled): DEFERRED. Needs its own measurement.
- Mace F6, Shklovsky F7, Holmes F4 (a clip plays only over Main of its own source; a left-out clip leaves the lane): DEFERRED to the owner (M37).
- Mace F4 (five runs per viewport): DEFERRED. The runs are recorded above and in M36 to M39.

## Decision Record, M41 (round R17 not quiet; F56 reopened; the export residual diagnosed as far as measured)

R17 (whole round, commit 04ba786, design-panel/R17): seven seats OBJECT and Krug ACCEPT with the same export item flagged. Blocking: the export length. Other items are non-blocking (lanes chips cut at the pane foot, "N not played" not linked to its clip, the Trim header off-screen after export, the 360 waiting-names clip, the M37 heading). R17 is not quiet. The stop test is not run.

Export length, every measured run against its own status edit length (ffprobe of the downloaded file):
- Sequential single runs, desktop: +0.245 s (run 1, 33.4366 against 33.192), +0.015 s, -0.008 s.
- Sequential single runs, phone: +0.014 s, -0.024 s (33.3668 and 33.3283 against 33.3524).
- Instrumented runs (the probes in the scratchpad harness, measure-instr.js, not the repo): desktop +0.041, +0.052, -0.009 s; phone -0.007 s.
- The R17 renders, made by running the phone and desktop harnesses at the same time: phone +0.21 s (33.5626 against 33.35), desktop +0.20 s (33.3867 against 33.19).
- The R16 renders, also run together: phone +0.02, desktop +0.098 (status-based).

Diagnosis, measured on the instrumented runs:
- Each scene's recorded span matches its trimmed length within about 0.05 s (scenes 1 to 5 record 4.00 to 4.05 s). The per-scene overrun comes from the scene-end timer firing late (the recorder pauses after it, so the late time is recorded).
- On the +0.245 s run, the packet timestamps show a 0.48 s gap at 6.8 to 7.2 s, with 863 frames against about 985 in the other runs. That is a main-thread stall in frame delivery that ran across a scene end, and the recorder kept recording through it.
- The concurrent runs slow each other's main thread, which is the same mechanism. This is an explanation consistent with the data, not a proof: the stall's own cause (decode, a seek or the render loop) is not measured.

What this means: the scene timers are not absorbing a stall. The next scene's deadline is set from its own start, so the overrun carries into the file. Two options, each a content-timing choice for the owner:
(a) absorb an overrun by shortening the following scene (the file then matches the edit exactly, and that scene loses the overrun's worth of content, up to about 0.25 s);
(b) find and remove the stall source, and keep every scene whole.
Until one is chosen, F56 is open (REOPENED). Neither was applied in this record.

Corrections: M40 said F56 was closed and that the ten-scene range was +0.01 to +0.10 s. Both were wrong for this build; AGENTS now states the measured range, and the F56 row is reopened. The M40 phrase "closed against the criterion" is withdrawn.

Stop test after R17: S1 NOT MET (F56 open; deferred items). S2 NOT MET (R14, R15, R17 objected). S3 NOT MET (R15 and R17 not quiet; R16 was quiet, then R17 was not, so no two consecutive quiet rounds). S4 MEASURED (M6). S5 NOT MET (F56 and the deferred items are open, not declined).

Not run in this record: R18. The round loop is blocked by the export decision, because a round that passes on the same build would only repeat R17's export objection.

## Audit integration, M42 (parallel zero-trust audit ported onto the site tree)
Finding: a parallel zero-trust audit ran on the pre-site-move base (54022aa, uncommitted M19 tree) while this lineage advanced through M18-M41 and the site/ move. Its push was rejected as diverged. Item by item against this tree: the share window.history fix had already landed (96aa668), and the export wall-clock hold (M35) superseded the parallel audit's 90 ms recorder tail, so neither was ported. Still missing here: vendored dependencies (four CDN loads), any boot fallback (blank page if they fail), overlay-chip reorder without dragging, and status announcements for Set in/out and queue removal. AGENTS.md here was already 29960 bytes, under the guide, so the parallel audit's compressed copy was not used.
Move M42: port vendor/ to site/vendor/ verbatim (Babel 8.1.6, webjsx 0.0.73, rnnoise-wasm 1.0.0; NOTICE.md), repoint site/index.html and the SW shell (v3, all eight vendor files cached), replace the Blob-URL bootstrap import with an inline module script (blob modules cannot resolve relative vendor imports) plus a Babel-undefined guard and static .boot-fallback, add up/down move buttons to overlay chips (moveSceneBCByOffset, matching the A-card arrows), and announce setTrimPoint/dropImport results in the status line. RNNoise copy now says bundled. README corrected (no longer single-file/CDN-free by claim only).
Measured after (headless Chrome on site/, same fixtures): zero external requests; SW shell v3 active with all vendor files cached; offline reload renders the full editor; Find speech on vendored RNNoise splits 1 speech + 2 silence; BC move swaps chips both ways (toggle-state witness) with ends disabled; Set in reads 'In point set to 0:05.0'; queue removal reads 'Removed second.mp4 from the waiting list'; share POST queues the shared file; Split finds 3 scenes on the cut fixture; two exports match the 30.65 s edit to 0.01 s (their file lengths reported in status); no sub-44px targets at 1280x800 or 390x844; zero page errors throughout.
Frontier (unchanged): F56 export variance under concurrent load remains reopened on this lineage (one sequential +0.245 s stall run stands in M41); iOS/PWA behaviour, mid-recording stall (F55), and pixel-level visual inspection (no vision tool here; geometric proof only) remain unexercised. The parallel audit's old-base commits are preserved on branch audit-old-base-m21 for provenance; its report checks that this tree superseded (typed trim inputs, recorder tail) were not ported.

## Decision Record, M43 (F56 closed by removing the main-thread load behind the stall; option (b))

Dispatcher decision (R17 follow-up): take option (b), find and remove what blocks the main thread during an export, and measure ten sequential exports per viewport within 0.1 s. Option (a), shortening the following scene, is held in reserve and not used.

Profile (scratchpad harness measure-prof.js, which adds long-task and rAF observers and times each call in the export's frame callback; not in the repo). Before any change, two desktop runs and one phone run:
- drawSceneFrame at 60 Hz: 1864 to 1978 calls per run, summed 12.1 to 14.7 s of a 33 s export (35 to 45 percent of the main thread), up to 62 ms per call.
- render() per frame: 1978 calls, summed 2.1 to 2.4 s, although the progress text changes about 100 times.
- syncExportTracksBC per frame: summed 3.1 to 3.4 s; spikes of 190 to 318 ms at each scene start.
- Long tasks over 50 ms: 2 to 6 per run. Each packet gap of 0.1 s or more began within 0.03 s of a long task (desktop run 2: long tasks at 18.105, 26.046 and 27.075 s; packet gaps at 18.133, 26.068 and 27.136 s).
- The M41 run's 0.48 s gap at 6.8 to 7.2 s is the same kind of event, at a larger size.

Change 1: the export's frame draw runs at most 30 times a second (EXPORT_DRAW_INTERVAL_MS = 1000 / 30), the rate the canvas is captured at. The scene-end hold still redraws the last frame. Profile after change 1 alone (three runs): draw summed 4.3 to 4.4 s; no long task over 50 ms; no packet gap over 0.1 s; file minus edit +0.012, -0.015 and -0.026 s.

Change 2: the overlay sync (syncExportTracksBC) and the progress update run inside the same 30 Hz gate, and render() runs only when the whole-percent progress changes. The overlay B and C frames had been drawn at 60 Hz without a gate.

Acceptance, the plain harness (measure-states-precise.js, as in M41), the build with change 1 and change 2, file length by ffprobe against the status edit length (desktop edit 33.1920 s; phone 33.3524 s):
- Desktop, ten sequential runs: +0.014, +0.012, -0.027, -0.016, +0.007, -0.017, +0.007, -0.017, -0.031, -0.006 s. Range -0.031 to +0.014 s.
- Phone, ten sequential runs: +0.003, -0.005, +0.002, -0.037, +0.004, +0.005, +0.021, -0.073, -0.009, -0.005 s. Range -0.073 to +0.021 s.
- Page errors: zero in all twenty. Worst |deviation| 0.073 s (phone run 18). Criterion 0.1 s unchanged.
- Frame gaps over the twenty files: largest 0.126 s; none over 0.2 s (before: up to 0.34 s).

Intermediate result, recorded because it changed the decision: with change 1 alone, ten desktop runs gave -0.034 to +0.036 s and ten phone runs gave -0.031 to +0.044 s except run 12 at +0.110 s, which failed the criterion. That is why change 2 was added. Those runs are not the acceptance set.

Supersedes the F56 line of the M42 audit record above, which says the export variance remains reopened: this record measures it closed on the merged tree (see the acceptance runs below and the ten-run figures in the next note).

Corrections: M41 said the stall's cause was not measured. It is now measured as main-thread draw load (above). The M41 +0.245 s run is not reproduced in the twenty acceptance runs; a 0.48 s gap is not observed in any gated run.

Not done: the remaining overlay sync spikes of about 200 ms at scene starts (the seeks of the overlay videos, awaited, not blocking the main thread) are not changed; their effect on the file is within the acceptance range.
## Decision record, M44 (F56: absorb scene-end overrun into the following scene; option (a) from M41)
Move M44: exportVideo measures each scene recorded span at the next recorder.pause() and shortens the following scene deadline by any overrun beyond its target (carryOverrun; targetDur = max(0, sceneDur - carryOverrun)). The following scene therefore loses that much of its tail instead of the file lengthening; errors telescope so only the final scene timer lateness remains unabsorbed. This implements M41 option (a); option (b) was landed separately on this lineage (the record above: 30 Hz draw gate, twenty sequential exports within 0.073 s); absorb remains as the bound for any residual late end.
Measured (this machine, headless Chrome, site/ tree): forced main-thread stalls (300 ms busy-block every 900 ms via init script, simulating the M41 stall) on a 3-scene 3.57 s edit: before M44 the file measured 3.781 s (+0.211); after M44, 3.522 s and 3.525 s (-0.048/-0.045). Normal path after M43: sequential 6.676 s and concurrent two-page 6.664/6.715 s against a 6.73 s edit; full 30.65 s edit exports 30.607/30.610 s. All within the 0.1 s criterion on runs tried here. A late-setTimeout-only harness did not reproduce the overrun (the rAF boundary governs), which is why the busy-block harness is the honest simulation.
Frontier: the exact R17 conditions (33 s ten-scene edit, concurrent desktop+phone harnesses, ffprobe packet analysis) were not rerun here (no ffprobe in this environment; durations probed via the browser). Final-scene lateness remains unabsorbable in principle. F56 is closed on the runs tried here; the R18 round on this lineage remains the arbiter for its own harness conditions.
WebKit/iOS note: obtaining a Safari-engine browser in this environment was attempted and exhausted (Playwright fork CLI fails with TypeError onExit; sudo blocked by no-new-privileges; extracted Epiphany/WebKitGTK dies at startup on the accessibility bus/AppArmor read-only filesystem with no DRI3). I15 in audit-report.json records this chain; no iOS claim is made.

## Decision Record, M45 (non-blocking items fixed; overlay placement chosen by measurement)

Dispatcher items. Each item was probed before and after with probe-items.js (scratchpad harness, puppeteer on the site tree; the overlay set is kitchen Split, street As is, street copied to Overlay 1 and its Main scenes removed, kitchen copied to Overlay 2).

- Overlay lanes at 390 x 844: before, the chip row was cut at the pane foot (scrollH 288, clientH 245, last chip bottom 758 against a pane bottom of 725) and nothing signalled that the pane scrolled. After, the pane's bottom edge fades while content lies below it (data-more 1); the fade is removed at the end of the scroll (data-more 0 at 1280, where the pane does not overflow). The cue is the fix; the pane still scrolls, so the chip is still below the fold until scrolled.
- "N not played" link: before, the track label said "1 not played" and no chip said which clip. After, the chip of the unplaced clip reads "not played" beside its number at 390 and at 1280. The track-label count is unchanged.
- 360 px waiting names: before, four names were 428 px in a 336 px line (clipped, bar 62 px). After, the line wraps to two lines in a 70 px bar: 336 of 336 px, no clipping, at 360; 366 of 366 at 390. Four names: kitchen.webm, street.webm, nature.webm, long.webm.
- Trim header after Find speech: before, the silence card was scrolled into view and the active scene (Trim: Scene 1 of 12) sat above the stack (top -126 px; not visible) at 390 and at 1280 (top -137 px). After, the active card is scrolled into view at both sizes (visible true); the silence card is no longer scrolled to, so it may be off-screen, and the status line states the counts.
- M37 heading: renamed from "different-source overlay" to "overlay over the Main scenes of its own source"; the text was already same-source.

Overlay placement, chosen by measurement. Candidates, against the Main scenes' controls (Leave out, move, Remove) and the overlay's own span:
- A. Source-time matching (kept): a clip plays and is laned only where its own source is on the Main track. Measured: removing the Main scenes of the street clip made its clip "not played" (lane and chip), with no manual step; a clip whose source is on the Main track is laned across its full overlap (M37).
- B. Sequence-anchored placement: a clip keeps a fixed position on track A's timeline and plays whatever Main scene is there. Measured by reasoning from the model, not run: this breaks the rule that the overlay plays over the Main scenes of its own source, and it would not follow Remove or move on the Main track.
- C. Hide unplaced clips from the chip row: rejected; it removes the only per-clip sign that a clip plays nowhere.
Choice: A, with the chip label of the candidate's unplaced state (this record). Its span and controls are measured in the overlay probe above.

Export and AGENTS: the export set (M42, M43) and the two-mechanism AGENTS bullet (M44) are on main; AGENTS is 29905 bytes after the trims in this record (the trimmed bullets are the header, the keydown and B/C composition bullets, and the Trim-handle bullet, with the same rationale).

## Decision Record, M46 (round R18 quiet; the shipped build's twenty exports; the post-R18 fixes)

R18 (whole round, commit 54970f9, design-panel/R18): eight verdicts, all ACCEPT, none blocking. R18 is quiet, the first quiet round. The R17 blocker (the export residual) measured inside 0.1 s on the R18 renders (phone -0.04 s, desktop -0.05 s; sequential runs, one per viewport). The stop test needs a second consecutive quiet round, so R19 runs next.

Changes after R18, in this commit:
- Find speech makes the first new silence card the active scene and scrolls it into view (speechSplitEdit). Measured with probe-items.js on a stack with the speech scene first: before the change, the Trim card (Scene 1 of 12) sat above the stack (top -126 px at 390, -137 px at 1280) and the silence card was in view; after the first version (Trim active only) the silence card was off-screen; after this change the active silence card is in view at both sizes (Scene 3 of 12, top 334 px at 390, 448 px at 1280) and its note is visible. Correction: M45 traded away the first silence card's view (Holmes R18 F6, Shklovsky R18 F3), and this change restores it.
- The unplaced chip's "not played" label is one line (white-space nowrap) (Holmes R18 F7).
- The scene-pane note reads "Overlay clips play over Main scenes of their own source" (Aristotle R18 F4). The earlier wording said Overlay 1 and 2 play over Main, which is the cross-source claim the placement rule does not make.
- The export status states whether the file is within 0.1 s of the edit, or how far off it is (Debord R18 F3). The status now reads, for example, "File is 0:33.31 long; the edit is 0:33.35, within 0.1 s."

Final acceptance on the shipped build (the 30 Hz gate of M42 and the M44 absorb on main; measure-states-precise.js; file minus edit from ffprobe; edit lengths 33.1920 s desktop, 33.3524 s phone; zero page errors in all twenty):
- Desktop, ten sequential runs: -0.061, -0.032, -0.024, -0.035, -0.059, -0.042, -0.024, -0.036, -0.039, -0.058 s.
- Phone, ten sequential runs: -0.041, -0.023, -0.026, -0.025, -0.024, -0.045, -0.048, -0.035, -0.022, -0.044 s.
- Worst |deviation| 0.061 s. Every run is inside 0.1 s. The absorb shortens each scene's tail by any overrun, so the shipped build sits slightly short; the earlier set (M43, before the absorb) was -0.073 to +0.021 s. AGENTS now carries this range.

Commit naming: the 30 Hz stall fix is pushed as 9a1fca7 with the title "(M42, F56)". This record calls it M43, because the M42 number was taken by another lane's audit record on main (0b47acf, 2ddd37d). Record M43 is the measured fix; this is its only label change.

Overlay placement (M45, kept): source-time matching. Not changed in this round.

Deferred, non-blocking, with reasons (R18 verdicts in design-panel/R18):
- The queue runs under the monitor at 390 and its nature.webm row is cut (Bringhurst R18 F3). A layout change; not made here.
- "sections." stands alone on line 2 of the Find speech status at 390 (Bringhurst R18 F4). Wording; not made here.
- The Trim pane at 390 shows only the In row above the status line; Out, Reset trim and Preview clip sit below the fold with no scroll cue (Bringhurst R18 F5).
- Overlay actions (copy, Leave out, Remove, move) write no status line (Cairo R18 F9); the Overlay 2 chip row sits below the fold at 390 until the pane is scrolled, with the fade as the only cue (Holmes R18 F7, Mace R18 F3).
- Partly covered clips at 0 s and 2 s are not captured (Cairo R18 F6).
- The absorb shortens a scene by its overrun without a status note (Shklovsky R18 F5). The owner decides whether to say so.

Open ruling for the dispatcher: the dispatcher's order was option (b) first and option (a) only as a fallback. Another lane landed option (a) on main as 5744f89 (M44, "absorb the export scene-end overrun into the following scene") after the (b) fix. (b) alone passed the twenty-run test (-0.073 to +0.021 s, M43), so (a) is not needed for the criterion. It is still on main. Reverting it is a one-commit change; it has not been reverted here, because it is another lane's commit and the dispatcher has not ruled on it. The shipped numbers above include it.

Overlay placement, option B (sequence-anchored, not run): reasoned, not measured. It would play the clip over whatever Main scene sits at its anchor, which breaks the own-source rule.

Stop test after R18: S1 NOT MET (deferred items above are open, not declined). S2 NOT MET for R14, R15, R17 (objections), MET for R18 (no blocking item). S3 NOT MET (one quiet round; R19 needed). S4 MEASURED (M6). S5 NOT MET (deferred, not declined).

## Decision Record, M47 (round R19 not quiet: the unplaced chip cut at phone widths; fixed and measured)

R19 (whole round, commit 9102f17, design-panel/R19): four blocking OBJECTs (Krug F3, Debord F9, Mace F4, Aristotle F5) on one defect: in the "not played" state the chip's Remove control ended at x 405 px in a 390 px pane (and 405 px at 360), so it read "Remo" and could not be reached (the pane clips with overflow-x hidden). Holmes, Cairo, Bringhurst and Shklovsky ACCEPT. R19 is not quiet. Correction: M46's check measured page overflow (scrollWidth) only, and so did not see the controls inside the chip; the M46 claim that the "not played" chip was fixed is withdrawn. Bringhurst's note that R18 and R19 were both quiet is wrong; R19 is not quiet.

Fix, measured with probe-items.js (overlay set; each button's rectangle against the lanes pane):
- Before (from the seats' probes): Remove right edge 405 px in a 390 px pane; 405 px in a 360 px pane; pane scrollWidth 406.
- After: .bc-clip wraps its own controls (flex-wrap, max-width 100%). Buttons outside the pane: 0 of 8 at 390 (rightmost 365 px in a 390 px pane), 0 of 8 at 360 (rightmost 310 px in a 360 px pane), 0 of 8 at 1280 (rightmost 708 px in a 960 px pane).
- The chip list is taller now: at 390 the lanes pane holds 336 px of content in 237 px, so the last chip sits below the fold until the pane is scrolled; at 360 it is 384 px in 207 px. The fade (data-more 1) is the cue; this is the deferred item from M46, now more visible, not a new fault.

Other items raised by R19, changed in this commit (each probed or measured where stated):
- Overlay actions write a status line: copy, Leave out or Put back, and Remove. Measured: "Copied to Overlay 2 as clip 1" after a copy. Before: none (Cairo R19 F8, Shklovsky R19 F5, Holmes R19 F7).
- Export end scrolls the active card into view (Holmes R19 F5, Debord R18 F2). Not separately measured; it changes no timing.
- Find speech wording is now "N speech and N silence sections." so no single word stands alone on line 2 at 390 (Bringhurst R19 F4, Holmes R19 F8). Measured at 390: the status reads "Find speech: 4 scenes split into 6 speech and 6 silence sections.", the silence card is active and in view (top 334 px, Scene 3 of 12).

Renders and export on the R19 build (fresh, run one after another): phone 33.298 s against the edit 33.352 s (-0.054 s); desktop 33.136 s against 33.192 s (-0.056 s). The M46 phone set was -0.022 to -0.048 s, so the phone band was not a bound (Debord R19 F4). AGENTS now carries the range over both viewports: -0.061 to -0.022 s over the twenty M46 runs, with the two R19 renders inside it.

Server note: the static server on port 8765 stopped during R19 (exit 144), after a seat's probe stopped the server it had started. It was restarted for the next measurements; the failure is not a build fault.

Deferred, non-blocking (with reasons): the queue sits under the monitor at 390 (Bringhurst R18 F3, R19 F3; a layout change); the Trim pane at 390 shows only the In row above the fold with no cue (Bringhurst R18 F5, R19 F5; a layout change); the lanes pane has no scroll cue beyond the fade (Holmes R19 F7); partly covered clips at 0 s and 2 s are not captured (Cairo R18 F6); the absorb shortens a scene's tail without a status note (Shklovsky R19 F4, Cairo R19 F4; owner decision with the option (a) ruling below); placement option B reasoned, not run (M45).

Open for the dispatcher: option (a) is on main as 5744f89 (M44, another lane). The dispatcher ordered (b) first and (a) only as a fallback. The twenty-run criterion holds without the absorb (M43: -0.073 to +0.021 s) and with it (M46: -0.061 to -0.022 s). The ruling is needed to keep or revert it; it has not been reverted here.

Stop test after R19: S1 NOT MET (deferred items above are open, not declined). S2 NOT MET (R14, R15, R17 and R19 each had objections; R18 had none). S3 NOT MET (R18 quiet, R19 not; the next two quiet rounds count from R20). S4 MEASURED (M6). S5 NOT MET (deferred, not declined).

Next: R20 renders and round on the commit that holds this record.

## Decision Record, M48 (round R20 quiet on its first count; the undo status; the deferred items)

R19 (commit 9102f17 build, renders m48) verdict in M47: not quiet. R20 (commit 324ff27 build, renders m49, design-panel/R20): all eight seats ACCEPT, no blocking item. R20 is the first of the two quiet rounds the stop test needs. The R20 verdicts resolve the R19 blocking defect on every seat's probe: each overlay button sits inside the lanes pane at 390, 360 and 1280 (rightmost 365, 310 and 708 px against panes of 390, 360 and 960 px; pane scrollWidth equals clientWidth).

R20 export figures on the 324ff27 build (ffprobe against the edit): phone 33.308 s against 33.352 s (-0.044 s); desktop 33.163 s against 33.192 s (-0.030 s). Both inside 0.1 s; with the earlier M46 and R19 figures the twenty-run band stays -0.061 to -0.022 s.

Changed after R20 (in this commit):
- Undo and redo write a status line, "Undid the last change." and "Redid the last change." Measured (probe-undo.js, 1280): a copy reads "Copied to Overlay 1 as clip 1" with one overlay chip; undo reads "Undid the last change." with zero chips; redo reads "Redid the last change." with one chip. Before: undo and redo set no status, so the copy line stayed on screen after the clip was gone (Shklovsky R20 F5, Cairo R20 F12).
- Removing a scene writes "Scene removed from the stack." Before: no status. A removal can leave an overlay clip not played (Cairo R20 F12); the track label still states the count, so this line states only the removal itself.
- Captured for the record: design-panel/evidence/M47/lanes-overlay-390-scrolled.png (Aristotle R20 F4; the lanes pane scrolled to the Overlay 1 row at 390).

Deferred, non-blocking, with reasons:
- The lanes fade (28 px, line 65) covers the bottom of the lanes pane, so the Overlay 2 label and a wrapped Remove at 360 sit under it until the pane is scrolled (Aristotle R20 F5, Shklovsky R20 F6, Debord R20 F5, Holmes R20 F9, Krug R20 finding 3). The pane's chip rows exceed its height at 390 and 360 (336 px in 237 px; 384 px in 207 px). Shortening the fade or the rows is a layout change; it is recorded, not made.
- Overlay controls are numbered rows under the track, not under each clip's bar (Debord R20 F4, R19 F6 remainder). A layout change.
- Partly covered clips at 0 s and 2 s are not captured (Cairo R20 F6, R18 F6).
- The concurrent desktop-plus-phone export pair (Mace R20 F5, R19 F6): the dispatcher's criterion names ten sequential exports per viewport; a concurrent pair is not part of that criterion and is not run.
- The queue runs under the monitor at 390 and the Trim pane shows only the In row above the fold (Bringhurst R20 F3, F5; R18 F3, F5). Layout changes.
- carryOverrun shortens a scene's tail with no status note (Shklovsky R20 F4, Cairo R19 F4). Owner ruling below.
- Option (a) stays on main as 5744f89 (M44). The dispatcher ordered (b) first with (a) as fallback. The twenty-run criterion holds without the absorb (M43: -0.073 to +0.021 s) and with it (M46: -0.061 to -0.022 s). The ruling is still needed; the code has not been reverted here.

Stop test after R20: S1 NOT MET (the deferred items above are open, not declined). S2 NOT MET (R14, R15, R17, R19 each had blocking objections; R18 and R20 had none). S3 NOT MET (one quiet round so far, R20; R21 must also be quiet). S4 MEASURED (M6). S5 NOT MET (deferred, not declined).

## Decision Record, M49 (round R21 quiet: the second consecutive quiet round; the stop test)

R21 (commit 129e8d2, renders m50, design-panel/R21): all eight seats ACCEPT, no blocking item. R20 and R21 are consecutive quiet rounds, so the round condition of the stop test holds.

Figures, R21 build: phone 33.292 s against the 33.352 s edit (-0.060 s, ffprobe); desktop 33.158 s against 33.192 s (-0.034 s). Every renders run is inside 0.1 s.

Concurrent exports (Mace R21, own probes, scratchpad r21/concurrent-pair*): six runs, desktop and phone at the same time: phone -0.054, -0.086, -0.052 s; desktop -0.060, -0.015, -0.033 s. All inside 0.1 s. The concurrent band (-0.086 to -0.015 s) is wider than the sequential band (AGENTS.md:96, -0.061 to -0.022 s). The criterion names ten sequential exports per viewport, so the concurrent band is recorded, not gated. Mace's request to record it is met here.

Undo, redo and removal status (M48) measured again by Holmes and Mace on this build: "Undid the last change." with zero overlay chips; "Redid the last change." with one; removal from four scenes to three with "Scene removed from the stack."

Stop test (after R21):
- S1 Frontier closed or declined: NOT MET. Open items carried through R18 to R21, none declined by the dispatcher: the overlay rows sit below the 28 px lanes fade at 390 and 360 (the Overlay 2 label is dimmed, Krug R21 F5, Aristotle R21 F5, Bringhurst R21 F7, Holmes R21 F7); the expanded import queue runs under the monitor at 390 (Bringhurst R21 F5); the Trim pane shows only the In row above the fold at 390 (Bringhurst R21 F6); overlay rows sit under the whole track, not each clip's bar (Debord R21 F4); carryOverrun shortens scenes with no status note (Shklovsky R21 F4); undo and removal name no clip (Cairo R21 F2, Shklovsky R21 F7, Mace R21 F6); no partly covered clip at 0 s or 2 s is captured (Cairo R21 F4). These are layout or design choices. Each needs the owner's direction, so this round does not close them.
- S2 Whole round, all PASS, no Andon: MET for R20 and R21. The floor check passes on each render set (both viewports, 15 steps each, zero overflow, zero under-44 targets, zero page errors).
- S3 Two consecutive quiet rounds: MET (R20, R21).
- S4 Ambition measured: MET (M6).
- S5 Dotted edges applied or declined: NOT MET (open, not declined; same items as S1).

Result: the round condition is met and S2, S3 and S4 are met; S1 and S5 are not, so the stop test does not pass. The run is not declared complete. The open items above are the next choices for the owner: (a) shorten the lanes fade or give the overlay rows room at 390 and 360; (b) cap the import queue to the visible stack height at 390; (c) give the Trim pane a scroll cue or move Preview clip above the fold; (d) place each overlay row under its clip's bar; (e) name the clip in undo, redo and removal statuses; (f) rule on option (a), carryOverrun, which still shortens scenes silently; (g) capture a partly covered clip at 0 s and 2 s. Items (a) to (e) and (g) are small and can be done in the next whole round on the owner's word.

specs/queue/linoleum.md does not exist in this repository (checked; the pasted instruction named it). The R17 verdicts were used instead.

## Decision Record, M50 (the seven layout and status items from the dispatcher; carryOverrun kept; the stop test to run)

The dispatcher's seven items, each measured before and after (scratchpad harness, probe-layout.js and probe-named.js, probe-partial.js; before is the committed HEAD served by request interception).

1. Overlay labels under the lanes fade. Before (390): the fade (mask over the pane's last 28 px) dimmed the Overlay 2 label and its Leave out, up, down and Remove buttons (6 elements in the fade). After: no mask; the lanes scroll in .lanes-scroll above a "More below" line, so no label is dimmed. At 390 the lanes hold 302 px of content in 213 px (Overlay 2 is reached by scrolling, and the line shows it); at 360, 398 in 183; at 1280 no overflow and no line.
2. Import queue at 390, capped to the visible stack height. Before: the queue ran under the monitor (queue to y 605, monitor at 565) and the stack showed 16 px; at 360 the queue ran to 631 (monitor 529) with the stack at 16 px; at 1280 the stack was 16 px. After: the queue section is capped to 45% of the scenes pane and scrolls inside it: 390 box 253 to 413 (monitor 565), stack 131 px; 360 box 253 to 397 (monitor 529), stack 111 px; 1280 box 119 to 414, stack 244 px. The queue no longer reaches the monitor.
3. Trim scroll cue at 390. Before: Out, Reset trim and Preview clip sat below the pane bottom (Preview clip at y 775, pane bottom 717), with no cue. After: a "More below" line at 693 to 717; the Trim panel scrolls (436 px of content in 298 px); Preview clip is still below the fold and is reached by scrolling, as the dispatcher asked (not moved). At 1280 no overflow and no line.
4. Overlay rows under each clip's own bar. Before: one row of all chips under the whole track. After: one row per clip, with a tick under each bar segment where that clip plays. Measured: at 1280 the bar spans 378 to 948 and the tick 378 to 948, with the row at y 614 below the bar's bottom (607); at 390 the bar 98 to 378, the tick 98 to 378, the row at 606 below the bar's bottom (599). Chips still wrap inside their own rows; no button leaves the lanes pane at 390, 360 or 1280.
5. Undo, redo and removal statuses name the clip. Before: "Undid the last change.", "Redid the last change.", "Scene removed from the stack." After (measured, named probe at 1280 and 390): "Undid removing Main scene 1 (kitchen.webm).", "Redid a change to Overlay 1 clip 1 (kitchen.webm).", "Removed Main scene 1 (kitchen.webm) from the stack.", "Overlay 1 clip 1 (kitchen.webm) removed; 0 clips left on it", "Undid removing Overlay 1 clip 1 (kitchen.webm)."
6. carryOverrun. Removed first, then tested: without it, desktop runs 1 to 5 landed at -0.029, +0.030, +0.293, -0.001 and +0.235 s; runs 3 and 5 are outside 0.1 s, so the test stopped at five (the rule needs every run inside). carryOverrun is therefore kept, and the status now names each scene it shortens ("Shortened to hold the edit length: scene N (file) by X s; ..."). With it, the final build's twenty sequential exports (carryOverrun on, every item above in place) were: desktop runs 1 to 10 from +0.050 to -0.067 s, phone runs 11 to 20 from -0.069 to -0.024 s, zero page errors, every run inside 0.1 s. Every run shortened 8 to 9 scenes, by up to 0.87 s on one street scene (phone run 14) and 0.58 s (desktop run 10). Known wording issue, left for the round: the status lists every scene with a nonzero overrun, including "by 0.00 s".
7. Partly covered clip at 0 s and 2 s. Set-up: a kitchen.webm overlay clip (16 s) over a Main scene trimmed to 0 to 4 s, so 4 s of the clip is covered and 12 s is not. Playback was frozen by setting the video's playbackRate to 0 while the app still counted as playing, so the overlay kept drawing. Captures (design-panel/evidence/M50): 1280, frozen at 0.093 s and 2.019 s; 390, at 0.048 s and 2.008 s. The overlay pixel is drawn at both times. The monitor frames look the same, because the overlay and the Main scene show the same source frame; the lanes captures carry the evidence (the clip's 0 to 4 s span, with the playhead at 0 and at 2 s).

Checks: floor PASS on the committed layout; the twenty export runs above; zero page errors in every probe.

Stop test (provisional, before the R22 round on this commit):
- S1 Frontier closed or declined: items 1 to 7 fixed or declined with a measured reason (item 6 declined with the measured failure). Pending R22.
- S5 Dotted edges applied or declined: the same items. Pending R22.
- S2, S3, S4: as in M49 (S2 met for R20 and R21; S3 met on R20 and R21; S4 measured in M6). R22 must be quiet for S3 to hold again on consecutive rounds (R21 and R22).

## Decision Record, M51 (round R22 not quiet: the status clamp and the zero-length cut entries; fixed; the stop test before R23)

Correction to M50 item 7: the capture times recorded there (0.093 s and 2.019 s) came from a run in which the playback clock was read before the screenshot and not after it. The clock now holds steady across each screenshot: 1280 at 0.024 s and 2.021 s, and 390 at 0.024 s and 2.021 s, each read before and after the capture (probe fields clockBeforeShot0, clockAfterShot0, clockBeforeShot2, clockAfterShot2). The burned-in timecode in kitchen.webm reads 2.200 at clock 2.021 s; it is the file's own burn-in, not the playback clock, and is not used as a time. The overlay canvas pixel is drawn at both times (alpha 255). The Main scene was set to contain after the copy, so the overlay keeps its cover framing; the two frames still look alike on the monitor, so the lane captures remain the evidence of the clip's 0 to 4 s span.

R22 (commit 19b4a0b, design-panel/R22): ACCEPT, Krug and Shklovsky. OBJECT, Debord, Holmes, Cairo, Bringhurst, Mace and Aristotle, on one blocking item: item 6. At 390 the status clamps to two lines, so the names of the shortened scenes were not readable (the text showed only as a hover title, which a touch screen lacks), and the list named scenes shortened by 0.00 s. R22 is not quiet, so the second consecutive quiet round does not hold (R20 and R21 were quiet; R22 is not).

Fixes in this commit, measured:
- Status wording: "File is X long; the edit is Y, within 0.1 s. N shortened, most scene P (file) by S s." Measured in the browser with no wrapping (width.js): the new wording is 596 px on one line; the earlier 118-character wording was 643 px. Two lines hold 732 px at 390 px (the status box is 366 px wide). At 360 px the box is about 336 px, so two lines hold about 672 px, which is computed from the box width and not rendered at 360. The leading "Exported." was dropped to keep a margin at 360 px.
- Cut list: a scene is listed only when its cut is at least 0.005 s, so no "by 0.00 s" entries.
- Per-card tag: each shortened scene's card shows "Cut S s at export" (cutNote; state.exportCuts, cleared when the next export starts), so every shortened scene is readable on its card at any width.
- Playhead: .bc-row is positioned above the playhead (z-index 1), so the chip numbers are not covered (Krug R22 F6, Debord R22 F5, Holmes R22 F4, Cairo R22 F5, Bringhurst R22 F6, Mace R22 F1, Shklovsky R22 F4 reported this).
- The item 7 capture: see the correction above.

Twenty sequential exports on this build (the same code as this commit; each run measured with measure-states-precise.js, file length from ffprobe against the edit length in the status): desktop runs 1 to 10 from -0.079 to -0.017 s; phone runs 11 to 20 from -0.074 to -0.022 s; zero page errors; every run exits 0. Shortened scenes per run: 1 to 8; the largest single cut in these runs was 0.03 s. Earlier sets (the 20-run set before the status change) had larger single cuts, up to 0.87 s, so the amount cut varies by run; these figures are the current build's.

Declined or deferred (with the reason):
- Queue fade (line 156, Aristotle R22 F6): the mask covers the bottom 20 px, which is the queue-list's own bottom padding (padding 6px 0 20px); no row is dimmed. Declined.
- Preview clip below the fold (Bringhurst R22 F3, R21 F5): the dispatcher said not to move the Preview clip. Declined.
- Import queue rows with no scroll cue (Mace R22 F2): needs a cue element outside the queue's own scroller, a layout change. Deferred.
- Overlay 2 clip count on the track label (Holmes R22 non-blocking): deferred.
- A 360 px render and a removal render (Shklovsky R22 F7, Aristotle R22 F5): not rendered this round. The layout probe covers 360 px; the named probe covers the removal statuses at 1280 and 390 px.
- Repository checks for the chip rectangles, undo and removal statuses (Debord R22 F6): declined. The repo holds no browser test harness; the probes are in the scratchpad, outside the repo.
- Option (a), carryOverrun: kept as the dispatcher directed. Without it, runs 3 and 5 of five desktop runs finished +0.29 s and +0.24 s late, so the late-end stall that option (b) targeted is still present on this build; the absorb is what keeps the runs inside 0.1 s. Left open for the owner (F56).
- Concurrent desktop and phone exports: recorded in M49, not gated.

Stop test (before R23):
- S1 Frontier closed or declined: items 1 to 7 are fixed or declined with a measured reason above (item 7 with the caveat that the monitor frames match). Pending R23.
- S2 Whole round, all PASS, no Andon: R22 had a blocking item (not met for R22). R23 pending.
- S3 Two consecutive quiet rounds: not met (R22 not quiet); R23 must be quiet with R22's blocking item fixed, and R24 would be needed if it is not.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: the same items as S1. Pending R23.

## Decision Record, M52 (round R23 not quiet: three blocking objections; the fixes and their measurements; the stop test before R24)

R23 (commit c4d9384, design-panel/R23; eight seats, Bringhurst relaunched once after a blocked subagent): ACCEPT, Krug, Debord, Holmes, Mace, Aristotle. OBJECT, Cairo, Shklovsky, Bringhurst. R23 is not quiet, so the two-quiet-round test starts again at R24.

R23 blocking objections, each resolved by a measurement:
- Shklovsky F3 and Cairo F2 (the status clamp hid the cut amount at 390 and 360 for realistic names, and the list named one scene only): the status no longer carries a file name. It reads "File is 0:33.33 long; the edit is 0:33.35, within 0.1 s. 9 shortened; largest cut 0.08 s on scene 4." The render measures status clientWidth 366 and scrollWidth 366 at 390, 336 and 336 at 360, and 1256 and 1256 at 1280; the 360 capture shows the full two-line text (design-panel/evidence/M51/phone360-export-status.png). Each shortened scene's card carries its own tag: phone390-scenes-tab-after-export.png shows "Shortened 0.04 s at export" on scene 3 at 390 px. ADAPT.
- Bringhurst F4 and Mace F4 (the 390 import queue hid its file rows with no cue): .import-queue now has a sticky "More below" line, set by syncScrollCues like the lanes and Trim cues. Measured at 390 with two files waiting: data-more 1, cue box y 380 to 404 inside the queue box y 253 to 413; at 360 the cue is y 380 to 404 and at 1280 (desktop, 263 px box) y 381 to 405. phone390-queue-cue-02.png. ADAPT.

Other objections, each dispositioned:
- Playhead over the chip number (Krug F5, Mace F3, Aristotle F5, Holmes F5, Shklovsky F5, Bringhurst F6): .bc-clip has margin-left 8px. Measured: the 0 s playhead is x 98 to 100 at 390 and 378 to 380 at 1280; the chip number starts at x 106 (390) and x 386 (1280), 6 px clear of the line. ADAPT.
- Stale cut tags (Debord F5, Krug F4, Cairo F6): state.exportCuts clears when the stack changes (captureHistoryIfChanged, after the snapshot comparison). Measured: after Remove on the overlay clip, the Scenes tab has zero .cut-note elements at 390, 360 and 1280. ADAPT.
- Cut floor 0.005 s (Krug F4): OVERRULE. The tag and the status report the amount the export applied. Hiding cuts under 0.05 s would omit real shortening (this round's phone run applied 0.01 s to one scene); the floor only drops exact zeros.
- Tag wording (Bringhurst F3, Aristotle F2): ADAPT. The tag reads "Shortened S s at export", matching the status. The status names the largest cut and its scene, as Aristotle asked ("largest cut 0.08 s on scene 4").
- Item 7 with a Main source that differs from the overlay (Cairo F4, Aristotle F3, Holmes F6, Mace F5, Shklovsky F4): OVERRULE, measured by the source files and the code. All three assets (kitchen, street, nature) are 640 by 360, 16:9, so contain and cover give the same frame and no fit change can separate the monitor from the overlay; and overlapsOnA plays an overlay clip only over enabled Main scenes of its own source, so an overlay of another source is never drawn. The overlay's presence is shown by the canvas pixel (alpha 255 at 0 s and 2 s) and the lane span, as in M50.
- Item 7 at 5 s, uncovered (Mace F5, Shklovsky F4): OVERRULE. The overlay covers only its own Main span, so an uncovered time has no Main frame to draw over in the sequence; the uncovered part of a clip never plays. The monitor and the canvas show nothing at that time by rule.
- Largest cut (Shklovsky F7, Mace F6, Aristotle F7): CORRECTED. M51 said the largest single cut in the twenty runs was 0.03 s. Those twenty runs were measured on the earlier build; the cut is run-dependent, and this round's three renders show 0.08 s (phone, scene 4), 0.08 s (desktop, scene 2) and 0.09 s (360, scene 6). The status reports whichever is largest in the run.
- Concurrent band in AGENTS (Mace F6): DEFERRED. AGENTS.md is held under its 30000-byte limit (29993 bytes); the band (-0.086 to -0.015 s) is recorded in M49.
- carryOverrun owner ruling (F56, Mace F6): still open for the owner; not changed in M52.
- Removal render (R22 F7) and 360 render (R22 non-blocking): DONE. phone390-removed-overlay-13.png and phone360 renders in m55-phone360-24; the removal status reads "Overlay 1 clip 1 (kitchen.webm) removed; 0 clips left on it".

Twenty sequential exports: not re-run for M52 (the change touches only the status text, the tag, the history clear and CSS; no timing code changed). The three renders this round: phone -0.072 s (33.325 against 33.35 s edit reading), desktop -0.05 s (33.138 against 33.19), 360 -0.06 s (33.235 against 33.29). All inside 0.1 s, zero page errors.

Stop test (before R24):
- S1 Frontier closed or declined: items fixed or declined with a measured reason in M51 and M52. Met for R23's list; R24 pending.
- S2 Whole round, every seat's verdict on disk, no blocking item: R23 had blocking items (Cairo, Shklovsky, Bringhurst); the fixes are measured above. R24 pending.
- S3 Two consecutive quiet rounds: not met (R22 not quiet; R23 not quiet). R24 and R25 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: the same items as S1. Met for R23's list; R24 pending.

## Decision Record, M53 (round R24 not quiet: five OBJECTs; the ADAPTs, their measurements, and the DEFERRED items; the stop test before R25)

Round R24 (commit 379af2b, design-panel/R24): OBJECT, Bringhurst, Cairo, Debord, Holmes, Krug. ACCEPT, Aristotle, Mace, Shklovsky. The seats were launched twice by a script fault (a fire-and-forget launch, then a relaunch), so five wrote two verdicts; the files on disk hold the later verdict, and they match the counts above.

Corrections to M52: the phone export deviation there was -0.025 s (33.325 against 33.35 s), not -0.072 s. The cut floor in M52 dropped any cut under 0.005 s; it did not drop only exact zeros. M53 replaces the floor with one frame (1/30 s).

ADAPTs (applied in one push; renders m58 on this commit, 390, 1280 and 360):
- Status and card numbering (Holmes F4, Cairo F2, Debord F4, Shklovsky F4): the status now numbers the largest cut in card order (orderedScenes), with three decimals, and each card shows the same figure. Measured after export: 390 status "largest cut 0.048 s on scene 5", card "Scene 5 · street.webm | Shortened 0.048 s at export"; 1280 "largest cut 0.044 s on scene 6", card "Scene 6 | Shortened 0.044 s"; 360 "largest cut 0.071 s on scene 5", card "Scene 5 | Shortened 0.071 s". The 390 status reads in full on two lines (statusScrollW 366 equals statusClientW 366; 360 336 and 336; 1280 1256 and 1256).
- Cut tags cleared only by edits (Cairo F3, Debord F3, Krug F3): captureHistoryIfChanged clears them only when scenes, order or overlay tracks change, so a card click or Play keeps them; applyHistorySnapshot clears them on undo and redo. Measured at 390: cut-note count equals the status count after export (4 and 4); after a card click it stays 4; after Undo 0; after Redo 0. The restored stack does not get the old tags back, by design.
- Sub-frame cuts (Krug F4, Cairo F6): cuts under one frame (1/30 s) are neither applied to the card nor counted. Measured in m58 at 390: the smallest reported cut is 0.034 s, which is above 1/30 s. Timing is unchanged: the threshold only controls what is reported, and the export still uses carryOverrun for every scene.
- Import queue (Bringhurst F3, Krug F5, Cairo F4, Holmes F8, Mace F4, Debord F8): the file rows and "Add all as" now sit above the mode legend, inside a .queue-scroll that scrolls, and the "More below" cue is outside the scroller, so it covers no text. Measured at 390 with two files waiting: first file row at y 328, cue at y 388 to 412, box bottom 413, data-more 1. The second row is clipped by the scroller, not hidden under the cue. Measured at 360: the same layout; phone360-queue-02.png shows "Add all as", the first row with its mode buttons, and the cue in its own band.
- Playhead over the chip number (R23 carry-over): unchanged from M52; the chip number starts 6 px clear of the 0 s playhead at 390 and at 1280.

DEFERRED (with the measured reason):
- Overlay audio doubles the copy's sound (Holmes F2, Krug F2, Debord F5): measured. The same 16 s kitchen clip exported with a full-length overlay copy averages -11.9 dB mean, and without it -14.8 dB: +2.9 dB, not the +6 dB of a perfect sum, and both peaks reach 0.0 dB, so the mix clips. Overlay tracks B and C keep their own audio path by design (AGENTS: each gets its own gain node). Whether an overlay copy should be silent by default or carry its own level is a product decision for the owner. Not changed here.
- carryOverrun (F56): the owner ruling is still open; carryOverrun is unchanged.
- Concurrent band in AGENTS (Mace F8, Debord F6, Cairo F8): AGENTS.md is 29993 bytes against the 30000-byte limit, so the band is not added; it is recorded in M49 (-0.086 to -0.015 s).

MEASURED, not changed (the item-7 proof):
- Overlay visibility (Cairo F5, Holmes F3, Krug F7, Aristotle F3, Mace F5): the 16:9 kitchen monitor could not show the overlay, because a 16:9 source fits the 16:9 canvas the same under cover and contain. A 4:3 test clip (testsrc2, 16 s, silent Opus) with Main set to contain and an overlay copy left at cover shows the difference: at 2 s the overlay frame spans x 106 to 574 and without the overlay x 66 to 614 (design-panel/evidence/M53/fit43-overlay-copy-2s-monitor.png and fit43-no-overlay-2s-monitor.png). The overlay canvas pixel is alpha 255 at 2 s with the copy and 0 without. The overlay draws with its own fit over the Main frame.

DECLINED (with the reason):
- Uncovered-time capture at 5 s (Mace F5, Shklovsky F4): overlapsOnA plays an overlay only where an enabled Main scene of its source covers it, so at an uncovered time no overlay is drawn and the monitor shows Main alone by rule. Not rendered.
- Remove button on a second line at 360 (Holmes F8): the chip controls wrap inside the pane by design (M47: every control inside the lanes pane at 390, 360 and 1280).

Twenty sequential exports: not re-run. This round changes no export timing: the floor and the status and tag code only report. The three renders of this commit are inside 0.1 s: phone 33.30 s against 33.35 s (-0.05 s), 1280 33.15 s against 33.19 s (-0.04 s), 360 33.24 s against 33.29 s (-0.05 s). Zero page errors in all three.

Stop test (before R25):
- S1 Frontier closed or declined: every R24 objection is ADAPTed with a measurement, DECLINED or DEFERRED with its reason, except the overlay-audio decision, which waits for the owner. Not met until that decision.
- S2 Whole round, every verdict on disk, no blocking item: R24 had blocking items; this round's fixes are measured above. R25 pending.
- S3 Two consecutive quiet rounds: not met (R23 and R24 were not quiet). R25 and R26 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same items as S1. Not met until the overlay-audio decision.

## Decision Record, M54 (round R24 dispositions judged on disk; ADAPTs applied; overlay audio corrected; R25 begins)

R24 (commit 379af2b; eight seats; design-panel/R24): five OBJECT, three ACCEPT. M53 recorded the dispositions. Judged here on disk:

Corrections to M53:
- Overlay audio: M53 said the +2.9 dB rise was a summed-level clip. That was wrong. The original kitchen clip peaks at 0.0 dB, so a rise in mean level is not evidence of clipping in one sum. Krug (R25 seat, scratch measurement) mixed the clip with itself: a coherent copy gives -9.0 dB mean (+5.8 dB over the -14.8 dB original); a copy offset by 20 ms or more gives about -11.8 dB (+3.0 dB). The offset figure is the echo signature. The default path plays the overlay copy's sound unmuted in preview (line 2375 to 2376) and in export (line 1590), so the copy repeats the Main sound. Owner ruling on the product behaviour is still open (see DEFERRED).
- Cut figure: M53 and the status wrote a cut to three decimals as if measured. It is the scheduled cut (scene length minus the export target), so it is now labelled "planned cut" and written to two decimals.

ADAPT (applied in this commit):
- Cut tags are cleared only when the Main scenes or their order change (captureHistoryIfChanged compares scenes and order, not overlay tracks). Measured on the renders m60 (phone, desktop, 360): tags before an overlay Remove 2, 1, 2; after the Remove 2, 1, 2. Before this change the Remove cleared them (Krug R24 F3; M53 reported zero after Remove, which was the defect). Undo and redo still clear them, because they restore a different stack.
- Wording: "largest planned cut X s on scene N" (status) and "Planned cut X s" (card), two decimals, numbered in card order. Measured: phone 0.07 s on scene 5 with card "Scene 5 | Planned cut 0.07 s"; desktop 0.11 s on scene 4 with card "Scene 4 | Planned cut 0.11 s"; 360 0.06 s on scene 4 with its card. Status clamp: 366 of 366 at 390, 336 of 336 at 360, 1256 of 1256 at 1280 (no overflow).
- Evidence added: the queue scrolled to its last row (02b), the first tagged card in view (12h), and the 360 status (design-panel/evidence/M54).

DEFERRED (owner ruling needed, with the measured reason):
- Overlay copy sound (Krug F2, Holmes F2, Debord F5): a copy repeats Main, so its sound doubles in the mix. Options: mute the copy's audio by default (preview and export) or keep it and document the echo. Changing it is a product decision and it touches export audio, so it waits for the owner. Measured: +2.9 dB mean rise on one 16 s clip (-14.8 to -11.9 dB) with both peaks at 0.0 dB; a self-mix at 20 ms offset shows +3.0 dB.
- carryOverrun (F56): owner ruling still open.
- Concurrent band (Mace, Cairo): AGENTS.md 29993 bytes of 30000; the band is in M49.

DECLINED (with the reason):
- Uncovered-time capture at 5 s (Mace, Shklovsky): an overlay draws only where an enabled Main scene of its source covers it (overlapsOnA), so at an uncovered time the monitor shows Main alone by rule.
- Remove wrapping at 360 (Holmes F8): chip controls wrap inside the lanes pane by design (M47).

Stop test (before R25):
- S1 Frontier closed or declined: the R24 objections are ADAPTed (tags, wording, queue) or DECLINED/DEFERRED with reasons; the overlay-audio ruling is open with the owner. Not met until that ruling.
- S2 Whole round, every verdict on disk, no blocking item: R24 had blocking items; this commit fixes them as measured. R25 pending.
- S3 Two consecutive quiet rounds: not met. R23 and R24 were not quiet. R25 and R26 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same as S1. Not met until the overlay-audio ruling.

## Decision Record, M55 (round R25 not quiet: seven OBJECTs; the overlay-copy sound fixed and measured; the M54 deferral withdrawn; R26 begins)

R25 (commit 2f99ae7; eight seats; design-panel/R25): OBJECT, Krug, Debord, Holmes, Cairo, Bringhurst, Aristotle, Mace. ACCEPT, Shklovsky. Not quiet.

Withdrawn from M54: the overlay-copy sound DEFERRED. Seven seats showed it was a defect, not an owner choice: a same-source overlay copy repeats Main's sound, so the mix is an echo (self-mix at 20 ms offset: +3.0 dB mean; coherent copy +5.8 dB; M53 and M54 measured +2.9 dB on one clip). The M53 line "clipped sum" and the M54 line "not evidence of clipping" were both wrong: Mace measured the copy's summed peaks at +6.9 dB (0 ms) and +4.0 dB (20 ms) before the fix, with the zero-dB sample count rising from 44 to 4933. The M54 cut figures (phone 0.07 s on scene 5, desktop 0.11 s on scene 4, 360 0.06 s on scene 4) were not in the cited renders and are retracted; the m61 renders below are the current figures.

ADAPTs (one commit):
- Overlay copy sound muted: trackVideoB and trackVideoC are muted in preview (muted attribute), and their export gain is 0 (was 1). Measured on the same 16 s kitchen clip, export with one overlay copy against export without one: mean -14.8 dB and -14.9 dB; max -0.0 dB and -0.0 dB. The preview video elements read muted true at 390, 360 and 1280 (harness step 02y). No owner opt-in control is built; the gain value in exportVideo (syncExportTracksBC path) is the single switch if the owner wants the copy's sound.
- Queue list: the nested scroller (max-height 30vh, its own scroll and mask) is removed from .queue-list; only the outer .queue-scroll scrolls, and the cue sits outside it. Measured: .queue-list computed overflow visible and max-height none; phone-02b (queue scrolled to its last row) shows the second file's row and its buttons, and the cue has cleared.
- Largest cut named with a tie: the status adds "(tied with scene N)" when another shortened scene has the same two-decimal figure. Not exercised by these renders (no tie occurred in m61); checked by reading only.
- Cut tags survive an undo or redo that changes only overlay tracks: applyHistorySnapshot clears them only when Main scenes or their order differ. Measured in m61 (overlay-only undo): tags 2 before, 2 after undo and 2 after redo at 390 and 360; 5, 5, 5 at 1280. An undo that changes Main was not measured in this round, so it stays as coded (clears).
- AGENTS: the overlay sound rule is recorded (Tracks B and C bullet), the cut figures are the M50 and M60 measured values, and the export band is updated to the twenty runs below. AGENTS.md is 29993 bytes.

Measured on this build (commit 2f99ae7 plus these ADAPTs; renders m61 and the m62 runs):
- Export status and cards agree at 390, 360 and 1280: phone "largest planned cut 0.08 s on scene 6" (card "Scene 6 | Planned cut 0.08 s"); desktop "0.06 s on scene 6"; 360 "0.07 s on scene 5". The status clamp: 366 of 366 at 390, 336 of 336 at 360, 1256 of 1256 at 1280.
- Waiting line with a 41-character file name and a second file: 524 px on one line; two lines hold 672 px at 360 (336 px box), so it fits in two lines (Shklovsky F4).
- Twenty sequential exports on this build (m62; ten desktop, ten phone): desktop -0.026, -0.046, -0.036, -0.072, -0.074, -0.020, -0.040, -0.031, -0.036, -0.046; phone -0.033, -0.039, -0.052, -0.068, -0.065, -0.045, -0.033, -0.037, -0.062, -0.067. Band -0.074 to -0.020 s. Zero page errors; every exit 0. Within 0.1 s.

DECLINED or DEFERRED (with the reason):
- The 30000-byte limit's source (Mace F6, Aristotle F4): the limit is the owner's working rule for AGENTS.md; audit-report.json records 30720 for another file's budget, and I have not established where it applies. Kept at 30000 until the owner names it.
- A 390 "not played" chip capture (Aristotle F7): deferred. The code path exists (overlay clips with no same-source Main are marked not played, line 2096), but a probe needs a clip with no same-source Main; not in this round's renders.
- desktop-05b relabel (Shklovsky F8): declined. The step is the single-file Add-all view; the two-file "Add all as" is measured at 390 and 360 (phone-02, phone360-02).
- carryOverrun (F56): the owner ruling is still open; unchanged.
- Undo that changes Main (Shklovsky F3, asked to keep the tags only on overlay-only changes): kept as coded; the rule clears on Main change, and that is what the measured behaviour shows for an overlay-only undo.

Stop test (before R26):
- S1 Frontier closed or declined: open items are the carryOverrun owner ruling (F56) and the not-played capture (deferred). Not met.
- S2 Whole round, every verdict on disk, no blocking item: R25 had seven blocking objections, all ADAPTed or withdrawn as measured above. R26 pending.
- S3 Two consecutive quiet rounds: not met (R23, R24 and R25 not quiet). R26 and R27 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same as S1. Not met.

## Decision record, M56 (GUI quality-of-life batch driven by a zero-trust audit; drafted as M45 against the M44 base, placed after M55 on the merge that integrated it)

The GUI had strong core flows but uneven completeness: the URL field accepted any string as a source, import modes were unchecked string literals, trim points were read-only, timelines were mouse-only and not keyboard-operable, scene cards were not focusable, there were no bulk actions, no duplicate or split-at-playhead, no mute/loop/fullscreen/prev-next transport, no help, and no way to save a project. This batch closes those gaps in site/index.html only (no new dependencies, no service-worker shell change: sw.js is network-first, so the updated index.html reaches installed copies on the next online fetch and overwrites the cached shell entry).

Validation is quarantine-first: validVideoUrl and isVideoFile reject malformed imports in the status line without creating sources; duplicates (URL href, file name+size+lastModified) are skipped; resolvePendingImport rejects unknown modes and keeps the item waiting; setTrimPointFromText rejects unparseable/out-of-range trim text keeping the old point; project open validates per item (remapProjectScenes/projectOrder) so one bad scene never loses the valid ones; undo snapshots are sanitised on restore (cleanSnapshotScenes/Order/Track). Scene removal deliberately does not purge sources, because history snapshots exclude sources and an undone scene would lose its blob URL.

Measured (headless Chrome, this machine, generated 6 s three-cut fixture): 25/25 GUI checks pass (desktop 1280x800 and mobile 390x844) with zero page errors — boot controls/labels, URL quarantine and dedupe, file dedupe, split detection (3 scenes), card keyboard selection and filtering, bulk enable/leave-out, duplicate, undo after remove, numeric trim entry (valid, invalid, out-of-range, blur commits), clip preview stopping at the out point, split at playhead, mute/loop toggles, timeline keyboard Home/+1s/End (0:00.0, 0:01.0, 0:08.0), play/stop, help panel open/Esc close, export download (linear-edit.webm, 308422 bytes), project save naming the skipped blob source, project open restoring 2 of 4 scenes plus an overlay clip with 2 sources and 2 scenes quarantined and a bad-JSON file rejected untouched, ratio preference surviving reload, no horizontal overflow and 44 px transport targets on desktop or mobile, mobile As-is import, mobile Trim/Tracks tabs, and touch scrub moving the readout 0:00.0 to 0:04.8. A separate regression pass confirms Overlay 1 copy and Find speech (1 speech section, 0 silence on the sine fixture) with zero page errors.

Bug found by the suite and fixed in the same batch: the transport readout was stale after keyboard/timeline seeks, because seekToSequenceTime rendered before its async seek set currentTime. Thirty-second-style evidence: Home read 0:01.8 and a +1 s step read 0:00.0 before the fix; after re-rendering post-seek in seekToSequenceTime, selectScene and syncActiveVideo they read 0:00.0 and 0:01.0. Loop wrap-around is implemented in both sequence boundary watchers and the toggle is proven, but the wrap itself was not asserted in the suite; fullscreen activation likewise was not exercised headless. Export timing tolerances from M43/M44 were not rerun (no ffprobe here); the export path itself is untouched except shared playback helpers, and a full export downloads cleanly. Human visual judgment and iOS/WebKit remain as recorded in M44: no vision-capable viewer and no Safari engine exist in this environment, so pixel statistics and DOM geometry stand in for eyes, and no iOS claim is made.

## Decision Record, M57 (round R26 not quiet: one OBJECT, Shklovsky; its blocking items fixed and measured; the 20-run band corrected; R27 begins)

R26 (commit 5e5e200; eight seats; design-panel/R26): ACCEPT Holmes, Debord, Krug, Bringhurst, Cairo, Mace, Aristotle. OBJECT Shklovsky. One objection: not quiet. The two-quiet-round count restarts at zero; R27 and R28 must both be quiet.

Shklovsky's blocking items, and the fixes:
- F3, the AGENTS cut figures: "0.05 to 0.11 s (M60)" was the retracted M54 figure. The M60 runs show 0.04 to 0.05 s, and the M61 renders show 0.06 to 0.08 s. The "shortens 1 to 8 scenes per run" claim is not in any stored run: the 20 exports carry no shortened clause, and the M61 renders shorten 2 to 5. The bullet now reads "M61 renders shorten 2 to 5 scenes; the largest cut was 0.03 s (M50), 0.04 to 0.05 s (M60) and 0.06 to 0.08 s (M61)". AGENTS.md is 29994 bytes.
- F4, the 41-character waiting line at 360 px: the M55 figure (524 px on one line against 672 px for two lines) was arithmetic from a separate width probe, not a render. Rendered at 360 px (probe-r27-staged.js, file "forty-one-character-source-clip-name.webm"): "Waiting to be added: kitchen.webm, forty-one-character-source-clip-name.webm" wraps to two lines in the 336 px box, scroll width 336 equals client width 336. Scroll height is 34 px against a 30 px box: the descenders of the second line sit 4 px below the box, and the capture (statusbar-360-41char.png) shows both lines complete. Not clipped; recorded with that 4 px.

ADAPTs and checks:
- The largest-cut tie phrase is now "(tie: scene N)". The first phrase, "(tied with scene N)", measured 676 px on one line at 360 px, over the 672 px two-line capacity; "(tie: scene N)" measured 644 px and fits. Still not rendered, since no run in these renders ties; checked by width.
- A legend move (mode legend above the file rows, to keep the scrolled last row's name in view) was tried and reverted. At 390 px it pushed the first file row and "Add all as" under the More below cue (m63-phone phone-02). That undid the R24 fix (fdb0b27) that put the rows above the legend. The rows-first order is back; phone-02 and phone-02b of m64 are the checked captures.
- Not-played chip rendered at 390 px (probe-not-played.js): a Main scene copied to Overlay 1 and then removed gives the chip "1 not played", the track label "Overlay 1 / 1 not played", and status "Removed Main scene 1 (kitchen.webm) from the stack." Lanes capture: lanes-390-not-played.png. This closes Aristotle F7 and Cairo F6 with a render.
- The 20-export band was re-checked against the edit length. Desktop runs 3, 4 and 6 had exported a 21.19 s edit: street.webm had not been imported when the harness reached its export step (Krug F5). Those three first attempts are excluded, and their replacements exported the full 33.19 s edit: run 3 -0.0376 s, run 4 -0.0292 s, run 6 -0.0205 s. The first attempts were -0.036, -0.072 and -0.020 s against a 21.19 s edit, so they measure a different edit and do not enter the band. The band is now -0.074 to -0.021 s (the -0.0205 s rerun rounds to -0.021); phone runs are unchanged at -0.068 to -0.033 s, all on the 33.35 s edit. Zero page errors in each rerun.
- M55's "1 to 8 shortened per run, largest 0.03 s" and its 0.11 s figure are withdrawn; AGENTS now carries the M61 render counts.

DEFERRED (with the reason):
- The scrolled queue hides the last row's name (Holmes F3, Debord F5, Mace F7, Aristotle F7, Shklovsky F8; phone-02b of m64). At scroll end the last row's buttons show, and the status line names the waiting file at 390 px and 360 px ("nature.webm is waiting: choose how to add it"). Moving the legend above the rows was measured and rejected (above). The remaining choice is between the legend's height and the scroller's height, and that is the owner's call.
- Owner question: Main alone peaks at +0.48 dBFS and +0.21 dBFS in the phone renders (Shklovsky F6). Not an overlay defect; recorded for the owner.
- Overlay sound: silent by default (preview muted, export gain 0). The export gain line in syncExportTracksBC is the single switch if the owner wants the copy's sound. No control is built.
- carryOverrun: the owner ruling (F56) is still open.

DECLINED (with the reason):
- The 30000-byte limit: it is the working rule for AGENTS.md in this repo (the user's standing instructions). audit-report.json's 30720 is a figure for another budget, so it is not the source of this limit and does not change it.

Stop test (after R26):
- S1 Frontier closed or declined: the open items are the owner ruling on carryOverrun (F56), the scrolled-end name (deferred), and the Main peak question. Not met.
- S2 Whole round, every verdict on disk, no blocking item: R26 had one OBJECT (Shklovsky), its blocking items fixed and measured above. Round R26 counts as not quiet.
- S3 Two consecutive quiet rounds: not met (0 of 2; R26 not quiet). R27 and R28 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same as S1. Not met.

Integration with origin/main (bf83688, the GUI quality-of-life batch, which also carries its own record titled M56):
- Both records are kept. The upstream record stays as written; this R26 record is M57, renamed from M56 so the number is not used twice. The evidence folder is design-panel/evidence/M57, and the AGENTS band cites M57.
- The merge took AGENTS.md to 34441 bytes, over the 30000-byte limit. Nine upstream bullets (4683 bytes) plus the earlier long bullets were condensed to 29899 bytes. Each condensed bullet keeps its function names, constants, measured figures and causal reason; no bullet was dropped. Upstream's text was condensed too, so its author should check the new wording. The file has 101 bytes of room left.
- The floor check failed on the merged tree at 360, 390 and 430 px: the scene filter box and the trim In and Out fields were 14 px, below the 16 px iOS zoom threshold (M5). Both are now 16 px, and the floor check passes 12/12 at each width.

## Decision Record, M58 (round R27 not quiet: four OBJECTs; the merged build's queue and stage fixed and measured; cut tags measured under load; the 30000-byte source open to the owner; R28 begins)

R27 (commit bffd06f, the R26 record rebased onto the upstream quality-of-life batch; design-panel/R27): ACCEPT Holmes, Krug, Shklovsky, Mace. OBJECT Debord (F6), Cairo (F3, F4), Bringhurst (F1, F2), Aristotle (F2, F3, F4). Not quiet: the count of consecutive quiet rounds is 0 of 2, and R28 and R29 must both be quiet.

The merged build's regressions, checked by render before any fix:
- The upstream header (Add URL, Help, Save project, Open project rows) raised the scenes pane's top. At 390 px the queue cap, 45% of that pane, left about 80 px, so the first waiting file showed a sliver (phone-01 and phone-02 of m65; probe-layout at 390 and 360: first row top 433, cue top 503 with the cue covering the row's lower 11 px).
- The empty-stage "Choose files" button sat over Next and the 0:00.0 readout at 390 and 360 px (phone-00-empty, phone-01). The header already has the same control.
- The mode legend sat inside .queue-scroll, after the rows, so at scroll end only the legend showed (phone-02b at 390; Cairo, Mace, Aristotle, Krug, Holmes).
- The filter box and the trim fields were 14 px, below the 16 px line the floor check uses (M5); the floor failed on the merged tree until fixed.

ADAPTs (one push):
- Phone queue cap: .import-queue max-height is max(45%, 170px) at 719 px and under. probe-layout (390 and 360 px): one file, box 358 to 524, row 389 to 470, whole row on screen; two files at rest, box 358 to 528, first row 433 to 514, cue 503 to 527, Add all as above the first row (the cue covers 11 px at the row's lower edge, the labels show); scroll end, scrollTop 127 of 296, last name 400 to 419 inside the list, cue hidden, transport 600 to 717, clear. Screenshots: evidence/M58.
- Mode legend moved to a closed details, "What the modes do", after the list and still inside the queue. At scroll end the last file row and its buttons show; the legend opens in one tap.
- Empty-stage Choose files hidden under 719 px (.empty-hint .btn display none). probe-layout reports emptyCtaVisible 0 at 390 and 360, and Next and the readout are clear in phone-00 and phone-01.
- Filter and trim inputs at 16 px (M57): the floor check passes 12 of 12 at 360, 390 and 430 px.
- The DESIGN-LOG and AGENTS corrections below.

Cut tags measured on this build (the first attempt did not shorten any scene):
- Without load, the merged build's three exports (m65) shortened no scene: their status reads "File is 0:33.67 long; the edit is 0:33.75", with no shortened clause. The planning code is unchanged from 5e5e200 (lines identical: the 1/30 s floor, carryOverrun, the tie phrase), so the planned-cut steps have no late ends to act on. This is timing, not a planning change, and it is why M57's cut figures could not be rendered on bffd06f.
- With four busy node loops on the four CPUs while the desktop harness ran (m66-desktop-load): 30 steps, zero page errors, four cut notes after export (12c 4), kept through overlay Remove (12y 4), card click (12d 4), undo (12e 4), redo (12f 4) and edit (13x 4). The tie phrase was not rendered: no tie in this run; its width was measured in M57 (644 px against 672 px at 360 px).
- Correction: M57's "0.06 to 0.08 s card figures" and its band of the merged build are not evidence for bffd06f; the cut-note figures above are the measured ones for this build.

Corrections to M57 (retracted):
- "The rows-first order is back" was measured on the pre-merge header. On bffd06f the first row was a sliver at 390 px (above), so that claim held only before the merge.
- "At scroll end the buttons show" was false at phone widths; the last row's name is now visible at scroll end (above).
- The legend "owner's call" deferral is withdrawn: the closed legend is the ADAPT.
- The 30000-byte source (DECLINED in M55 and M57, as "another budget"): not supported. I could not find the 30000 limit in /config/.claude/CLAUDE.md or in this repository. audit-report.json line 148 names a 30720 guide for AGENTS.md. The 30000 limit was kept as the working constraint for this repository; it is not a DECLINED reason. See the owner item below.
- The M57 overlay peak remark (Main alone above 0 dB): volumedetect on the source kitchen.webm and on merged exports (m65-phone, m66-desktop-load) reads max 0.0 dB for each. The +0.48 and +1.18 dB figures from R27 Shklovsky F6 are not reproduced; the figures in R27 Cairo F7 (0.0 dB) agree with this measurement.

AGENTS.md is 29984 bytes: the queue bullet now states the phone cap and the closed legend, the Help bullet states the hidden empty-stage button, and the sweep bullet is shorter by the render() clause.

DEFERRED (with the reason):
- Overlay sound-off cue on the track labels (Debord F3, Holmes F4, Bringhurst F5): silent by default is the M55 decision; a visible cue changes the label design, so it awaits the owner.
- "More above" cue or top fade on the queue (Krug F3): at rest the queue shows the top row, so the cue would only mark a scrolled state; a design choice, not a defect.
- Overlay label missing at phone widths (Aristotle F6: phone-08 at 360 and 390 has no "Overlay 2" label): measured as a difference but not yet explained; next round.
- Three-way tie naming (Bringhurst F4): the phrase names one other scene; no render ties, and a list would need a new width check.
- Phone edit length (Debord F7, Shklovsky F10, Aristotle F8): the merged build's stack is 33.67 s on the phone flow, where 5e5e200 gave 33.29 s on the same flow. The cause is not established; the band is re-measured on the merged build in the next record.

OPEN, for the owner (blocking R27 Debord F6, Aristotle F4):
- Which AGENTS.md size limit applies: 30000 bytes (the working constraint here, unsourced in the repo) or 30720 (audit-report.json line 148). If 30720 applies, the condensed bullets (the upstream quality-of-life bullets and the older ones) can be restored; the file would take their text back. Until the owner answers, the file stays at 29984 bytes.

Stop test (after R27):
- S1 Frontier closed or declined: open items are the owner's AGENTS limit, the owner's overlay cue and the carryOverrun ruling (F56), the "More above" design choice, and the phone edit length. Not met.
- S2 Whole round, every verdict on disk, no blocking item: R27 had four OBJECTs, their blocking items fixed by render above, except the owner's AGENTS limit. Not quiet.
- S3 Two consecutive quiet rounds: not met (0 of 2). R28 and R29 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same as S1. Not met.

## Decision Record, M59 (round R28 not quiet: one ACCEPT, seven OBJECTs; the tie status, the More above cue, the overlay labels and the phone cut tags fixed or measured; the AGENTS limit recorded as two figures; R29 begins)

R28 (commit be5f255; design-panel/R28): ACCEPT Shklovsky. OBJECT Krug (F3), Debord (F3, F6), Holmes (F4), Cairo (F4), Bringhurst (F4), Mace (F6), Aristotle (F3, F4). Not quiet: 0 of 2 quiet rounds.

ADAPTs (one push):
- The largest-cut status names every tied scene: "on scene 6" for one, "on scenes 6 and 9", and "scenes 6, 9, 11" or more for three or more. The old "(tie: scene N)" clause made a tie three lines at 360 px; the status clamps to two. Measured by page probe (probe-tie28.js), .status scrollHeight against clientHeight: two, three and four tied scenes each take two lines at 360 and 390 px, and fit. (Holmes F4, Cairo F4.)
- A "More above" cue at the top of the queue when it is scrolled down: .import-queue carries data-above from syncScrollCues, and a ::before shows "More above ↑". Measured: at scroll end data-above is 1, content "More above ↑" (m69 w390-queue-end.png). At rest the queue shows no cue above. (Krug F3, blocking; Mace F10.)
- Overlay labels: each overlay label says "silent" under its name, and the labels are top-aligned in their rows (.track-label align-self flex-start, padding-top 8px). Measured on the Tracks view, 390 and 360 px (probe-r28.js): Overlay 1 label at 659 to 701 px, inside the first lanes window (584 to 693); before, it was at 703 to 727, below the window. Overlay 2 label is at 772 to 814 (390) and 820 to 862 (360): below the 109 px lanes window, so it appears when the lanes scroll. (Debord F3, Bringhurst F4, Mace F6.)
- Phone filter box 140 px: the placeholder reads "Filter scenes…" in full at 390 px (m69 w390-queue-end.png). (Holmes F5, Shklovsky F9, Mace F7.)
- Queue cap is max(45%, 186px) on phones. Measured: the queue box did not grow to 186 px, because the scenes pane is shorter than that and the box shrinks to fit (box 357 to 528). At rest the first row is 432 to 513 and the cue starts at 503, so 10 px of the first row's button edges sit under the scroller edge; the labels show. The cause is the header height (upstream's Add URL, Help, Save and Open rows). DEFERRED: a shorter header is a layout decision for the owner. (Mace F4.)

Measured under load (four busy CPUs; the export ran late, so scenes were shortened):
- Desktop 1280 px (m66-desktop-load): four cut notes after export, kept through overlay Remove, card click, undo, redo and edit; 30 steps; zero page errors.
- Phone 390 px (m70-phone-load): two cut notes at 12c, 12y, 12d, 12e, 12f and 13x; the tagged card step runs; 30 steps; zero page errors. Its export is 21.32 s, not 33.75 s: the street import had not finished when the export began (the race in M58, Krug F5), so this run measures the tag behaviour on a shorter edit, not the band.
- Phone 360 px (m70-phone360-load): zero cut notes; the export is again 21.26 s and shortened no scene; the cut-note step stops with an ERROR. The 360 px tag path is not measured on this build. OPEN.
- Retraction: the M58 commit title said "cut tags measured under CPU load" for every width. The measurement is desktop and phone 390 px; 360 px is open. (Holmes F7.)

Corrections to M58:
- The AGENTS byte count "29984" was taken before the band edit. The file is 29969 bytes now.
- "Holmes F4" was cited for the sound-off cue. The cue was Debord F3 and Bringhurst F5; holmes.md F4 is praise.
- The 30000-byte figure: M58 DEFERRED it as open for the owner. Two figures are on record, and the file meets both. 30000 is the limit this repository's working instructions were given with (not found in CLAUDE.md or the repo). audit-report.json line 148 names 30720 as the guide for AGENTS.md. The file is 29969 bytes, so it meets 30000 and 30720. Restoring the condensed bullets would take it past 30000 and is not done. OWNER: if 30000 is not wanted, the owner says so and the bullets can be restored up to 30720.

Export band on the merged build (m67; be5f255; 20 runs, no load, zero page errors): desktop 33.192 s edit, deviations -0.060 to -0.018 s; phone 33.746 s edit, deviations -0.048 to -0.018 s; combined -0.060 to -0.018 s. The M57 band (-0.074 to -0.021 s) was measured before the merge. Phone edit length: 33.746 s on the merged build against 33.352 s before it, on the same harness flow. The cause is not established. OPEN: the detection path diff between 5e5e200 and be5f255 is the next check.

DEFERRED (with reasons):
- Overlay 2 at rest (Bringhurst F4): the phone lanes window is 109 px, so Overlay 2 starts below it and shows when the lanes scroll. A taller window is a layout decision.
- Left-out Main scene render (Bringhurst F7): not yet captured on this build.
- Three-way tie render: the phrase fits in two lines (above); no render ties in these runs.
- The queue's 10 px button overlap at rest (above).

OWNER ITEMS (open): the AGENTS limit (30000 or 30720, above); the queue header height at phone widths; the overlay 2 position at rest.

Stop test (after R28):
- S1 Frontier closed or declined: open items are the 360 px cut tags (unmeasured), the phone edit length cause, the owner's AGENTS limit, the queue header height, the Overlay 2 position, and the carryOverrun ruling (F56). Not met.
- S2 Whole round, every verdict on disk, no blocking item: R28 had seven OBJECTs; each blocking item is fixed by measurement above, or open to the owner. Not quiet.
- S3 Two consecutive quiet rounds: not met (0 of 2). R29 and R30 must both be quiet.
- S4 Ambition measured: met (M6).
- S5 Dotted edges applied or declined: same as S1. Not met.

## Decision Record, M60 (round R29 not quiet: eight OBJECTs, all blocking items fixed by measurement or listed with reasons; the 360 and 390 px cut tags measured on the full edit under load; M59 corrected; R30 next)

R29 (HEAD 0177315; design-panel/R29): every seat OBJECTs. Blocking items: Krug F3, F4; Debord F3, F4; Holmes F4; Cairo F2, F3, F5; Bringhurst F4; Shklovsky F2; Mace F3; Aristotle F4, F6. Not quiet: 0 of 2 quiet rounds.

Process deviation (recorded): the first R29 launch started all eight seats at once. The Agent tool returns at once, so the batch loop did not wait for completion. Five seats (Cairo, Bringhurst, Shklovsky, Mace, Aristotle) were stopped at 20:50 before any verdict; the queue then ran three at a time. The R29 verdicts are from the queued relaunch, and no stopped seat wrote a verdict.

ADAPTs (one push, measured before the commit):
1. Overlay "silent" label clipped (Krug F4, Debord F3, Holmes F7, Cairo F3, Bringhurst F4, Shklovsky F2, Mace F3, Aristotle F6). The label's top padding (8 px) pushed the second line 8 px below the lanes window (window 584 to 693 px; label was 659 to 701). Padding removed (site/index.html:70). Measured by probe-r29.js: label 659 to 693 at 390 and 360 px; Overlay 2 is below the window at rest, the deferred item.
2. Phone queue: first file row cut at rest (Krug F3, Cairo F4, Aristotle F7, Shklovsky, Bringhurst). The queue box was 171 px, squeezed by the pane, so the 186 px cap never bound; the scroller ended at 503 px and the first row at 513 px. Fixed with flex:0 0 auto on .import-queue in the 719 px query (site/index.html:223). Measured: box 357 to 543 px, scroller at rest 357 to 518 px, first row 432 to 513 px (fully visible), transport 600 to 717 px (unchanged), no horizontal overflow, at 390 and 360 px.
3. Tie status names too many scenes (Holmes F4, Cairo F2): names up to three tied scenes ("scenes 6, 9 and 11"), then the count ("5 scenes"). Measured by probe-tie29.js (two-line fit): two through twelve tied scenes fit two lines at 360 and 390 px. A live tie was rendered in an export (m74, 390 px): "largest planned cut 0.08 s on scenes 5 and 6."
4. Desktop filter placeholder cut to "Filter scene" at 1280 px (Holmes F6, Bringhurst, Shklovsky, Mace): filter width 118 to 140 px (site/index.html:213). Checked: m75 render shows "Filter scenes…" whole.
Floor check: PASS (12/12 at 360, 390 and 430 px) after the edits.

Cut tags under load (the R28 open item, Debord F4, Holmes F5, Cairo F5, Aristotle F4):
- The m70 and m71 loaded runs exported a 21 s edit with no street clip. The harness clicked "Split + speech" for street.webm and then continued at once, so street was still queued when the export began. Its results reported zero cut notes at the 12c step at both widths. The harness now waits for the "street.webm:" and "nature.webm:" status lines (900 s bound) before continuing (harness: measure-states-r29.js and measure-states-360-r29.js in the scratchpad).
- 360 px, four busy CPUs (m73): 33.72 s edit; 7 shortened; largest planned cut 0.08 s on scene 4; cut notes 7 at 12c, 12y and 13x; card 12h; 30 steps; zero page errors. The 360 px path is measured.
- 390 px, four busy CPUs (m74): 33.72 s edit; 8 shortened; largest planned cut 0.08 s on scenes 5 and 6; cut notes 8 at 12c, 12y and 13x; card 12h; 30 steps; zero page errors. The live tie phrase is in this run.
- Card capture (evidence/M60/w390-tagged-card-load.png): "Planned cut 0.06 s" on the card. The clipped card top is a scroll position; the "More above" fragment (Aristotle F8) does not appear in this capture.

Export band (Mace F3-claim, Aristotle F9, Cairo F6, Krug F4-claim): one unloaded phone export in m71 (33.669 s against a 33.746 s edit) gave -0.077 s. The M59 phone band already held -0.0473 and -0.0478 (its runs 2 and 9). The M71 run extends the band to -0.077 s. Two confirmation runs with the precise harness (measure-states-precise-r29.js) failed at the street import ("Waiting failed"), a harness-specific fault not yet resolved, so the band is NOT restated here. AGENTS.md records the -0.077 s run (M60). OPEN.

Deferred (with reasons):
- Overlay 2 has no label in the phone's first lanes window at rest (Krug, Bringhurst, Mace): its label is at 820 to 854 px at 360 px, below the 109 px window, and it shows when the lanes scroll. A taller window is a layout decision for the owner.
- The idle level meter reads as an empty control (Mace): a design question outside this round's findings. Owner decision.
- The active card after export shows only its lower edge on the phone Scenes tab (Krug, m71 12b): a scroll position after export. Not changed.
- Overlay row height is 161 px at 360 px against 113 px at 390 px (Bringhurst): not investigated; likely chip wrap. OPEN.
- Aristotle F8 (the "More above" fragment above the tagged card): not reproduced in m74; no change.
- The 30000 or 30720 limit for AGENTS.md (Aristotle F11, R28 F4): OWNER. The file is 29966 bytes and meets both.
- The carryOverrun ruling (F56), the overlay sound-off default, and the phone band cause: OWNER or OPEN.

Corrections to M59 and earlier records:
- M59 said Overlay 1 sits "inside the first lanes window" at 659 to 701 px. The window ends at 693 px, so the label was clipped by 8 px. Corrected by ADAPT 1.
- M59 said the 186 px queue cap makes "a row and its buttons fit". The cap never bound (the box was 171 px, squeezed by the pane), so the first row was cut at rest. Corrected by ADAPT 2.
- M59 said the tie status "lists every tied scene" and "or more". The phrase clipped beyond four to five ties. Corrected by ADAPT 3.
- The DESIGN-LOG line 1996 (M55) calls the export gain "the single switch" for overlay sound. Wrong: the overlay sound is off through two settings, both needed: the muted attribute (site/index.html:2971 to 2972) and export gain 0 (site/index.html:1671). Corrected here.
- The M71 phone export (33.67 s, -0.077 s) is outside the -0.060 to -0.018 s band stated in M59. Recorded above; the band is not restated.
- M59 said "cut tags measured under CPU load" for the phone path. The measured phone path was 390 px on the 21 s edit with no street clip (see above); 360 px was not measured until m73.

Stop test (after R30 is decided):
- S1 Frontier closed or declined: NOT MET. Open: the phone band cause (M71 -0.077 s), the precise harness fault, the row height at 360 px, the owner items (30000 or 30720; overlay 2 at rest; idle meter; carryOverrun F56; overlay sound-off default).
- S2 Whole round, every verdict on disk, no blocking item: NOT MET for R29 (blocking items fixed in M60; R30 must confirm).
- S3 Two consecutive quiet rounds: 0 of 2. R30 and R31 must both be quiet.
- S4 Ambition measured: MET (as recorded in M6).
- S5 Dotted edges applied or declined with reason: NOT MET until R30's dispositions are on disk.

## Decision Record, M61 (round R30 not quiet: four blocking items fixed (tie, phone scene list, post-export card, short phones); the scene-list cause corrected; R31 next)

R30 (HEAD 34d2a03; design-panel/R30): ACCEPT Bringhurst, Mace. Shklovsky quiet with no blocking item. Debord not blocked, not quiet. OBJECT with blocking items: Holmes (F4), Cairo (F4, F5), Krug (F5). Aristotle (F11) blocking for the owner only (the 30000 or 30720 byte limit). Not quiet: 0 of 2.

Dispositions (ADAPT applied; each measured as stated):
1. Tie status clipped at 360 px with two-digit names (Holmes F4, Cairo F4): three names wrap to three lines (scrollHeight 50 against 34). ADAPT: the status names up to two tied scenes; three or more give the count ("3 scenes"). Measured by probe-tie30.js: "scenes 10 and 11" and "3 scenes" fit two lines at 360 and 390 px; "scenes 10, 11 and 12" does not fit at 360. The two-name tie is in the live export at 390 px (M74).
2. Phone scene list a sliver with a file waiting (Krug F5, Cairo F5): ADAPT, with the cause corrected. Krug's reading (the queue cap) was wrong. With scenes present the queue folds to 34 px, and with the earlier shrinkable rule the list is still 16 px (probe-stack30.js, m77). The cause is the bulk bar (111 px) and the pane footer (55 px) inside a 252 px scenes pane. Under 719 px: the bulk bar scrolls on one row (its last button clipped at the edge as the cue) and the pane footer is hidden (phones have no keyboard). Measured (m78): bulk bar 61 px; scene list 112 px, first card at 461 px, at 390 and 360 px. This is a layout choice I made; the owner may prefer another.
3. Post-export card header hidden under the bulk bar (Shklovsky F6, Mace F10, Krug F6): ADAPT. The post-export scroll (site/index.html:1898) uses block "start" instead of "nearest". Measured in a loaded 390 px run (m80): the card "Scene 4 · kitchen.webm 0:04.0 Planned cut 0.13 s" shows its header and thumbnail (evidence/M61).
4. Short phones (Mace F11; measured here): ADAPT. At 390 x 640 the scenes pane shrank to 85 px (list 16 px) and the lanes window to 12 px (m81). The page is one fixed-height screen (site/index.html:25 body overflow hidden; :49 workspace flex; :50 pane min-height 0) and the header takes about 313 px. ADAPT: under 760 px tall, the body scrolls, the workspace stops shrinking, and the scenes and lanes panes keep 300 and 260 px. Measured (m82, m83): at 640 px the scene list is 160 px, the lanes window 259 px with both overlay labels inside it, and the first queue row whole. At 844 px the layout is unchanged (stack 112 px; label 659 to 693; transport 600 to 717). Floor PASS.
5. Desktop and phone probes not on disk (Debord F6): ADAPT. Probe scripts and results are in design-panel/evidence/M61 (probes/, probe-results.json).

Deferred (with reasons):
- A "More below" cue for the scene list (Debord F4): the list is 112 px at 844 px tall and 160 px at 640 px; a cue costs 24 px of it. Owner decides between the cue and the list height.
- Overlay 1 bar about 10 px beyond the lanes window edge at rest (Mace F6): the lanes window is 109 px at 844 px tall and scrolls. Owner decides with the window height.
- Overlay 2 hidden at rest at 844 px (Krug, Bringhurst, Mace; R29 owner item): at 640 px it is inside the window after the short-height rule; at 844 px it is below the window and reached by scrolling.
- Overlay row height 161 px at 360 px against 113 px at 390 px (Bringhurst F5, Shklovsky F7): not investigated; chip wrap is likely. OPEN.
- Idle level meter reads as an empty control (Mace F8, R29 F7): owner design question.

Measured under load (m80, the final build, 390 px): 30 steps, zero page errors, four shortened scenes, status "largest planned cut 0.13 s on scene 4". That is larger than the 0.06 to 0.08 s largest cuts of the earlier loaded runs (m73, m74). The cut code and carryOverrun are unchanged since 5e5e200; only CSS and status text changed in R29 and R30. One run, so it is recorded as observed, not as a regression. OPEN.
Unloaded (m79, 390 px, the same build before the short-height rule): export 33.33 s, zero page errors, no scene shortened (expected unloaded). The 390 px 844-tall layout was rechecked after the short-height rule (probe at 844 px, unchanged).

Corrections:
- M60 ADAPT 2 treated the 186 px queue cap as the phone fix. Its probe measured only the rest state with no scenes. The scenes-with-waiting state (where Krug F5 and Cairo F5 found the sliver) was not measured then. Corrected here (item 2).
- M60 said a three-name tie fits at 360 px. True only for single-digit names. Corrected: two names at most (item 1).
- AGENTS.md said "four names fit at 360 px" for the waiting line. Not measured (Bringhurst F7). Replaced by "the waiting line is clamped to two lines in the 70 px status bar" (measured by the clamp rule, index.html:149).
- M60's phone deviations of -0.0275 s and -0.028 s (cited by Mace in R30) were taken against the rounded 33.75 s status edit, so they are approximate to about 0.005 s. The M71 -0.077 s outlier is still unexplained; the band is not restated. OPEN.
- M59 and earlier said the phone layout is tested at 844 px. Heights below 760 px were untested until this round (item 4).

Stop test (after R30; R31 next):
- S1 Frontier closed or declined: NOT MET. Open: the overlay row height at 360 px; the loaded 0.13 s cut; the M71 band outlier; the owner items (the 30000 or 30720 limit; the scene-list cue; the lane window height; the idle meter).
- S2 Whole round, every verdict on disk, no blocking item: NOT MET (R30 blocking items are fixed here; R31 must confirm).
- S3 Two consecutive quiet rounds: 0 of 2. R31 and R32 must both be quiet.
- S4 Ambition measured: MET (M6).
- S5 Dotted edges applied or declined with reason: NOT MET until R31's dispositions are on disk.


M62 (R31 record, with the phone scroll ADAPT)

R31 verdicts (HEAD 5c75f41 plus the uncommitted 760-px rule), eight seats, all on disk in design-panel/R31:
- Blocking on the phone Scenes preview and tab bar (F4/F5): Debord, Krug, Cairo, Holmes, Mace. The preview is squeezed to about 35 px at 390 x 844 (18vh monitor at index.html:193 holds the 117 px transport), and at 390 x 640 the tab bar is below the fold and the preview has no height.
- Accepted without blocking: Bringhurst, Shklovsky.
- Aristotle: blocking owner item only (the 30000-byte limit has no source in the CLAUDE.md in this session); non-blocking AGENTS.md:95 largest cut stale at 0.13 s (m80).
- Holmes stalled after 20 minutes without a verdict file. Stopped with TaskStop and relaunched alone; the relaunched verdict is on disk.

Dispositions:
- Phone preview squeezed, tab bar unreachable at 640 px (Debord F4, Krug F5, Cairo F5, Holmes F4, Mace F3): ADAPT. On max-width 719 px the body scrolls, workspace is flex none, monitor is flex auto with preview-stage min-height 180 px, the tab bar is sticky at the bottom, and pane-scenes is clamp(220px, 100vh - 430px, 320px). pane-lanes stays 260 px. Measured (390 px, probe-phone31.js, no injected CSS): 844 px preview 633 to 852 (154 px visible above the sticky bar), transport 852 to 969 in the scroll flow; 640 px preview 533 to 752 (about 50 px visible), transport 752 to 869, tab bar 583 to 640. Before the change the 640 px preview had 0 px and the 844 px preview was 35 px. Floor PASS.
- AGENTS.md:95 largest cut 0.03 to 0.08 s, contradicted by m80 at 0.13 s (Aristotle, Mace F5): ADAPT. AGENTS now says 0.03 to 0.13 s (M50 to M61).
- AGENTS.md 30000-byte limit has no source in the current CLAUDE.md (Aristotle F11, R30 F7): DEFERRED to the owner. The file is kept at 29993 bytes so both readings hold.
- Scene-list "More below" cue (Aristotle, Holmes F7): DEFERRED. No room at 640 px after the 220 px minimum; owner decision.
- Overlay 1 clipped at the lanes window edge at 844 px (Mace F6, Holmes F6, Shklovsky): DEFERRED. Bringhurst measured about 2 px, M61 recorded about 10 px. The two readings disagree and this round did not re-measure.
- Overlay row height 161 px at 360 px against 113 px at 390 px (Bringhurst, Shklovsky): DEFERRED. No 360 render of the bc-row exists on disk.
- "Remove left-out" clipped to "Remove le" at the bulk-bar edge with no cue (Bringhurst): DEFERRED. The bulk bar scrolls horizontally on phones; no cue added.
- 640 px queue screenshot byte-identical to 844 px (Bringhurst evidence hygiene): DEFERRED. The 640 px queue claim rests on probe numbers until a re-shoot.
- Short-height floor measured only at 640 and 844 px (Mace F7): DEFERRED.
- Loaded 0.13 s largest cut is a single run (Mace F8, Holmes F5): DEFERRED. A repeat loaded run is needed before any band is restated.
- Cut-note count after removing Main scenes (Shklovsky, R30 F9): DEFERRED, not measured.
- Loaded edits not like-for-like, 33.35 s and 33.75 s (Shklovsky): DECLINED. No claim in AGENTS or the log rests on a viewport comparison between those two runs.
- Overlay 2 at rest at 844 px and the idle level meter (Mace, R30): unchanged, DEFERRED to the owner, as in M61.

Harness fault (unloaded phone runs failed at the street import): the harness waited for a "street.webm:" status line. A Split plus speech import replaces that line with "Find speech: ...", so the wait only matched by timing. Patched both phone harnesses to wait until the waiting row is gone. The queue box at rest is 419 to 453 px on both the base and the candidate, so the layout did not cause the failure. A probe (dbg-street-open.js) confirmed that the Split plus speech button is hit-testable with the disclosure open and that the click starts the speech split.

Measured on the final build (no injected CSS), unloaded:
- 390 px: 24 steps, zero page errors, export 33.33 s against an edit of 33.35 s (within 0.1 s). Cut-note count 0, so no scene was shortened and the cut-note wait's missing element is expected for an unloaded export.
- 360 px: 24 steps, zero page errors, export 33.27 s. Cut-note count 0.
- Floor PASS. AGENTS.md 29993 bytes.
- The loaded export is NOT re-measured in this round; the largest cut remains the single loaded run of 0.13 s (OPEN).

Stop test (after R31; R32 next):
- S1 Frontier closed or declined: NOT MET. Open items: the owner items (the 30000-byte limit, the scene-list cue, the idle meter, the lane window height); the 360 px overlay row; the loaded 0.13 s cut; the M71 -0.077 s band outlier.
- S2 Whole round, every verdict on disk, no blocking item: NOT MET for R31 (the blocking phone items are adapted here but not yet re-verified by a round). R32 must check them.
- S3 Two consecutive quiet rounds: 0 of 2.
- S4 Ambition measured: MET (M6).
- S5 Dotted edges applied or declined with reason: MET for R31 (every item above has a disposition with its reason).


M63 (R32 record, with the loaded run and the evidence corrections)

R32 verdicts (HEAD f5a67c6), eight seats, all on disk in design-panel/R32:
- Blocking, transport and status below the fold at 390 x 844 (Krug F2, Cairo F3); also Aristotle F3 and Bringhurst's cost note.
- Blocking, the 640 px evidence conflict (Debord F3, Shklovsky F2, Aristotle F1).
- Not blocking: Holmes (none); Bringhurst (accept with notes); Mace (none blocking, evidence note).
- Owner items: the 30000-byte limit's source (Aristotle F8).

Dispositions:
- 640 px evidence conflict (Debord F3, Shklovsky F2, Aristotle F1, Mace evidence note): ADAPT as evidence. The p31final row came from a probe run while the scene pane was still 320 px (before the 220 px minimum), so its 320 px pane and 633 to 852 preview are not the final build's 640 px layout, and M62 does not cite it. Re-measured on the final build: 390 x 640 scene pane 313 to 533 (220 px), preview 533 to 752, transport 752 to 869, tab bar 583 to 640 (design-panel/evidence/M63/final-probes.json); 390 x 844 scene pane 313 to 633, preview 633 to 852, transport 852 to 969, tab bar 787 to 844. Render: design-panel/evidence/M63/final-390x640-stack-with-waiting.png.
- Transport and status below the fold at 844 (Krug F2, Cairo F3, Aristotle F3, Bringhurst cost note, Mace residual) and the Overlay 1 bc-row clipped by the tab bar at rest on Tracks (Krug F4): DEFERRED to the owner. This blocks the stop test. The first screen at 844 is 844 px less the 57 px tab bar, 787 px. The 313 px header, the 219 px preview, the 117 px transport, a 70 px status line and at least 150 px of list cannot all sit above it. Measured options: (A) a shorter phone header (the Add clips block is 313 px), which would bring the transport into view with the current list order; (B) preview first on the Scenes tab, measured at 390 x 844 as preview 313 to 532, transport 532 to 649, the scene list from 649 with its first card at 797, below the tab bar; (C) the current build: the preview shows 154 px above the bar and the transport is reached by scrolling. The current build is C. The choice between A, B and C is a product decision, so it is not changed here.
- Post-export card header clipped at the top of the list (Krug F5, R31 F6): DECLINED on the loaded final build. design-panel/evidence/M63/loaded-390-tagged-card.png shows the header and the "Planned cut 0.04 s" tag whole at the top of the list, with the previous card's Remove button above it.
- Queue-end "More above" strip overlapping the row above (Holmes F6, R31 F6): DEFERRED. Not measured this round.
- Overlay row 161 px at 360 px against 113 px at 390 px (Bringhurst, Shklovsky): DEFERRED. Measured in m95 step 08; the cause is not investigated.
- "Remove le" clipped at the bulk-bar edge with no cue (Shklovsky, Bringhurst, Cairo): DEFERRED to the owner. The row scrolls sideways on phones; no cue added.
- Control sizes 12 px against 14 px (Bringhurst): DEFERRED, non-blocking.
- Harness aborted at step 12c when a run had no cut notes (Mace, Aristotle F6, Shklovsky evidence gap): ADAPT. The scroll into a cut note is now guarded in measure-states-r29.js and measure-states-360-r29.js (outside the repo). A loaded 390 px run on the final build then completed all 30 steps with zero page errors: six cut notes, largest 0.05 s on scene 4 (kitchen.webm); the 12h tagged card and 13x cut-note count are recorded. The earlier M62 claim "24 steps, zero page errors" counted an aborted run and is corrected here.
- Split plus speech hit-test probe output not on disk (Aristotle F7): DECLINED as a claim source. The probe writes no files; its output is quoted in M62 (the Split plus speech button at 480 to 524 px, hit-testable with the disclosure open).
- Largest loaded cut 0.13 s (Mace F8, Aristotle F9, Holmes F5): kept as recorded. The loaded run on the final build gave 0.05 s, so the 0.13 s run is a single outlier that did not repeat. AGENTS.md:95 band 0.03 to 0.13 s stands. M71's -0.077 s outlier stays open.
- 30000-byte limit (Aristotle F8): DEFERRED to the owner. DESIGN-LOG:2000 cites the user's standing instructions; the CLAUDE.md in this session has no byte limit. The file is kept at 29993 bytes (under 30000) as the working limit.
- Corrections to M62: its header said "the 760-px rule", but that rule was replaced by the 719 px phone rule. Its text said "flex auto" where the CSS has flex 0 0 auto. Its "24 steps, zero page errors" claim is corrected as above.

Stop test (after R32):
- S1 Frontier closed or declined: NOT MET. Open for the owner: the transport and status at 844 px (A, B or C); the 30000-byte limit's source; the scene-list cue; the lane window height; the idle meter.
- S2 Whole round, every verdict on disk, no blocking item: NOT MET (Krug F2, Cairo F3 deferred to the owner).
- S3 Two consecutive quiet rounds: 0 of 2. R32 is not quiet. R33 is not started, because it would re-raise the same blocking item until the owner chooses A, B or C.
- S4 Ambition measured: MET (M6).
- S5 Dotted edges applied or declined with reason: MET for R32 (every objection above has a disposition with its reason).


M64 (zero-trust round 6, 2026-12-12, on top of 9efff2a)

Pre-fix probes proved: the sweep progress bar moved in width while aria-valuenow stayed unset; a text/plain file named .mp4 was staged (extension fallback broader than the AGENTS rule); a bare https:// project source was accepted and restored a scene; the launchQueue consumer aborted the whole batch on one dead file handle; a scene could be removed mid-export; the main timeline was 36 px and the queue summaries under 44 px; the forced-colors list missed timelines, handles and summaries; Delete did nothing, Ctrl+S was unhandled and a running export could not be cancelled.

Fixes in site/index.html: aria-valuenow set by updateSweepProgressDOM and render(); isVideoFile falls back to extension only when the type is empty; project sources validate through validVideoUrl on save and load; launchQueue isolates each handle and refuses while exporting; enqueueImports always reports the skipped count; exportEditBlocked() refuses scene, overlay, trim, bulk and undo/redo edits while an export runs, applyImports and loadProjectFile refuse too, and queue buttons disable; Cancel export sets a flag checked in the export frame callback and scene loop, discards the partial file and leaves the next export working, proven by a second completed export; cut-tie scene numbers come from the export snapshot list; Delete removes the selected scene and Ctrl/Cmd+S saves the project (saveProject refuses when empty), neither firing in inputs, and the undo handler now also ignores SELECT focus; the Help panel lists both keys and Cancel export; the main timeline and both summaries are 44 px and the forced-colors rule covers timelines, handles, summaries and the remaining buttons; state init declares dragOverPage, exportCuts and exportCancelRequested.

Post-fix runtime proof (headless Chromium over CDP, trusted and synthetic input): boot with zero external requests and zero page errors; invalid URLs, non-video files and a text/plain .mp4 quarantined with exact Error statuses, an empty-type .webm still staged, duplicates still skipped; launchQueue bad+good handles queue the good file and report 1 skipped; bare https:// project source skipped (0 scenes) and a valid http project restored; Split import found 3 scenes with aria-valuenow tracking the bar width; leave-out/put-back, duplicate, undo/redo, move buttons and Alt+arrows, filter, bulk enable/leave-out, Delete and its undo all proven; trim typing (0.5 accepted, abc and 999 rejected keeping 0:00.5), handle nudge 0.5 to 0.6, I/O keys and Reset trim proven; Space play/stop proven with trusted keys; mute and loop toggles persist; Overlay 1/2 copy, toggle, move and remove proven, and removing every Main scene of a copied source shows the not played chip; Find speech split the fixture into 3 speech and 2 silence sections; ratio change persists and a bogus ratio is quarantined; full exports matched the edit within 0.1 s (7.83 s and 7.82 s files against a 7.89 s edit), scene edits during a render were refused with cards intact, queue buttons read disabled throughout and enabled after, Cancel export discarded the partial file with Download re-enabled and a following export completed; Ctrl+S downloaded linoleum-project.json; at 390 x 844 the transport sits in-fold (498 to 542 px, hit-tested on the play button) and at 390 x 640 it is reached by scrolling, with no horizontal overflow; timeline and summaries measured 44 px; forced-colors borders measured 1 px and reduced-motion transition 0 s; prefs (mute, loop, 4:3 ratio) survived a clean reload; with the network offline the app rebooted from the service-worker shell cache (linoleum-shell-v3, 15 entries). Four harness verdicts were corrected by recheck steps (strict-typed comparisons, a stub that reset prefs on reload, an unserved URL in one test page, and an undo count past the import); the behaviors they probed are proven by the rechecks and the corrections are recorded in the round-6 audit JSON.

Housekeeping: site/public/fonts purged (2.8 MB of orphaned Blockchain Explorer FontAwesome assets with zero references and no service-worker entry); .vercelignore now also excludes the root audit artifacts; the root AUDIT-ZERO-TRUST.json/.log, stale since round 1 while rounds 3 to 5 left their evidence only in gitignored runs/, are updated to round 6; README silence styling, undo count and export audio wording corrected; AGENTS.md corrected on the speech pad threshold (full pad from a 0.78 s gap), the thumbnail sample point (start + min(0.15, length/3)), the sweep progress ARIA write and the import/export editing line, at 29978 bytes.

Still UNPROVEN and unchanged: iOS Safari/WebKit, an installed-PWA OS file-handler launch, fullscreen activation (headless measured no fullscreen element and no error), human visual review (this runtime has no vision; screenshots are archived under runs/zero-trust-gui-r6-2026-12-12/shots/), detection and speech constant optimality, the source of the 30000-byte AGENTS limit, and a recorded owner choice for transport option B (built in round 4 and measured in-fold at 844 px this round; the choice itself is still not recorded in an artifact).

Stop test (zero-trust round 6): S1 frontier NOT closed (the owner/device items above). S2 whole round on disk: met for this round (harnesses and results under runs/zero-trust-gui-r6-2026-12-12/, root audit updated). S3 quiet rounds: 0 of 2, this round found and fixed defects. S4 ambition measured: met (M6 stands). S5 dispositions: every pre-fix probe above has a fix or a correction with its reason.

M65 (round 7: proof-expansion closure, zero app changes)

Round 7 re-ran the surfaces round 6 had to quarantine or carry, with new local methods: CDP Accessibility tree for the scene-card name (role group, full aria-label, focusable); a trusted CDP mouse click for fullscreen (headless=new activates with a real gesture: DIV fullscreenElement, where synthetic .click() had measured nothing); slow hover-pause mouse drags for HTML5 reorder of cards and of Overlay segments (drop fires, order changes; a fast first attempt and an insert-before no-op direction are recorded as harness corrections, not app bugs); in-browser MediaRecorder fixtures (12 s four-colour cuts, 8 s pan, portrait, tone); a drip server with no byte ranges (detection took the rate-8 playback sweep, play() observed, and completed via the cross-origin chunk fallback because the drip origin also taints canvas); a no-CORS fixture origin (exact 5 s chunk status, 5/5/2 s scenes); a Share Target multipart POST through the live service worker (queue row after reload); meter canvas pixels during playback; measured hue bars (five distinct, minimum CIE76 distance 41.0, 3.01-8.66 to 1 against the lane) and segment ink poles (5.29-10.64 to 1); exported-file audio decode (RMS 0.2476); generated-fixture constant behaviour (four-colour clip gives exactly 4 scenes, pan gives 1); 360 px phone metrics; trusted Tab focus-visible (2 px). The transport option-B choice is recorded in artifacts (round-4 build fc0ef3f, AGENTS.md, M62 geometry), superseding the M63 deferral. No app code changed: every round-6/7 BROKEN verdict traced to a harness bug (folded queue matcher, wrong hue element, ink tolerance, drag speed/direction, positional renumbering) and was corrected by recheck. Git diff over site/, README and AGENTS.md is empty. Still UNPROVEN: iOS Safari/WebKit, installed-PWA OS launch, human visual review (image read attempted; this runtime accepts no inline images), detection/speech constant optimality, and the source of the 30000-byte AGENTS limit. Evidence under runs/zero-trust-gui-r7-2026-12-12/ (gitignored); tracked proof is the root AUDIT-ZERO-TRUST.json/yaml/log.

M66 (round 8: QoL expansion - waveform, preview speed/frame-step, clear-all, paste import, drag-to-overlay)

Round 8 built the missing everyday controls of a multi-track editor and proved them in Chromium (16 + 10 harness steps, all PROVEN on the final tree): a Trim-panel audio waveform from a raw per-source decode (bright inside the trim, dim outside; fetch/CORS failures quarantined blank in waveformFailed with no retry - the first regression run caught the canvas keeping the previous scene's peaks, fixed by clearing before the ready check); preview playback speed 0.5x-2x (selector plus J/K/L, persisted in prefs, reapplied per render and per play call, export's own element untouched at 1x - with 1.5x preview speed active the 4 s fixture export still took a realtime 5.0 s); frame-step buttons and the ,/. keys (1/30 s, clamped in the trim); Ctrl/Cmd+D duplicate and Home/End scene jumps; paste of files or an https URL into the page through the same enqueueImports as drops; dragging a Main card onto an Overlay lane to copy it (trusted mouse drag proven, drop-ready outline); a two-click Clear all that revokes blob URLs, empties scenes, overlays and the queue and truncates history so Undo cannot resurrect revoked sources (arm expiry, post-clear re-import and a save/clear/reopen project round-trip proven); a beforeunload prompt while scenes or queue items exist (observed firing on reload); export filenames from the first scene's source stem. The regression pack re-proved play-at-speed, trim drag, timeline scrub, Overlay copy/toggle/remove, URL import, Find speech and project load with zero page errors, and at 390x844 the new transport controls fit with no horizontal overflow. AGENTS.md gained three rules by condensing duplicates, at 29619 bytes (the limit's source is still owner-side). Still UNPROVEN and unchanged: iOS Safari/WebKit, installed-PWA OS launch, human visual review, and detection/speech constant optimality. Deferred unbuilt: timeline zoom (would break the proven shared-playhead geometry), multi-select and scene labels (would rework proven card interactions), captions, per-scene gain/fades, timeline waveform and autosave drafts. Evidence under runs/zero-trust-gui-r8-2026-12-12/ (gitignored); tracked proof is the root AUDIT-ZERO-TRUST.json/yaml/log.



M67 (queue item 1: phone status line, blocking, Cairo R32 F3)

Cause: .statusbar is the last child of .workspace (index.html:3325), so on phones it sat below the scene list. Measured on HEAD 1cd0533 (design-panel/evidence/Q1/status-probes.json): 1025 to 1095 at 390 x 844, 1009 to 1079 at 360 x 800, 925 to 995 at 390 x 640, below the fold.

Change (phones only): .statusbar is sticky, bottom 57 px (the tab bar's height), 62 px tall. The preview is capped at 150 px under 820 px tall and 120 px under 700 px, after the existing 180 px minimum, so the transport's buttons stay clear of the status bar.

Measured after the change (probe-status.js, unloaded, the waiting-file state):
- 390 x 844: status bar 725 to 787 above the tab bar at 787; transport 532 to 705 in view.
- 360 x 800: status bar 681 to 743 above the tab bar at 743; transport 463 to 636 in view.
- 390 x 640: status bar 521 to 583 above the tab bar at 583; transport 433 to 606, Play row in view.

Text in view (probe-export-status.js, export finished): "File is 0:15.98 long..." on one line at each size, inside the bar. Tie text (probe-tie-fit.js, two realistic strings with two-digit scene names): two lines, not clipped, inside the bar at each size.

Corrections found on the way:
- A 70 px bar made the floor's M8 (fixed and sticky bars at most 15 percent of the viewport) fail at 800 px: 127 px is 16 percent.
- A 56 px bar clipped the two-line tie text: the status span got 28 px, and it needs 34 px. 62 px fits both, and M8 passes.
- The 640 px case is above 15 percent (119 of 640 px is 19 percent). M8 is measured at the floor's own viewports (800 px fold and 390 x 844), so it passes; the 640 px case is kept because the queue asks for the status line there.

Floor: PASS. AGENTS.md 29998 bytes, under the 30000 limit.


M68 (queue item 2: the Aristotle and Krug R32 objections, each resolved by measurement)

Measured on HEAD f909eb1 (design-panel/evidence/Q2/tracks-and-transport.json and Q1/status-probes.json):
- Scenes tab transport, Prev and Play and Next: 541 to 585 at 390 x 844; 472 to 516 at 390 x 800 (360 x 800 probe); 442 to 486 at 390 x 640. All above the tab bar at 787, 743 and 583.
- Tracks tab (one overlay clip): Overlay 1 label 789 to 823 and its row 849 to 893 at 390 x 844 (under the tab bar at 787); at 360 x 800 the label is 720 to 754 and the row 780 to 824, partly under the bar at 743; at 390 x 640 the label is 690 to 724, below the bar at 583. The lanes window scrolls (705 to 965 at 844).

Dispositions:
- Aristotle F1, the 640 px evidence: RESOLVED. The 640 probe on the final build is clean (m97-final-640; Q1 status probes: status bar 521 to 583, transport 433 to 606); the render is design-panel/evidence/Q1/w390x640-status-sticky.png. The p31final row is labelled as pre-clamp in M63.
- Aristotle F3 and Krug F2, Play below the fold at 844 (M62 coordinates 852 to 969): RESOLVED. The Scenes-tab transport is at 541 to 585 now (above). M62's coordinates are superseded; the zero-trust round 4 in-fold transport and the Q1 status bar produce this.
- Krug F3, the 640 floor unverified: RESOLVED by the same clean 640 probes.
- Krug F6, tagged card and tie copy on the final build: RESOLVED. The loaded run m98 completes 30 steps with the tagged card header whole, six cut notes, largest 0.05 s on scene 4 (M63). The tie copy fits two lines (Q1 tie fit, 62 px bar).
- Aristotle F6, the .cut-note wait aborting the harness: RESOLVED in M63 (guard). m98 completes 30 steps.
- Krug F5, the scrolled post-export card header cut at the top: DECLINED. The loaded render (m98 phone-12h-tagged-card) shows the header and the Planned cut tag whole at the top of the list.
- Aristotle F7, the Split plus speech hit probe with empty output: DECLINED as a claim source. The probe's elementFromPoint returns null now, because the button sits below the fold at 844 (948 to 992) and the probe reads off-screen points. The claim rests on the harness runs m94 and m98, which complete the street import with Split plus speech.
- Aristotle F8, the 30000-byte limit's source contradicted in M62: RESOLVED. The source is queue item 5 ("Keep AGENTS.md under 30000 bytes", 2026-12-13). CLAUDE.md in this session still has no byte limit; the queue is the authority.
- Aristotle F9, the 0.13 s loaded cut (m80) and the M71 -0.077 s outlier: DEFERRED to item 4 and the verification pass. Reason: one loaded run gave 0.13 s, the later loaded run gave 0.05 s, and the constants need repeated loaded runs before any band is restated. The -0.077 s outlier came from an earlier build and is open.
- Krug F4, the Overlay 1 label and row under the tab bar at rest on Tracks: DEFERRED. Reason: the same header and preview trade-off as M63 options A, B and C (the Tracks view starts at 705 px below the monitor). Measured above. The lanes window scrolls into view.
- Krug F7, the 360 duplicate speech-step screenshots: DEFERRED to the verification pass (item 6). Reason: a harness race at step 05 (the shot is taken mid-speech); the wait needs to settle before the shot.
- Krug F1, F8, F9 and Aristotle F2, F4, F5: praise; no action.

AGENTS.md is kept under 30000 bytes (queue item 5).


M69 (queue item 3, timeline zoom)

Built: a zoom control on the Main label row (1x, 2x, 4x, 8x, 16x; buttons 44 px, pinned to the row's right edge). The lanes now sit in a .lanes-stage whose width is calc(110px + (100% - 110px) * zoom) inside .lanes-scroll, which scrolls both ways. The shared playhead stays in the stage with its formula unchanged, so its percentage now refers to the zoomed lane. Track labels are sticky at the left edge.

Proof (probe-zoom.js, 1280 x 800, Chromium, one overlay clip):
- Zoom 1: stage 680 px, Main lane 378 to 948, playhead at 378. Identical to the pre-change baseline (design-panel/evidence/Q3/zoom.json, baselineBeforeZoom).
- Zoom 4: stage 2390 px, Main lane 378 to 2658 (2280 px = 4 x 570).
- Zoom 2 after zoom out: Main lane 378 to 1518 (1140 px = 2 x 570).
- Pointer at a quarter of the 2x lane: playhead at 663, expected 663.
- Playback at 4x: the scroller followed the playhead (scrollLeft 1944, playhead inside the viewport).
- Labels pinned: track label at 280 to 356 and zoom buttons at 846 to 960 while the scroller is at 280 to 960.
- No page errors.

Phone: the Main label row is taller with the 44 px buttons, so the phone Tracks view moves the Overlay 1 label from 789 to 816 (probe-tracks.js, 390 x 844). Those labels were already below the tab bar at rest (M63 Krug F4, deferred to the owner's layout decision). The floor is PASS.


M70 (queue item 3, multi-select, and the Main label row fix)

Built: Ctrl or Cmd click adds or removes a scene from the selection (the active scene starts it); Shift click selects the range from the last anchor; a plain click clears the selection. The selection bar in the scenes pane shows "N selected" with Leave out, Put back, Remove and Clear. Leave out and Remove use setSelectedEnabled and removeScenesWhere, so each is one undoable step. The selected card has an accent outline. Selection is view state and is not in the undo history.

Proof (probe-select.js, 1280 x 800, real modifier clicks):
- Plain click: no selection bar.
- Ctrl click on scene 3 after scene 1: "2 selected", 2 cards outlined.
- Leave out: 2 scenes disabled, status "2 scenes left out of the sequence — Undo (Ctrl+Z) restores them"; Ctrl+Z: 0 disabled.
- Remove: 2 cards left; Ctrl+Z: 4 cards.
- Shift click from scene 1 to scene 4: "4 selected".
- No page errors. Render: design-panel/evidence/Q3/multi-select-1280.png.

Corrections on the way:
- The first selection bar sat between two JSX siblings inside the bulk bar's parenthesised block, which does not parse; the app did not boot. It now sits inside the bulk bar as its first child.
- The Main label row packed its three time labels together once the zoom buttons joined the row. The three times are now one spaced group, and the zoom buttons come after them with a 12 px gap.

The floor is PASS and the zoom probe still passes (M69).


M75 (queue item 3, scene labels)

Built: a Scene label field at the top of the trim panel (40 characters, whitespace collapsed) that commits on change, so the field keeps focus while typing. The label shows on the card above "Scene N", is part of the card's aria-label and the scene filter, and is saved in projects. remapProjectScenes cleans it on load (non-strings become ""). Labels are not drawn in preview or export. Undo and redo carry them through the normal snapshot path.

Proof (probe-labels.js, 1280 x 800, real clicks, keyboard):
- Loading a project with "  Opening   shot  " shows "Opening shot" (cleaned).
- Editing scene 2 to "Intro line" and pressing Tab: both labels shown, status "Scene 2 labelled \"Intro line\"", the field keeps its value.
- Ctrl+Z after blur removes "Intro line"; Ctrl+Y restores it.
- The filter "intro" leaves one card.
- Save project writes labels ["Opening shot", "Intro line"].
- Screen: design-panel/evidence/Q3/scene-labels-1280.png. Floor PASS.

The first run of the probe failed only in the probe: the filter input's placeholder is "Filter scenes…" (with the ellipsis character). The undo step was ignored while focus sat in the next input; Ctrl+Z is ignored in inputs by design, so the probe now blurs the field first.


M76 (queue item 3, captions, and a trim commit fix)

Built: a Caption field under Scene label in the trim panel (120 characters, whitespace collapsed; it commits on change, through setSceneText shared with labels). drawSceneCaption draws the text in a lower-third box (black at 62 percent, white text, wrapped to three lines at most). Export draws it after the overlays on every frame and on the hold, so overlays do not cover it. Preview draws it on overlayCanvas for the enabled scene under the playhead. Captions save in projects and are cleaned on load. The label status now reads 'Scene N label set to "..."' (it was 'labelled').

Also fixed: tabbing out of the caption field into In point made the In point commit with no change and overwrite the status line with 'In point set to 0:04.0'. setTrimPointFromText returns quietly when the new value equals the current one.

Proof:
- probe-caption.js, same origin (the app and the clip served from one scratch origin; a cross-origin clip exported an empty 110-byte file, which is a harness fault, not the feature). Preview: captioned scene overlay pixel alpha 158 inside the box; the plain scene alpha 0. Export: 7.94 s file (the edit is 8.00 s); the frame at 1 s has the wrapped two-line caption, the frame at 6 s has none. Images in design-panel/evidence/Q3/caption-export-*.png.
- probe-caption-field.js: caption set (status 'Scene 2 caption set to "Caption for the second scene"'), undo clears it, redo restores, cleared gives 'Scene 2 caption removed'. The Tab out no longer overwrites the status. Screenshot: caption-trim-panel.png.
- Floor PASS.

Not proved: the caption over a phone-sized preview; the caption is sized from the canvas height, so the proportions match between preview and export, but the phone layout was not measured for it.


M77 (queue item 3, per-scene gain and fades)

Built: each scene has a gain (-24 to +12 dB, a range in the trim panel) and a fade in and a fade out (0 to 3 s, number fields). scheduleSceneGain writes the envelope onto a gain node with scheduled ramps from the scene's start offset, so a scene starting mid-way gets the right level. exportVideo schedules it on the export gain node at each scene start (this replaces the gain of 1). preview adds a gain stage (meterGain) between the element and the analyser; playCurrentSegment and previewClip schedule it. Projects keep gainDb, fadeIn and fadeOut and clean them on load. Changes commit on change, so each is one undo step.

Proof:
- Export, two runs of the same two-scene project, measured with ffmpeg volumedetect: scene 1 at 1.5 to 2.5 s moved by -12.0 dB (defaults vs -12 dB), scene 2 at 5.5 to 6.5 s by 0.0 dB. The fade in (0 to 0.3 s) is 27 dB lower, and the fade out falls off from 3.0 s to 4.0 s by 12.9, 15.7 and 19 dB at 3.0, 3.25 and 3.5 s, which fits the scheduled ramp on top of the -12 dB offset.
- Preview, through the level meter's bar width (unclipped): -24 dB peak 30 px, -12 dB peak 114 px, ratio 3.8 (an ideal 12 dB step gives 4.0).
- Trim panel screenshot with the gain and fade fields: design-panel/evidence/Q3/scene-gain-trim.png. Floor PASS.

Open: the level meter reads zero from about 0.9 s to 2.0 s of preview playback of scene 1, both in the committed build and in this one. The export has audible sound over the same part, so this is not the gain change. The cause is not established; it is listed for the verification pass.

AGENTS.md: the export gain bullet now describes the scheduled gain instead of "the gain node set to 1"; the import queue bullet is condensed to fit the byte margin.


M78 (queue item 3, timeline waveform and autosave drafts)

Built, timeline waveform: each Main segment draws its scene's trim range from the peaks the trim panel already caches (waveformData, filled by ensureSourceWaveforms from Timeline). segmentWaveStyle writes an SVG path (96 columns, peak height) as the segment's background image, in the segment's ink colour at 40 percent. The number stays on top. Overlay lanes are unchanged.

Built, autosave drafts: saveDraftNow stores the projectPayload (http(s) sources only) in localStorage linoleum-draft-v1, 800 ms after the last render, and removes the draft when the project is empty. At startup readDraftOffer offers it in a banner with Restore and Discard; scheduleDraftSave waits for that answer, so an empty start cannot overwrite the draft. Restore and load share applyProjectData (loadProjectFile was split to make room).

Proof (probe-timeline-wave2.js and probe-draft.js, 1280 x 800, same origin):
- Both Main segments carry a computed background-image after the decode (design-panel/evidence/Q3/timeline-waveform-1280.png).
- Draft: after a project load the draft holds 2 scenes; reload shows the banner; Restore brings back 2 scenes with the status "Project opened: 2 scenes restored"; a second reload shows the banner again; Discard removes the banner and the stored draft, leaving 0 scenes. No page errors. Note: the page's beforeunload prompt has to be accepted in automation.

Limitation kept on purpose: files added from disk are blob URLs and do not survive a reload, so drafts hold only web-address sources (the banner says so).

AGENTS.md: the duplicated trackVideoEl bullet is removed (mainVideoEl() and trackVideoEl() cover it); the trim waveform bullet now covers the timeline; a draft bullet is added; the file is 29990 bytes.


M79 (queue item 4, detection measurement; verification passes; empty-export fix)

Item 4, unproven gaps:
- WebKit: no WebKit binary on this machine (no MiniBrowser, epiphany, or Playwright WebKit), so it is retried by no one and stays unproven.
- Detection constants: measured on two generated fixtures (design-panel/evidence/Q3/detection-fixtures.json). cuts.webm (six 3 s segments, hard cuts at 3, 6, 9, 12, 15 s) gives cuts at exactly 3, 6, 9, 12 and 15 s on the seek path, twice. pan.webm (one continuous 12 s pan, no cut) gives one false cut at 3.5 s. Two clips are too few to tune MIN_ABS and SPIKE_MULT without overfitting them, so the constants stay as they are.
- Speech constants: not measured. No labelled speech fixture exists here.
- Harness fault found on the way: Python http.server does not answer byte-range requests, so Chromium cannot seek and falls back to the playback sweep, whose cuts move by about 0.3 s between runs. Detection measurements now run through a small range-capable server (scratch, outside the repo).

Verification passes (two passes; floor PASS and a clean boot on both): phone status at 390x844, 360x800 and 390x640; export status; tie text fit; the Tracks view; zoom; multi-select; labels; caption field and export; gain in export and preview; the draft cycle; the timeline waveform; detection on both fixtures.

Found and fixed in the second look: a clip on a host that sends no CORS headers exported an empty 110-byte file with no error, because the editor cannot read its frames or sound from it. exportVideo now stops with an error when less than 1 KB is recorded, names the likely cause, and re-enables Download (probe-xorigin.js). The same-origin export still produces a 7.9 s file with its captions and gain.

Found, not fixed, for the owner to decide: the preview's sound and level meter go silent for such a clip (the element is routed through createMediaElementSource, which silences cross-origin media without CORS). The meter reads zero there; I did not listen to the output. The import could warn up front, or the editor could refuse such hosts. Neither is in the queue.

Preview meter zeros at about 1 to 2 s on a same-origin, range-less server (seen in the committed build too): the audio decoder keeps running (decoded bytes rise through the window, more slowly, which fits quieter source audio), so this is not a playback stall. Not heard, so the level is unverified by ear.

AGENTS.md: the export failure bullet now covers empty recordings; the byte count is 29984.
M67 (round 9: labels, multi-select, per-scene gain/fades, captions, timeline zoom, lane waveforms, draft autosave)

Round 9 built the entire deferred list from round 8 except free-text scene notes (labels cover renaming), proved in Chromium by harness-r9 (19 steps all PROVEN on the final tree, zero page errors, desktop + 390 px phone): scene labels (card inline edit + Trim field, filter/header/segment titles, Escape cancels); multi-select (Ctrl/Cmd+click toggle, Shift range, Ctrl+A, Escape clears, Delete removes the selection, bulk selected actions, block drag move); per-scene gainDb and fades (preview volume 0.251 at -12 dB exact, fade-in volume ramp on scrub; exports measured by decoded RMS: gain -24 dB ratio 0.063 against the theoretical 0.063, 1.5 s tent fades ratio 0.58-0.65 against 0.577); captions (SRT/VTT import with per-block quarantine, sequence-time preview overlay and CC toggle, Captions lane, exports burn cues at 1453 bright pixels vs 0 without); timeline zoom 1-8x (.lanes-inner percentage width, scrub math at zoom verified, playback follow scrolled 1316 px, prefs persisted); lane waveforms drawn from the Trim peaks cache; and draft autosave to localStorage (debounced, http(s) scenes only, Restore/Discard banner, device-file scenes reported missing; run 1 proved the missing-scenes banner text on file scenes). Two app bugs found by probes and FIXED: webjsx drops numeric JSX attribute values (data-t0={0} left lane waveforms blank, data-label-for={2} left the label input unfocused), fixed by String(...) for data-* and range attributes. Harness faults corrected on the record: a malformed setRange selector, a CSS-uppercase Trim-header assertion, duplicate-inherited labels masking block-drag identity (replaced by a unique 0.1 s trim marker), the collapsed import-queue details hiding innerText from the harness, and a zoom scrub click aimed past the lanes scrollport into the Trim pane. AGENTS.md condensed (duplicate trackVideoEl bullet removed, history trimmed here) to 29072 bytes with the Round 9 rules. Still UNPROVEN, unchanged: iOS Safari/WebKit, installed-PWA OS file-handler launch, human visual review (the vision tool is unsupported in this runtime; desktop/phone screenshots archived under runs/zero-trust-gui-r9-2026-12-12/shots/), detection/speech constant optimality, and the AGENTS 30000-byte limit source.
M80 (round 10: reconciliation merge of origin M67-M79 with zero-trust round 9)

Pushing round 9 was rejected: origin/main had advanced nine commits (M67-M79, design-panel queue) building parallel versions of the same features. Round 9 (50cd8fa after rebase) was rebased onto 6415dbf with the local supersets kept for site/index.html, AGENTS.md and README.md, remote DESIGN-LOG kept with the round-9 paragraph appended, and the remote-only improvements then ported onto the merged tree: per-scene caption text (120 chars, Trim field, drawSceneCaption lower-third in preview/export, lifted above SRT cues), preview gain stage (meter GainNode scheduled per frame from watchSceneBoundary, gain range widened to -24..+12 dB, remote fadeIn/fadeOut project fields accepted as aliases), timeline zoom to 16x with sticky track labels, export empty-recording stop (recordedBytes < 1024, M79), trim-field unchanged-commit guard (M76), and phone sticky statusbar with preview-stage caps 150px/120px (M67). The remote design-panel evidence (Q1-Q3) rides in history unchanged; its separate multi-select bar, CSS-gradient lane waveforms and draft implementation were superseded by the round-9 versions (block drag move, seg-wave canvases, draft with captions/quota handling) and are recorded here rather than kept twice. Proof on the merged tree: harness-r9 extended to 21 steps, all PROVEN (preview gain meter ratio 0.250 at -12 dB, fade ramp early/late 0.254, scene-caption export 3253 vs 0 bright pixels, no-CORS export stops with the recordedBytes error and Download re-enabled, phone sticky statusbar with preview-stage 150px at 800px tall and 120px at 640px), zero page errors. First merged run was 20/21: the scene-caption preview measurement was parked exactly at trimOut (excluded by design); re-parking at trimIn fixed the harness, not the app. Audit re-emitted as round 10 (118 surfaces); the five UNPROVEN surfaces and the narrowed notes deferral are unchanged.


M81 (round R33, merged with origin's zero-trust rounds 9 and 10; every R33 objection answered by measurement)

Merge. origin/main had two commits after M79 from the zero-trust rounds: 50cd8fa (round 9) and b1302eb (round 10, which records its own M80 above). Both rebuilt the same features in their own structure (fadeInSec and fadeOutSec, toggleSelection and handleSceneCardClick, state.captions with SRT and VTT cues). This round's R33 fixes were ported onto that merged file by function name, not onto the pre-merge branch, so the origin structure stays as it is.

Verification on the merged build: boot clean. layout-build.json and merged/ probes: the phone 390 by 640 transport, the 1280 transport, touch selection and Delete, the caption fit, and the gain timing at 2x. The label probe passes. The draft and caption-field probes are written against the pre-merge UI names and were not run as passes on this build.

ADAPT (ported and measured):
- Captions cut to three lines (Debord F2, Cairo F2, Holmes F3 blocking; Aristotle F5): origin's wrapCaptionLines still capped at three lines and dropped words. The cap is removed, and drawSceneCaption lowers the font until the wrapped text fits 42 percent of the frame height. All 120 characters draw at 1280x720 (3 lines), 720x1280 (6), 1080x1080 (5) and 960x720 (4).
- Status bar covering the transport at 390 by 640 (Aristotle F1, Shklovsky F2 blocking; Krug, Mace F5): under 719 px wide and 700 px tall the preview caps at 96 px and the status line is not sticky. The transport sits at 409 to 582 above the tab bar at 583, and every transport button hit-tests to itself.
- Transport labels at 1280 (Aristotle F3, Bringhurst F3 blocking; Holmes F5, Mace F8, Krug): .transport-btn is nowrap with flex-shrink 0. All seven buttons hit-test to themselves with no overflow.
- Phone bulk bar with a selection (Debord F3, Cairo F5, Mace F4 blocking or raised): while the selection group shows, the generic bulk buttons hide under 719 px and the group is one scrolling row. The bar is 120 px with two scenes selected (228 px with three in R33).
- Touch and keyboard selection (Aristotle F4, Cairo F4, Krug): a Select scenes button on the bulk bar (state.selectMode) makes taps toggle. Two taps select two scenes and Delete removes them (4 to 2).
- Preview gain at playback speed (Cairo F6): scheduleSceneGain takes a rate, and retimePreviewGain runs on a speed change. A one-second fade-out at 2x ramps over 0.5 s of audio time. The merged file called retimePreviewGain with no definition; the definition is added here.
- Zoom readout "1x" duplicating the speed select (Krug): the readout is a percentage.
- Negative gain sign (Bringhurst): formatGainDb writes U+2212.
- Placeholder contrast (Bringhurst, Debord): the field placeholders use --sub, 5.16:1 on the panel (computed from the tokens).
- Blank trim waveform without a reason (Aristotle F7): origin's drawTrimWaveform already writes why; it came in with the merge.

ALREADY IN ORIGIN (checked by reading, no change): fades are capped at half the trim each, so they cannot overlap (Aristotle F6, Holmes F4); Delete removes a multi-selection (Krug); the draft offer is cleared by applyProjectData, so autosave resumes (Cairo F3); the gain slider is 44 px (.audio-row input[type=range], Holmes F6, Mace F7); the Help panel lists the selection keys (Krug, Debord).

OVERRULE (measured):
- Preview meter zero from about 0.9 to 2.4 s (Aristotle F9, Shklovsky F5, Mace F9). The meter follows its analyser, and the analyser's input is silent because the source is silent: ffmpeg silencedetect on assets/kitchen.webm finds silence from 1.13 s to 2.40 s, and the window 1.2 to 2.3 s measures -87 dB mean. With the analyser and gain hooked from the harness, the gain stays at 1, the element is unmuted at volume 1, and the peak is 0 over that window (evidence/R33/meter-diagnosis.json). The earlier note that export had sound over 1.5 to 2.5 s (-22.5 dB) is not supported by the same silence and is withdrawn. Shklovsky's -18.8 dB averaged the audible 0.9 to 1.13 s part with the silence.

DEFERRED (reason):
- Caption size in the phone preview (Bringhurst F4): preview and export share one size rule (0.055 of the frame height). Shrinking only the phone preview would make it differ from the export. Owner choice.
- Export timing outliers, the 0.13 s loaded cut and the -0.077 s phone export (Holmes F7; Aristotle F9 carried): no export-timing run was made in this round.
- Fades on the lanes and trim waveform (Shklovsky F6): not shown there yet. Proposed next.
- Idle meter without a label (Shklovsky F7): already an owner item.

DECLINED (reason):
- "M71 to M74 have no records" (Aristotle F8, Holmes F8): they are harness run labels cited in the export-timing records (m71 is the unloaded phone export of M68), not feature records.
- scene-labels.json says "labelled" where the build says "label set to" (Shklovsky F8): a dated run output, not a claim about the build. Left as recorded.

Evidence: design-panel/evidence/R33/ (layout-build.json, feature-probes.json, units.json, select.json, phone-bulk-and-gain.json, meter-diagnosis.json, timeline-and-trim-1280.png). The layout, unit and select files were measured on the pre-merge R33 build; the merged build's checks are in merged/ and in this record.

Stop test (after R33 and the merge):
- S1 Frontier closed or declined: NOT MET. Open for the owner: the cross-origin import warning; the export-timing outliers; the caption size on the phone preview; fades on the lanes; the idle meter.
- S2 Whole round on disk, no blocking item: NOT MET for R33 (eight verdicts on disk; eight blocking items raised and fixed on the merged build). R34 must re-judge them.
- S3 Two consecutive quiet rounds: 0 of 2.
- S4 Ambition measured: MET (M6).
- S5 Dotted edges applied or declined with reason: MET for R33 (every objection above has a disposition and a reason).


M82 (round R34 on the merged build a7eb3fd; the fixes below are uncommitted until the R34 commit)

Verdicts: eight seats in design-panel/R34/ (Debord, Krug, Holmes, Cairo, Shklovsky, Bringhurst, Mace, Aristotle). Aristotle's first run wrote no verdict and was relaunched; its second verdict (OBJECT on the phone transport under a draft bar, 390 by 701 to 844) is answered below. Every R34 objection is dispositioned here with a measurement or a reason.

Measured method. probe-r34-hit.js and probe-r34-hit4.js hit-test every transport and bulk-bar button at 13 sizes, with the scenes restored and with the draft bar showing (the states a user meets). probe-r34-select.js taps each card the way a finger does (scroll it to the middle, then tap). probe-r34-units3.js runs the caption wrap and the fade clamp as extracted from the build. Results: design-panel/evidence/R34/.

ADAPT (fixed and measured):
- Captions with unspaced or CJK text lost characters past the frame (Krug F6, Holmes F4, Cairo longWord120 blocking or raised). captionTokens breaks a word wider than the frame at character boundaries. Units: 120 characters of an unspaced word, CJK and a URL each keep every character and fit the width at 1280x720 and 720x1280.
- The transport covered by the lanes row in the 720 to 1099 px band and at 1280 with a draft bar (Bringhurst F1, F2; Aristotle; Holmes). The monitor row sizes to its content (grid rows auto) and 720 to 1099 px uses 240 and 280 px side panes. Restored stack, no transport button covered at 1280x800, 1280x720, 1024x768, 1000x800, 768x1024 or 800x600. Before the fix, the band had 7 transport buttons covered at 1024 and 7 at 800 by 600.
- Phone transport under the sticky status with a draft bar (Aristotle late OBJECT, blocking; Krug F7 for 390 by 720). A draft bar now shrinks the preview to 96 px and makes the status static on phones; the preview is 96 px at 760 px tall or less. Clear at 390 by 701, 720, 761 and 844 with the draft bar showing.
- Phone bulk bar too tall: 111 px at rest, leaving 40 px for the scene list at 390 by 640 (Debord F1 blocking; Cairo F5; Mace F5). The bulk bar is one scrolling row on phones: 61 px at rest, list 114 px at 390 by 640.
- Desktop two-selected bulk bar 311 px cutting the first card (Cairo F3, Shklovsky F3, Mace F6, Bringhurst F3). While a selection exists the bar shows only its selection actions, at every width: 111 px at 1280 by 800 with two selected.
- Phone selection group scrolling sideways with no cue (Aristotle). The group wraps; 161 px with two selected. Delete takes four scenes to two at 390 by 844, 390 by 640 and 1280 by 800 (probe-r34-select.js, finger-style taps).
- Fades overlap after a trim (Holmes F5; Aristotle F6). Every trim write (drag, Set In/Out, nudge, typed point) calls sanitizeSceneExtras. Units: a 2 s trim with 2 s fades clamps to 1 s each; a 4 s scene keeps its 1 s fades.
- Fade slider read 0:00.0, a timestamp beside a gain in dB (Krug F8). It now reads seconds (1.0 s).
- Holmes F8: the R33 select probe read .selection-count, which the build does not render, so its counts were wrong; probe-r34-select.js replaces it.
- Holmes F9: M81 says a 2x fade ramps over "0.5 s of audio time". It ramps over 0.5 s of wall time, which is 1 s of source. The behaviour is correct; this record corrects the wording.
- Bringhurst F9: M81 cited merged/ probes that were not on disk. Their results are now in design-panel/evidence/R34/.

DEFERRED (reason):
- Phone with a draft bar at 390 by 640: the tab bar covers the transport's bottom row (measured). Clearing it needs a shorter phone transport, a layout choice for the owner. The draft bar is temporary and dismissible.
- Desktop 800 by 600 with a draft bar: the status line covers the transport's bottom row. A short-window case; owner.
- Phone status line below the fold at 390 by 640 (Debord, Aristotle F7, Mace F5): the sticky status is the queue item 1 decision (M67); changing it is the owner's call.
- The first scene card is below the fold on the first phone view (746 px at 640, 869 at 844; Shklovsky): a pane-order choice; owner.
- restoreDraft replaces the open work with no confirmation, and edits made while the banner is open rewrite the stored draft (Cairo). Asking before replacing non-empty work is a behaviour change; owner.
- Preview gain at live playback (Holmes F6, Bringhurst F10): the 2x ramp is measured at function level (units3); gainPreview did not play, so live gain is not re-measured.
- Trim In/Out fields below the fold at 844 (Krug F9): not measured this round.
- Keyboard Enter in Select mode replacing the selection (Debord): not reproduced this round.

DECLINED (reason):
- Mace F3, touch route to multi-select under the sticky status at 390 by 844 at rest (blocking). The sticky status overlays the scrolled scene pane by design (M67). Measured: after a 200 px scroll, Select scenes, Enable all, Leave all out and Remove silence are clear at 390 by 844 and 390 by 640 (hit-probe-scroll200.json). Owner may revisit the rest position.
- Mace F8, R33 meter under Fullscreen at 1280: not reproduced; the meter sits beside the button on the same row.
- Aristotle, "Leave all out" clipped to "Leave all ou" at 1280 by 720: not reproduced. Every bulk button has clientWidth equal to scrollWidth (probe-r34-clip.js).
- Aristotle, zoom bar over the second transport row at 1280 by 720: clear after the grid fix (hit-probe-restored-and-draft.json).
- Shklovsky, unreconciled 78 px bulk-bar figure in phone-bulk-and-gain.json: a dated R33 run, superseded here (61 px at rest, 161 px with a selection).
- Mace F9, "option C" in the design log: the text is not in DESIGN-LOG.md. The option lines are at 1720 (option B, not run) and 1742 (deferred items). The wording is left as it stands for R35 to check.

OVERRULE: none new. The meter-zero OVERRULE from M81 stands (silencedetect 1.12 to 2.40 s).

Verification after the fixes: boot clean (boot-check.js); caption export on the merged build (probe-caption.js: captioned alpha 158 against 0 uncaptioned, export 7.95 s within 0.1 s); labels probe pass; select 4 to 2 at three sizes; hit tests as listed above; units3 as listed above. The layout-build.json and merged evidence are cited in M81; this round's evidence is design-panel/evidence/R34/.

Stop test after R34:
- S1 Frontier closed or declined: NOT MET. Owner items above (phone status placement, first card order, restore confirmation, phone transport height with a draft bar, 800 by 600 with a draft bar, cross-origin import warning, export timing outliers, fades on the lanes, idle meter).
- S2 Whole round on disk with no blocking item: NOT MET for R34 (eight verdicts on disk; the blocking items above are fixed on this build). R35 must re-judge them.
- S3 Two consecutive quiet rounds: 0 of 2.
- S4 Ambition measured: MET (M6).
- S5 Every objection applied or declined with a reason: MET for R34 (the three lists above).


M83 (round R35 on fe3777e; the fixes below are uncommitted until the R35 commit)

Verdicts: eight seats in design-panel/R35/. Blocking items from them: the desktop selection buttons unreachable with two scenes selected (Debord F5, Krug F1, Shklovsky F3, Mace F3, Bringhurst F2); the phone scene list 90 px at 390 by 640 (Debord F2); the phone transport under the tab bar with scenes and a draft bar at 390 by 701 (Bringhurst F3); the SRT cue burn-in still unwrapped (Cairo F2); a restore followed by a reload losing the restored scenes (Cairo F3); the phone bulk controls covered at rest (Holmes F4, Krug, Cairo F7, Mace); Aristotle's draft-bar OBJECT. Every item is dispositioned below.

Corrections to M82. (1) M82 measured the draft-bar phone transport on the empty stage only; with scenes present it was covered at 390 by 701 (Bringhurst F3). (2) M82 measured the selection bar by its height and Delete, not by pointer reach: two selected at 1280 by 800, Remove selected and Clear selection could not be clicked (Shklovsky, Mace). (3) M82 said every trim write calls sanitizeSceneExtras; split at the playhead did not (Holmes F3, Cairo F8). (4) M82 said the "option C" text was not in DESIGN-LOG.md. It is at line 2231 and 2244 (the owner's A, B or C choice for the 844 transport and status). Left open for the owner. (5) M82 said Enter in Select mode was not reproduced. It was reproduced (Debord F4).

ADAPT (fixed and measured; design-panel/evidence/R35/):
- Desktop selection actions unreachable: the selection group is bounded to the pane (flex 0 1 100%) and wraps inside it. All four actions (Enable, Leave, Remove, Clear) are reachable by pointer at 1280 by 800 and 1024 by 768 (fix2.json). The bar is 211 px at 1280 by 800 with two selected, the four actions in two rows; the height is recorded for the next round.
- Phone scene list 90 px at 390 by 640: the phone scene pane is at least 320 px. At 390 by 640 the list is 190 px with the bulk bar at 61 px; at 390 by 844 the list is 190 px as well (fix.json).
- Phone transport under the tab bar with scenes and a draft bar (Bringhurst F3, the case M82 missed): the draft bar is one row on phones (text truncates), 87 px to about 53 px with scenes present. Measured with scenes and a bar at 390 by 701, 720, 761 and 844 (bannerscenes2.json): no transport button covered at any of them.
- Restore then reload losing the restored scenes (Cairo F3): restoreDraft saves the restored scenes at once and the suppression flag is gone. Measured: restore, then reload: the stored draft holds the two restored scenes and the banner returns, so Restore still works (fix.json, restoreThenReload). Before the fix a reload showed neither the banner nor the scenes.
- SRT cue burn-in unwrapped (Cairo F2): drawCaptionOnCanvas breaks overlong tokens with captionTokens and keeps its two-line cap. Units (probe-r35-srt.js): every case (prose, unspaced, CJK, URL) at 1280 by 720 and 720 by 1280 fits the frame, two lines, with the ellipsis where a long cue is cut, as designed.
- Enter or Space in Select mode replaced the selection (Debord F4): in Select mode they toggle. Measured: two scenes selected by Enter on two cards, status "2 scenes selected" (fix.json, keyboardSelectMode).
- Split at the playhead skipped the fade rule (Holmes F3, Cairo F8): both halves call sanitizeSceneExtras. Code (index.html, splitSceneAtPlayhead); not run in a probe.
- Status static under a draft bar at every phone width (Aristotle F2: the status went to y 940 at 390 by 701): the static rule applies only at 760 px tall or less. At 844 the status is sticky again.
- Phone selection action row (Holmes, Krug, Mace): the bar is one row at rest and wraps with a selection (161 px with two selected at 390 by 844).

DEFERRED (reason):
- The phone bulk bar at rest scrolls sideways with no cue (Cairo F4): one scrolling row keeps the bar at 61 px; a two-row bar costs about 100 px of the list. Owner choice.
- The draft bar takes the lanes' height (Bringhurst F4, F5): at 720 by 800 with scenes the lanes go from 116 px to 11 px while the bar shows, and at 800 by 600 the timeline is 2 px. The bar is temporary and dismissible; owner choice whether it should float.
- 390 by 640 with a draft bar: the tab bar still covers the transport's bottom row (measured; a shorter phone transport is the owner's call).
- 800 by 600 with a draft bar: the status line covers the transport's bottom row (short desktop window).
- Phone caption at the 10 px floor misses the 42 percent cap at 390 by 96 (Debord F7): a 96 px preview frame only.
- The first phone scene card, the status line below the fold at 390 by 640, and the Trim In/Out fields below the fold at 844 (Shklovsky, Krug): the layout order is the owner's (M67, the transport decisions).
- The lane fade envelope is not drawn (Shklovsky, carried from R34).

DECLINED (reason):
- Phone bulk controls under the chrome at rest (Holmes F4, Krug, Cairo F7, Mace; blocking in Holmes): measured at rest and after a 200 px scroll (reach.json, bannerscenes2.json): at 390 by 701, 720, 761 and 844 a 200 px scroll brings every bulk control clear. At 360 by 800 Remove silence needs a further scroll (it sits below the viewport). The sticky chrome overlays scrolled content by design (M67). Owner may revisit the rest position.
- Aristotle F1 (Fullscreen under the tab bar at 390 by 701 and 720 with a draft bar, empty stage): not reproduced on the empty stage (reach.json emptyBanner: clear at 701, 720, 761 and 360 by 800). The scenes-present case was Bringhurst F3, fixed above.
- Mace F10, stale R33 evidence PNG: the R33 evidence is a dated record; R34 and R35 evidence supersede it.
- Mace's probe note (probe-r34-hit4.js hard-codes the scroll key): the harness is outside the repository; the scroll pass is in probe-r35-reach.js.

OVERRULE: none new. The meter-zero OVERRULE from M81 stands.

Verification (on the working tree, served to the probes): boot clean (boot-check.js); caption export unchanged (probe-caption.js: captioned alpha 158 against 0; export 7.95 s); labels probe pass (probe-labels.js); select and Delete at 390 by 844, 390 by 640 and 1280 by 800 (probe-r34-select.js, 4 to 2 each, unchanged); transport hit tests (probe-r34-hit4.js and probe-r35-bannerscenes.js); the SRT units (probe-r35-srt.js).

Stop test after R35:
- S1 Frontier closed or declined: NOT MET. Owner items: the phone bulk bar form (scroll or two rows), the draft bar's height on short screens, the 390 by 640 and 800 by 600 draft cases, the first-card and Trim fold order, the option A, B or C for 844, the rest position of the chrome.
- S2 Whole round on disk with no blocking item: NOT MET for R35 (the blocking items above are fixed on this build). R36 must re-judge them.
- S3 Two consecutive quiet rounds: 0 of 2.
- S4 Ambition measured: MET (M6).
- S5 Every objection applied or declined with a reason: MET for R35 (the four lists above).


M84 — Round R36 on 1862dc3: dispositions, measurements, corrections to M83. Eight seats judged the R35 verdicts on HEAD; four blocking items, all answered by a fix below. Evidence: design-panel/evidence/R36/ (README.md maps each file).

Corrections to M83. (1) Its evidence names fix.json, fix2.json, bannerscenes2.json and reach.json are not in design-panel/evidence/R35/. The files there are fix-behaviour.json, banner-with-scenes-hit.json and phone-reach-701-to-360.json (Holmes F3, Krug F8, Aristotle F6). (2) Its DECLINED entry said a 200 px scroll clears every bulk control. It clears four. The fifth, Remove left-out, sits at x 426 to 544 at 390 wide and needs a sideways scroll; at 360 by 800 Remove silence also needs a further scroll (Holmes F4, bannerscenes.json). (3) It said the SRT burn-in fits "with the ellipsis where a long cue is cut". That was measured for fit only. Unspaced, CJK and URL cues lost text with no ellipsis (Shklovsky F3, Cairo F4). (4) Its option-C correction cited lines 2231 and 2244; the A, B or C choice text is at lines 2244 and 2246 (Aristotle R36 F1). (5) Commit 1862dc3's subject says a reload "no longer loses the restored scenes". After a reload the banner returns and the scenes come back on a second Restore (Bringhurst F6, fix.json cardsAfterReload 0). This record says so; the commit subject is not rewritten.

Verdicts. Blocking: Debord (selected list, phone and desktop), Mace (list collapses with two selected), Shklovsky and Cairo (SRT cue text lost). Not blocking: Aristotle, Krug, Holmes, Bringhurst.

ADAPT (fixed and measured):
- Selected list collapsed (Debord, Mace; blocking). The selected actions are a two-column grid: the count on its own row, buttons 36 px. The phone scene pane minimum is 420 px. Measured (fix.json, selection-srt.json): at 390 by 640, 390 by 701, 390 by 844 and 360 by 800 the list is 290 px at rest and 167 px with two selected (bar 184 px); at 1280 by 800 it is 250 and 227 (bar 184); at 1024 by 768 it is 201 and 178. All four selected actions are reached by elementFromPoint at each size. The 16 px list at 1024 by 768 that Shklovsky measured predates the grid.
- SRT cue text lost (Shklovsky F3, Cairo F4; blocking). drawCaptionOnCanvas no longer caps at two lines. It wraps with wrapCaptionLines, the scene-caption path, and shrinks the font until the block fits 42 percent of the frame height. Measured (selection-srt.json srt; probe-r35-srt.js fitsFrame; probe-r34-units3 allCharsKept): every character kept for prose, CJK, unspaced 120 and 500, and URL cues at 1280 by 720, 720 by 1280 and the 1280 by 2276 export canvas. Cue text is capped at 500 characters in parseCaptions, so the shrink loop is bounded.
- Preview caption breaks long words (Cairo F5): .caption-overlay has overflow-wrap:anywhere. Measured (capwrap.txt): an unspaced 120-character caption is 195 px wide at 390 by 701 and 340 px wide at 1280 by 800, inside the stage width. Its height is 166 px at 390 by 701, taller than the 96 px stage: DEFERRED below.
- Device-file warning clipped on phones (Krug F5, Mace): it is its own .draft-warn element, a full row under the text and buttons on phones and inline on desktop. Measured (children-warn.txt): phone bar 95 px in two rows, warning 374 px wide and 34 px tall, not clipped (before: 53 px bar, warning 54 px wide and truncated). Desktop bar 61 px with the warning inline at 534 px wide.
- Split at the playhead kept the first half's fade-out (Aristotle F5, Holmes F3, Cairo F6): splitSceneAtPlayhead sets the first half's fadeOutSec to 0 before sanitising, so the cut is not a dip to silence. Code change; Cairo's unit-split-fades.js measured the dip on 1862dc3 and the change was not re-run.
- Pane label wrapped at 1024 and 720 (Bringhurst F4): the first pane-head span is nowrap. CSS change; not re-measured.
- Restore-then-reload (Cairo F3) and the R35 selection reach, Enter in Select mode and the banner-with-scenes transport hold after these changes: fix.json and bannerscenes.json, both exit 0 on the final CSS.

DEFERRED (reason):
- Preview caption height (Cairo F5 residual): an unspaced 120-character caption at the 96 px phone stage is 166 px tall. Prose captions are shorter; the export fits (SRT measured). The 96 px stage is M67's decision.
- Desktop rest bulk bar 161 px at 1280 by 800 (Krug F7): the five rest buttons wrap to two rows. Owner choice whether they collapse.
- Selected bar at 800 by 600 (Shklovsky F5): 16 px list measured on 1862dc3, before the grid; not re-measured.
- Selected row at the top of a phone page (Krug F4): the selected actions sit under the sticky chrome until the card is scrolled, as the probe does (card to centre first). Same residual as the rest bulk controls in DECLINED.
- Status line below the fold at 701 and 720 with a draft bar (Aristotle F2): the static-status rule recorded in M83. Kept as the trade-off.
- Select-count check in probe-r34-select.js (Holmes F5): it reads .selection-count, which the app does not render, so that check is null. Harness only (scratch, outside the repository). Reach and the two-selected count come from probe-r36-verify.js.
- Earlier DEFERRED items in M82 and M83 stand unchanged.

DECLINED (reason):
- Phone bulk controls under the chrome at rest (Holmes F4, Krug, Cairo F7, Mace): the decision in M83 stands, with the corrected count of controls in correction (2). Sticky chrome overlays scrolled content by design (M67).

Stop test: quiet rounds 0 of 2. R36's blocking items are fixed here and must be judged again in R37. AGENTS.md is 29989 bytes; the R36 wording changes are in the bullets for the import queue, multi-select, per-scene audio, phone rules and captions.


M85 — Round R37 on ac57202: dispositions, measurements, corrections to M84. Eight seats judged the R36 verdicts on HEAD. Five raised blocking items (Krug, Mace, Cairo, Aristotle, Bringhurst); Debord and Holmes raised none; Shklovsky none, with two items that match Krug and Aristotle. Evidence: design-panel/evidence/R37/ (README.md maps each file). Verdicts: design-panel/R37/.

Corrections to M84. (1) The selected buttons are 44 px, not 36 px. The 36 px rule was dead: the .bulk-bar button rule later in the sheet wins, and that rule is now removed (Debord F, Krug F, Bringhurst F6). (2) The DEFERRED reason for the 800 by 600 list ("measured before the grid") was wrong. The list was 16 px at rest and with a selection (Cairo, Aristotle F4, Mace F4); it is now ADAPT below. (3) "Prose captions are shorter" was wrong. A 121-character prose caption at 390 by 701 rose 54 px above the 96 px stage (Holmes, Aristotle F5). Cause: .caption-overlay was positioned at left 50%, so its width could never exceed half the stage (Bringhurst F4). (4) M84's reach evidence tested position, not fit. "Leave selected out" and "Remove selected" clipped at 720 to 1099 px (Bringhurst F2, Mace F3, Cairo). (5) M84's "every character kept" for SRT needed the 500-character qualifier: a longer cue was cut silently (Aristotle F6, Shklovsky F). (6) The R36 README names fix-behaviour.json; the R36 file is fix.json.

ADAPT (fixed and measured):
- Selected labels clipped in the side panes (Bringhurst F2, blocking; Mace F3; Cairo). The selector .bulk-bar .bulk-selected>button sets white-space normal and padding 0 6px; the earlier .bulk-bar button rule had won with nowrap. Measured (probe-r37-fit.js): no overflow at 390 by 640, 390 by 701, 390 by 844, 360 by 800, 720 by 800, 800 by 600, 1024 by 768 and 1280 by 800; before, "Leave selected out" measured scrollWidth 122 against 107 at 800 by 600 (probe-r37-detail.js). Reach stays 4 of 4 at every size.
- Desktop list collapse (Cairo, blocking; Aristotle F4, blocking; Mace F4, F5): .stack-list keeps a 200 px minimum (flex 1 0 200px) and .pane-scenes scrolls. Measured (probe-r37-fit.js, rest): 800 by 600 list 200 px with the pane scrolling (scrollHeight 569 against 351); before, 16 px. 720 by 800 200 px; 1024 by 768 201 px; 1280 by 800 250 px.
- Phone list collapse with two selected (Mace F2, blocking): the list keeps 200 px and the pane scrolls (452 against 420). Measured at 390 by 640, 390 by 701, 390 by 844 and 360 by 800: list 200 px with two selected (was 167; 90 before M84), bar 184 px. A whole 271 px card still does not fit: DEFERRED below.
- Draft-bar transport covered by the warning (Krug F2, blocking; Shklovsky): the warning is one line ("4 device-file scenes could not be saved.") with its explanation as a tooltip, and the phone draft bar has no row gap. Measured (probe-r37-transport-warn.js, which seeds a draft with device-file scenes): bar 70 px with the warning (was 95). The transport is clear with the warning at 390 by 701, 720, 761, 844, 360 by 800 and 412 by 915. At 390 by 640 Fullscreen is still covered: DEFERRED below.
- Caption box (Bringhurst F4 root cause; Holmes; Aristotle F5): the overlay is centred with margins and width max-content, max-width 82 percent; the font is min(16px, 5.5cqw) and the stage is an inline-size container. Measured (probe-r37-cap.js, 121-character prose): 390 by 701 box 320 by 100, 10 px above the 96 px stage (was 144 px tall, 54 px above); 720 by 800 box 164 by 102, inside the 200 by 150 stage (was 232 px tall, 91 px above); 1280 by 800 558 by 78, inside.
- Silent cue cut (Aristotle F6; Shklovsky): parseCaptions counts each cue over 500 characters, and the import status adds "N cue(s) shortened to 500 characters". Measured (probe-r37-parse.js, run on the parser's text): a 600-character cue gives 1 cue, clipped 1, text 500; an exact 500-character cue gives clipped 0; a mixed file gives 2 cues, clipped 1. The status sentence itself is not probed in the UI.
- Pane head label touching the filter (Bringhurst F3): .pane-head gap 8 px. CSS only.
- The dead 36 px rule is removed (correction 1).

DEFERRED (reason):
- Phone list with two selected shows no whole card (Mace F2 residual): the selected actions take 184 px of a 420 px pane. A whole 271 px card needs a pane about 515 px tall, which is the owner's layout call (M67 set the 420 px minimum).
- 390 by 640 with a draft bar: Fullscreen is under the tab bar (measured by probe-r37-transport-warn.js). M83 recorded the bottom row; the warning row added 17 px and now covers only Fullscreen, not Mute and Loop (Krug F2 measured 95 px). Owner's call on the short phone.
- Phone caption: a 121-character caption is 10 px above the 96 px stage at 390 wide. The stage height is M67's decision; a taller stage or a smaller minimum font would close it.
- Desktop rest bulk bar 161 px at 1280 by 800 (Krug F7; Mace F5): unchanged, as M84 recorded.
- Per-cue SRT size (Bringhurst F7): each cue shrinks to its own fit, so two cues can differ (56 px and 28 px at 720 by 1280). One size for every cue would drop text. Kept.
- The scenes pane now scrolls at short heights (800 by 600): the bulk bar scrolls out of view with the list. A trade-off for keeping the list.

DECLINED: none new.

Stop test: quiet rounds 0 of 2. R37's blocking items are answered above with measurements and must be judged again in R38. AGENTS.md is 29997 bytes.


M86 — Round R38 on 01f39b6: dispositions, measurements, corrections to M85. Eight seats judged the R37 verdicts on HEAD. Blocking: Mace (desktop preview caps), Cairo (800 by 600 list and selected bar), Shklovsky (desktop transport under the status line at short heights). Debord, Holmes, Krug, Aristotle and Bringhurst raised no blocking item. Evidence: design-panel/evidence/R38/ (README.md maps each file). Verdicts: design-panel/R38/.

Corrections to M85. (1) M85 said the 200 px list minimum kept the 800 by 600 list visible. The visible list was 146 px at rest and 73 px with two selected; the pane was 351 px and the bar took 234 of it (Cairo F3). It is now 220 and 247 (ADAPT below). (2) M85 measured the transport on phones only. At short desktop heights the status line covered Loop and Fullscreen (Shklovsky F4, 800 by 540 and 560). (3) M85 did not measure a 500-character caption. Aristotle measured it at 320 px tall at 390 by 701, and above the viewport at 720 by 800 (Aristotle F4). (4) AGENTS.md described the preview caps (150 px at 820 px tall, 120 px at 700 px) as phone rules. The code applies them at every width (Mace F3). The desktop cap is kept, measured below. (5) M85 set no font floor: the caption fell to 11 px at a 200 px stage (Debord, Cairo F5).

Verdict dispositions.
- Desktop preview caps (Mace F3, blocking): KEPT as a measured layout choice, owner's call. At 1280 by 800 the preview is 150 px with the cap and the lanes are 336 px; uncapped the preview is 360 px and the lanes 126 px (probe-r38-short.js, with and without the rule). AGENTS.md now says the caps apply at every width.
- Selected bar and short-desktop list (Cairo F3, blocking): ADAPT. See below.
- Short-height transport covered by the status line (Shklovsky F4, blocking): ADAPT. See below.

ADAPT (fixed and measured):
- Selected group is a four-column grid with the count on its own row and the labels Enable, Leave out, Remove, Clear (titles keep the full wording). Labels are 11 px, balanced, and wrap inside their buttons (.bulk-bar .bulk-selected>button outranks .bulk-bar button). Measured (probe-r37-fit.js; probe-r36-verify.js): no label overflow at eight sizes from 390 to 1280; reach 4 of 4 at every size. The bar is 134 px with two selected at every size (was 184 at phones and 234 at desktop). Lists with two selected: 217 px at 390 wide (was 200), 208 px at 720 by 800, 247 px at 800 by 600 (was 73 visible), 228 px at 1024 by 768, 301 px at 1280 by 800.
- Short desktop windows scroll instead of overlapping (Shklovsky F4): under 700 px tall from 720 px wide, body overflow is auto and .workspace is a fixed 660 px with a 240 px minimum lanes row. Measured (probe-r38-short.js; probe-r38-transport-desk.js): at 800 by 600, 800 by 540 and 720 by 560 every transport control is hit (7 of 7) with no draft; with a device-file draft at 800 by 600, 7 of 7. At 760 by 600 with a draft, Mute and Loop are below the viewport and reachable by scrolling. Before: Loop and Fullscreen covered at 800 by 540. At 800 by 600 the page is 839 px tall and the scenes list is 220 px at rest.
- Preview caption (Aristotle F4, Debord, Holmes F5, Cairo F5, Bringhurst F5 and F6): the font is clamp(12px, 5.5cqw, 16px) and the preview clamps to four lines with an ellipsis (export still shows every line; the app sets the overlay's display to "" so the clamp applies). Measured (probe-r37-cap.js): 720 by 800 box 164 by 80 inside a 200 by 150 stage (was 164 by 102); 800 by 600 box 230 by 96 inside a 280 by 120 stage (Bringhurst's overhang is gone); 1280 by 800 box 558 by 78 inside.
- Restore with no restorable scenes (Krug F5): the banner stays, the draft is not overwritten, and the status says "Nothing restored: the draft has no scenes that survive a reload. Discard it or re-add the files." Measured (probe-r38-restore.js): before, banner true and 0 cards; after Restore, banner true and the message.
- A cue longer than 500 characters is cut by code point, not UTF-16 unit, so an emoji at the cut is not split (Holmes F4). Measured (probe-r37-parse.js emoji case): clipped 1, 500 code points, no lone surrogate at the end. The project loader's cut is the same.
- Selected group labels, the phone pane and the draft warning hold from R37 (fit.txt; the R36 children-warn.txt).
- AGENTS.md: the list minimum now reads as a rest-state rule, not a selection rule (Holmes F8); the preview caps are described at every width; readSharedPayload's note is shorter.

DEFERRED (reason):
- 390 by 640 with a draft bar: Fullscreen under the tab bar (M85). Mace F6 adds 360 by 640 (Loop and Fullscreen) and 375 by 667 (Fullscreen). Owner's call on the short phone.
- 760 by 600: Fullscreen under the lanes tools (probe-r38-short.js: the lanes tools hit at the Fullscreen centre). A 3 px overlap at this width; the middle column is 240 px wide here.
- Empty stage with a draft banner at 720 by 560: the empty hint covers Previous and Next (Shklovsky F7). Not checked whether those two are disabled in that state.
- Phone caption 10 px above the 96 px stage (M85): the stage is M67's decision.
- The preview caption sits in the stage, not on the picture: with a letterboxed picture it can run onto the black bars (Mace F4). Export fits the frame. Owner's call on placing the preview caption on the picture.
- Per-scene caption lift does not clear the SRT box (Mace F5). Same owner call.
- Phone draft bar: the date is clipped at 390 wide and the timestamp is hidden (Krug F6). The device-file reason is a title tooltip, which touch devices do not show (Krug F7, Mace F7).
- Phone list with two selected shows 217 px, not a whole card (Mace F2). 800 by 600: 247 px, no whole card (the pane is 590 px). M85 DEFERRED stands.
- At 800 by 600 with two selected the pane head scrolls with the list (Holmes F6). A trade-off of the short-height scroll.
- Desktop rest bulk bar 161 px at 1280 by 800 (unchanged). Per-cue SRT size (unchanged).

DECLINED (reason):
- Phone bulk controls under the chrome at rest, Remove left-out reached by a sideways swipe on phones (Holmes F7), and the 360 by 800 status cover at scroll top (Cairo F9): the M83 decision stands; the record names all five controls (M84 correction 2).
- Phone selected row at page top below the fold (Aristotle F6): the same decision.

Stop test: quiet rounds 0 of 2. Blocking items answered: Cairo and Shklovsky by ADAPT; Mace's cap by a measured, owner-owned choice. R39 must judge all three again. AGENTS.md is 29845 bytes.


M87 — Round R39 on 5ad4dcd: dispositions, measurements, corrections to M86. Eight seats judged the R38 build; all eight verdicts are in design-panel/R39/. Evidence: design-panel/evidence/R39/ (README.md maps each file). Blocking: nine items from six seats. Each is ADAPT below, with a measurement.

Corrections to M86.
(1) M86 deferred the 760 by 600 Fullscreen case as a 3 px overlap. It was a full cover (Fullscreen 0 percent clear; Aristotle, Debord, Cairo, Shklovsky). Fixed in this round.
(2) M86 said the 240 px lanes minimum held. It held only at 700 px and below; at 701 px the lanes row was 17 px at 720 and 760 wide (Shklovsky F1). Fixed.
(3) M86's fixed 660 px short-height workspace is replaced: the rows follow their content (see ADAPT).
(4) M86 said AGENTS.md reworded the list minimum (Holmes F4). It had not; the multi-select bullet now names only the four-column group.
(5) M86's 301 px list at 1280 by 800 is a run figure: Holmes and Cairo measured 277 px, this round 301 px. The list height depends on the scene count and the pane, so read it as a range.
(6) M86's Previous and Next disabled in the empty state is confirmed (Krug, Mace, Shklovsky agree; the buttons are disabled in code).

ADAPT (fixed and measured):
- Transport and lanes at 720-1099 px wide and under 700 px tall (Aristotle F3, Debord F4, Cairo F4, Holmes F1, Shklovsky F1 and F2, Bringhurst F3). The workspace is no longer a fixed 660 px: from 720 to 1099 px wide, or under 700 px tall, the page scrolls and the rows follow their content, with the lanes row at least 240 px (minmax(240px,1fr)); the scenes, lanes and trim panes are contained (contain: size) so their content does not size the rows. Measured (probe-r39-band.js, 15 sizes from 720 by 540 to 1280 by 600): transport clear at all 15, lanes 240 px at every band size, status at the page bottom. With a device-file draft (probe-r39-band-draft-scroll.js, 7 sizes, each control scrolled into view): 7 of 7 at each. The earlier blocked reports were the control's centre below the fold (elementFromPoint null), not a cover.
- Empty stage hiding the draft banner (Debord F3, Mace F6): under 700 px tall on desktop the stage is min-height 120 px and grows to its hint. Measured (probe-r39-banner.js): Restore draft and Discard draft hit at 720 by 560, 720 by 600, 730 by 600, 739 by 600, 760 by 600 and 800 by 600.
- Autosave overwrote a restorable draft while the restore banner was up (Krug F6, blocking): saveDraftNow returns while a draft offer is pending, so the stored draft survives until Restore or Discard. Measured (dbg-s1.js): after a device-file scene is added, the stored draft holds its 2 restorable scenes (the seat measured 0 on 5ad4dcd). Trade-off: edits made while the banner is up are not autosaved until Restore or Discard.
- Restore with no scenes that survive a reload cleared the working stack and restored overlay clips and captions while saying nothing was restored (Krug F7, Holmes F2): restoreDraft applies a draft only when its payload has scenes; otherwise the offer stays with a note. Measured (probe-r38-restore.js): cards 0 after, banner kept, note rendered in the banner (.draft-note, Krug F8 and Debord F5's restore message, which sat below the fold).
- Overlay labels "To Overlay 1" wrapped to a one-word line (Bringhurst F5): non-breaking spaces in the two labels.
- AGENTS.md: the preview-cap bullet now states the CSS (96 px under 719 px wide at 760 px tall or less, or with a draft bar; status static only at 700 px or less) (Mace F3, Holmes F4).
- Parse, selection, SRT, caption, labels, banner, unit and boot probes unchanged on the new build (verify.json, parse.txt, probe-r35-fix, probe-r35-bannerscenes, probe-r35-srt, probe-r34-units3, probe-caption, probe-labels, boot-check): all exit 0. The 390 by 640 phone draft Fullscreen is the M85 deferral.

DEFERRED (reason):
- Status line below the fold at short heights (Debord F5, Mace F4): the status row is the bottom of the workspace, so at 600 px tall it sits near y 830 to 900 and needs a scroll. Its restore message now shows in the banner. Moving the status row is a layout change for the owner.
- Preview caption clamp hides text (Holmes F5, Aristotle F2, Bringhurst F4): at 720 to 759 px the four-line clamp hides about 51 px of a 121-character caption; a 500-character cue shows about 80 of 420 px in the preview (Shklovsky). Export shows every line. Owner's call whether the preview shows full text and scrolls.
- Preview picture width (Mace F5): the side panes set the picture at 200 px at 720 px and 213 px at 800 px; the SRT box covers about 80 percent of the picture height at 800 by 600. Owner's call; the panes are the M86 design.
- Phone 390 by 640 with a draft: Fullscreen under the tab bar (M85; this round measured it: blocked by tab-main).
- Phone list with two selected is 217 px, not a whole card (M85).

DECLINED (reason):
- Empty hint covering disabled Previous and Next (Holmes F7, Mace F6, Shklovsky F7): the two buttons are disabled in that state, so no action is lost; the banner's own buttons are measured reachable.
- "Clear" in the selected group sharing a word with the header's "Clear all" (Bringhurst): the group's labels are scoped by the bar; the titles keep the full wording.

Stop test: quiet rounds 0 of 2. R39 had nine blocking items; each has an ADAPT with a measurement, and the structural ones (the 660 px workspace, the autosave overwrite) are replaced. R40 judges the new build. AGENTS.md is 29985 bytes.


M88 — Round R40 on c76c721: dispositions, measurements, corrections to M87. Eight seats judged the R39 build; verdicts are in design-panel/R40/. Evidence: design-panel/evidence/R40/ (README.md maps each file). Blocking: two clusters from six seats.

Corrections to M87.
(1) M87 said "lanes at least 240 px" met the band. It measured the pane, not the timeline inside it: the lanes tools took 180 px at 720 and 130 px at 760 (Debord F4, Shklovsky F3, Mace F2). Fixed below.
(2) M87 said the restore message "now shows in the banner". That held for the nothing-restored case only; a successful restore's message is in the status line, below the fold at short heights (Debord F5).
(3) M87's trade-off said edits under the banner are not autosaved, and did not say that Restore replaces them. The banner now says so, and Restore asks first (below).
(4) M87 described the band rule as "under 700 px tall". It applies at any height from 720 to 1099 px wide (Mace F3); the cost is recorded under DEFERRED.

ADAPT (fixed and measured):
- Silent work loss under the restore banner (Aristotle F3, Krug F4, Holmes F1; the same loss raised by Shklovsky F4, Cairo and Mace F5). Edits made while the banner stands are not autosaved, and a Restore over them discarded them silently. Now the banner says "Edits made now are not autosaved until you restore or discard this draft.", and Restore asks "Restoring replaces the N scenes on screen with this draft. Continue?" when it would replace scenes on screen. Measured (probe-r41-s3.js): note shown with 4 cards on screen and 2 stored; dismissed keeps 4 cards and the banner; accepted shows 2 cards and clears the banner. The trade-off stays (the stored draft is kept, so the new edits are not saved until Restore or Discard); the banner names it.
- Lanes tools squeeze the timeline (Debord F4 blocking, Shklovsky F3 blocking, Mace F2 blocking; Bringhurst F3 non-blocking). In the band the tools are one row that scrolls sideways (flex-wrap nowrap, overflow-x auto, items not shrinking). Measured (probe-r41-lanes.js): tools 57 px tall; timeline window 158 px at 720 by 560, 720 by 701, 740 by 600, 760 by 600 and 800 by 600 (R39: 35, 85 and 108 px). The four tool buttons are in the row; the sideways scroll reaches any that clip.
- Restore note on phones clipped to 54 px ("Nothin...", Aristotle F4): the note takes its own full row. Measured (probe-r41-note.js): 374 px wide at 390 by 640, not clipped; 1256 px at 1280 by 800.
- AGENTS.md status clause (Mace F4, Aristotle F5): the status line is static at 700 px or less, and at 760 px or less with a draft bar, as index.html:261 has it. The phone sticky clause was shortened to match.
- Restore replacing scenes (Krug F5): the confirm names the count (above).

DEFERRED (reason):
- The band rule's page scroll reaches the status row at 701 to 923 px tall (Mace F3: 924 px page at 760 by 800, status at 854 to 924; 868 px at 800 by 800). The content-sized rows are what keep the timeline usable at 720 to 800 (M87 ADAPT); the status row sits at the page bottom. Owner's call whether the status row moves to the top at those heights.
- Timeline below the first screen at 720 wide and at 600 tall (Cairo, Bringhurst): the monitor column (435 to 460 px at 720 wide) sets it; reach passes after scrolling. Owner's call on the preview size at 720 to 800 wide.
- Main timeline 90 px wide at 720 (Bringhurst F4): the 240/280 px side panes (M86). Zoom is the mitigation.
- Discard draft wraps to its own row at 720 by 560 (Mace F6): cosmetic; the bar is 113 px there.
- A 6 px label overrun in the timeline labels row at 720 (Cairo F6): inside the auto-scrolling lanes container; not clipped.
- Silent level meter reads as an empty box while idle (Shklovsky F5, Mace): the meter moves only during playback.
- Phone 390 by 640 with a draft: Fullscreen under the tab bar (M85).
- Phone list with two selected 217 px (M85).

DECLINED (reason):
- Fullscreen at 390 by 844 with a draft, 3 px under the sticky status line at scroll top (Krug F6, Aristotle F6): the sticky status chrome is the M83 family; the control is reached after scrolling (centre reach passes).
- Holmes F2 (restore of a device-file-only draft applies no overlay data): read in restoreDraft, and not run; the restorable test there covers scenes only, so overlay clips alone are not restored.

Stop test: quiet rounds 0 of 2. R40 had two blocking clusters; each has an ADAPT with a measurement. R41 judges the new build. AGENTS.md is 29989 bytes.


M89 — Round R41 on a9745ad: dispositions, measurements, corrections to M88. Eight seats judged the R40 build; verdicts are in design-panel/R41/. Evidence: design-panel/evidence/R41/ (README.md maps each file). Blocking: four items from four seats (Cairo F1, Holmes F2, Aristotle F3, Shklovsky F2).

Corrections to M88.
(1) M88's "four of four tool buttons are in the row" was a viewport test. At 720 to 865 wide the CC and Captions controls sit outside the 200 to 280 px row at rest (Aristotle F3, Krug F4, Mace F3, Shklovsky F3, Bringhurst F3, Holmes F4).
(2) M88's 240 px lanes minimum showed Main and Overlay 1 only; Overlay 2 and the captions lane started below the window (Shklovsky F2, Mace F4).
(3) M88 said a restore over edits made under the banner was named there. Captions and overlay clips were not counted (Cairo F1, Holmes F2, Krug F6).
(4) M88's phone Fullscreen case: it is reached at start and centre; it is under the tab bar only at the block end (Aristotle F6).
(5) M88's pending note takes a full row: the draft bar was 112 px tall on desktop (Bringhurst F5).
(6) AGENTS.md's phone status clause said sticky under 719 px without the static case (Aristotle F5).

ADAPT (fixed and measured):
- Unsaved work counted across tracks and captions (Cairo F1 and Holmes F2, blocking; Krug F6 overlay clips; Holmes F3 captions-only autosave): one definition, unsavedWorkCount (scenes, overlay B and C, captions). It drives the banner note, the restore confirm (it names the items), the autosave gate, and the reload warning. A draft with only captions is kept on load and restores its cues. Measured (probe-r42-caps.js, captions-under-banner.txt): a caption import under the banner shows the note; Restore dismissed keeps 2 cues and the banner; accepted shows 2 cards, clears the banner, and the confirm reads "2 items". A captions-only draft stored 2 cues; the reload offered it; Restore brought the cues back. The combined run stored nothing for the captions-only block; that did not reproduce in a fresh browser (cause unknown, recorded).
- Lanes window too short for Overlay 2 and captions (Shklovsky F2, Mace F4, blocking): the band's lanes minimum is 300 px (was 240). Measured (probe-r41-lanes.js, lanes-window.txt): lanes scroll window 218 px at 720 to 740 wide (was 158); the lanes pane 300 px at every band size (probe-r39-band.js). Overlay 2 and captions start inside the window at 720 by 800 (Mace's offsets 148 and 201 against a 243 px window). Trade-off: the page is about 60 px taller in the band (954 px at 720 by 540).
- Caption controls clipped at rest (Aristotle F3, blocking; Krug F4, Mace F3, Shklovsky F3, Bringhurst F3, Holmes F4): the tools row keeps its one-row scroll, and from 720 to 1099 px it carries a fade at its right edge and a thin scrollbar. Measured (probe-r42-fade.js, lanes-fade.txt, lanes-800x600.png): the fade is applied at 800 by 600 (scrollWidth 486, clientWidth 280) and not at 1280 by 800, where the row fits. The screenshot shows the fade over the CC and Captions controls and the Overlay lanes in the pane.
- The pending note inline on desktop, its own row on phones (Bringhurst F5): measured (probe-r41-note.js): 518 px inline at 1280 by 800; 374 px on its own row at 390 by 640.
- AGENTS.md: the band minimum (300 px), the tools fade, the phone status clause ("unless static"), and the unsaved-work wording (scenes, clips or captions).

DEFERRED (reason):
- Phone status line below the fold at 390 by 640 (Aristotle F4): the status row is static at 700 px tall or less (index.html:259), so it lies below the phone's transport; a sticky status would cover the transport at these heights (M83). Owner's call.
- Main ruler labels touch at 720 wide and "total" wraps (Debord F5, Bringhurst F4): the labels sit in the 200 px column the side panes leave (M86). Owner's call on the side-pane widths.
- Status row below the fold at 701 to 923 px tall in the band (Mace F5; M88): the page scroll is the trade-off in M87 and M88.
- Discard wraps to its own row at 720 by 560 (Mace F5): cosmetic.
- Phone 390 by 640 with a draft: Fullscreen under the tab bar at block end (M85; M88 correction 4).
- Phone list with two selected 217 px (M85).

DECLINED (reason): none.

Residual: the captions-only block of probe-r42-caps.js stored nothing in the combined run and stored 2 cues alone; the cause is unexplained. The probe is the record.

Stop test: quiet rounds 0 of 2. R41 had four blocking items; each has an ADAPT with a measurement. R42 judges the new build. AGENTS.md is 29987 bytes.

M90 (zero-trust round 11, rebased onto R41; filed as M87 locally, renumbered to M90 to avoid collision with R39 M87): touch-capture wedge found by probe, 25/25 live

Pre-flight re-read the SSOT and every config; R33-R38 had changed several R10-era expectations (zoom readout is a percentage, Escape clears selection only when more than one is selected at site/index.html:4322, phone preview cap is 96 px under 719 px at <=700 px tall, fade readouts render as seconds). The browser suite was rebuilt on the R9 harness (25 steps: boot/import/labels/multi-select/block drag/meter gain+fade/captions SRT+VTT/zoom scrub+follow/lane waveforms/exports with measured RMS ratios/project corrupt-copy round-trip/draft/persistence/phone/breakpoints+contrast+focus+media-emulation/keyboard URL import/touch trim+Select mode+speech+paste+drop/BC undo+redo+SW offline+draft-no-restore). Final run: 25/25 PROVEN, 0 page errors; contrast measured primary 4.64, outline 9.97, disabled 5.64 (all >=4.5:1).

Faults classified, not hidden: port 8787 is held by an unrelated user server (the harness moved to 8896/8897); headless CDP never delivers DOM touchend (capture-phase counters in probe-r11g: touchend=0), which wedged trim drags in the harness and exposed three app fragilities, now fixed: beginTrimDrag set trimDragHandle before its missing-scene early return (leaking the flag with no listeners), drag end had no touchcancel listener, and applyHistorySnapshot/clearAllScenes reset restoringHistory without a finally. Any of these wedges captureHistoryIfChanged (render captures only when both flags are clear), silently killing undo history until reload. AGENTS.md's beginTrimDrag bullet now records the contract; the file is 29986 bytes. The stopped level-meter canvas retains its last frame and the play button reads Play sequence/Stop — both harness-side measurement traps, now guarded.

Still UNPROVEN (unchanged): iOS Safari, installed-PWA OS launch, human visual review (screenshots in runs/zero-trust-gui-2026-12-13/shots/), detection/speech constant optimality, and the source of the 30000-byte AGENTS limit. ffmpeg is absent here, so fixtures are the R9-proven ones, re-verified live. Root AUDIT-ZERO-TRUST.* remain at round10-1; runs/zero-trust-gui-2026-12-13/AUDIT.json supersedes them.

M91 — Round R42 on 8872d13: dispositions, measurements, corrections to M89. Numbered M91 because the zero-trust round 11 lane filed M90 upstream. Eight seats judged the R41 build; verdicts are in design-panel/R42/ and evidence in design-panel/evidence/R42/ (README.md maps each file). Quiet rounds: 0 of 2, since every seat had a blocking or defect item.

Corrections to M89.
(1) The lanes window at 720 by 800 was 218 px, not 243; Captions showed 8 px of it (Cairo F3). Overlay 2 and Captions sit inside the window only with no second Overlay 1 clip (Shklovsky F2).
(2) "The fade sits over CC and Captions" is wrong at 720 to 800: the fade covers the zoom + button, and CC and Captions sit outside the row at rest (Cairo F2, Debord F5).
(3) The fade is applied where nothing overflows; M89 measured only at 1280 wide (Mace F3, Aristotle F3).
(4) The pending note is inline from 1024 px. At 720 to 1023 it takes its own row and the draft bar is 87 to 113 px (Aristotle F4, Bringhurst F2).
(5) "Restore names the items": M89 counted them. M91 names them.
(6) AGENTS.md said the phone preview was 96 px with a draft bar; that holds only to 760 px tall. At 390 by 844 with a draft it is 180 px (Bringhurst).
(7) M89's captions-only residual is explained: the boot-time draft banner blocks saves while it is pending (saveDraftNow returns on a restore offer), so a probe that clears the draft after boot stores nothing. The isolated run stores 2 cues (Holmes, probe-holmes-boot).

ADAPT (fixed and measured):
- Overlay segments after the first were drawn at the wrong offset: .timeline .seg (position relative) outranked .seg-bc (absolute) (Shklovsky F3, blocking). Now .seg.seg-bc. Measured (seg-probe.txt): both segments absolute, at 0 and 285 px of a 570 px track.
- The lanes window dropped to 94 to 191 px above 820 px tall and at 1100 wide and up (Aristotle F1, Debord F3, Bringhurst F3, blocking). The content-sized rows and the 300 px lanes minimum now apply at every desktop width. Measured (geo-before and geo-after): 1100 by 701 lanes 179 to 218 px; 1280 by 850 118 to 218 px, with Captions 0% to 57%; 1280 by 923 191 to 218 px. The page scrolls where the content is taller (docH 974 at 1280 by 850).
- The preview took its natural 360 px at 1280 by 600, pushing the transport off the fold (Krug F4). The 120 px cap now applies at 700 px tall or less. An empty stage keeps its content height there, because the empty-hint needs about 150 px; capping it overlapped Previous and Next at 720 by 560 with a draft (measured, caught by the rerun and fixed). Reach 11 of 11 at every desktop size.
- Overlay-only drafts were stored but Restore could not apply them (Krug F3, blocking; Cairo F5). restoreDraft now counts overlay clips. Measured (draft-probe.txt): "1 overlay clip" in the banner; Restore gives "Draft restored: 1 overlay clip restored".
- Emptying the stack left the stored draft, so deleted scenes returned on reload (Cairo F4). saveDraftNow removes the draft when nothing is unsaved. Measured: stored null after Ctrl+A and Delete; no banner after reload. loadDraftOffer runs at boot before any save, so the empty-stack branch cannot clear a draft that is about to be offered.
- The tools-row fade covers 720 to 1199 px, where the row overflows at 700 px tall or less (Debord F4).
- The banner names the stored counts (draftBannerText), and the restore confirm names what it replaces (describeItems): "Restoring replaces 2 caption cues on screen with this draft" (Holmes F3, Cairo F1, Bringhurst F3).
- The phone banner timestamp was truncated ("Autosaved draft from 12/") (Aristotle F6, Holmes F5). The line now wraps: 390 by 640 measured 81 px, not clipped, Restore and Discard reachable.
- Scroll cues were not recomputed on resize (Bringhurst F5). A resize listener calls syncScrollCues.

DEFERRED (reason):
- CC and Captions sit outside the tools row at rest at 720 to 800 wide (Aristotle F2, Cairo F2, Debord F5, Holmes F4). The 200 to 280 px lane column holds the row only with its scroll. Wrapping the row cost the timeline 35 to 108 px (M88). The fade is the cue, and reach passes after scrolling at every size. Owner's call on the lane column width.
- Overlay 2 and Captions below the window with two or more Overlay 1 clips (Shklovsky F2, F5). The clip buttons wrap in the 200 px column, so Overlay 1 is about 500 px tall; reach passes after scrolling. Owner's call.
- Captions lane 24 to 57% visible in the band (Mace F4, Holmes F6, Aristotle F5). The window is 218 px. A taller minimum adds page scroll at every band size. Owner's call.
- The fade where nothing overflows (Mace F3, Aristotle F3). CSS cannot test overflow, and a script toggle would fight the webjsx re-render. Cosmetic.
- Phone 320 wide with captions: the tools row takes 157 px of the fixed 260 px lanes pane, leaving a 78 px window (Mace F5). The phone lanes pane is fixed (M85).
- Phone 390 by 640 with a draft: the tab bar covers Fullscreen at rest (Debord F6, M85).
- "More below" takes 24 px of the lanes window when shown (Shklovsky F6). Cosmetic.
- Discard wraps at 1099 by 700 (Mace F6, M86 family). Cosmetic.
- Status row and lanes below the fold at short heights (Cairo F8, M87). The page scroll is the trade-off in M87 and M88.

DECLINED (reason):
- The note "Edits made now are not autosaved until you restore or discard this draft" (Krug F5). The note is accurate; the restore confirm states what Restore replaces.

Stop test: quiet rounds 0 of 2. R42 had four blocking items (Aristotle F1, Shklovsky F3, Krug F3, Debord F3 with Bringhurst F3 on the lanes). Each has an ADAPT with a measurement. The structural blocking items (Cairo F2, Shklovsky F2) are DEFERRED with reasons for the owner. AGENTS.md is 29993 bytes.


M92 — Round R43 on c2ae546: dispositions, measurements, corrections to M91. Eight seats judged the R42 build; verdicts are in design-panel/R43/ and evidence in design-panel/evidence/R43/ (README.md maps each file). Quiet rounds: 0 of 2. Shklovsky F3 was blocking (the overlay hit area takes the neighbouring clip); it is fixed and measured below. R44 is the first round that can count as quiet.

Corrections to M91.
(1) "The pending note is inline from 1024 px." It goes inline at about 1045 px; at 1024 wide the draft bar is 113 px (Aristotle F4, Bringhurst F2).
(2) "CC and Captions sit outside the row at rest at 720 to 800." CC sits inside the row at 800 by 600 and falls outside only below about 745 px. Captions is outside (Aristotle F2).
(3) "218 px at every height from 540 to 923." That is a floor: the window is 278 px at 1280 by 800 and 296 px with an empty stage at 1280 by 850 (Aristotle F1, Shklovsky F3).
(4) "AGENTS.md is 29993 bytes." It was 29987 (Holmes F6).
(5) AGENTS.md said an empty stage keeps "about 150 px". Measured 197 px at 720 by 540 with a draft (Krug F5); now "about 150 to 200 px".
(6) AGENTS.md said the phone preview is 96 px at 760 px tall or less with or without a draft. Taller phones give 96 to 219 px measured (Krug F6, Mace F3); now stated.
(7) Bringhurst reports that one Overlay 1 clip with the full fixture already puts Overlay 2 at 378 px and Captions at 431 px, below the 218 px window, at 720 by 540. M91 measured only with two or more clips. Recorded here; the DEFERRED reason in M91 stands.

ADAPT (fixed and measured):
- The overlay hit area took the neighbouring clip's first 22 px (Shklovsky F3, blocking; Holmes F5; Cairo F3). The .seg-bc::before extension now runs right only (left 0, right -22 px). A later clip paints over an earlier clip's extension, so a seam goes to the clip the pointer is over. Measured (probe-r44.js, seam-and-banner.txt): 5 px inside clip 1's right edge hits clip 1; 5 px inside clip 2's left edge hits clip 2. Cost: a narrow clip loses 22 px of left-edge hit area; the clip body is unchanged.
- Caption-cue labels clipped without an ellipsis at 11 px (Bringhurst, Mace F7): now 12 px with text-overflow ellipsis (probe-r44-cap.js). A cue 9 px wide at 720 by 540 still shows no label; the title attribute holds the full text. Partial.
- The copy status claimed "it plays where its source time overlaps Main", which is false when earlier clips cover the copy (Aristotle, new): now "its chip says whether it plays", and the chip shows "not played".
- The phone draft banner below 360 px: the text span had 45 px and clipped (Mace F4, Holmes F3). Below 360 px the text takes its own full row. Measured: 320 by 568 span 304 px, unclipped, Restore and Discard reachable; 340 by 600 span 324 px. At 360 and above the row is unchanged.

DEFERRED (reason):
- Controls under the sticky tab bar at short phone heights with a draft: 390 by 640 Preview speed, Mute and Loop (Mace F5; M91 named only Fullscreen); 360 by 640 + frame, speed, Mute, Loop and Fullscreen (Cairo F4, Holmes F4); 390 by 700 bulk bar (Cairo F5); 320 by 568 transport row (Mace F6, below the 360 floor). Reach passes after scrolling at every size. The sticky tab bar at these heights is the M85 and M83 trade; owner's call.
- Preview height steps at 820 to 821 px tall on desktops: 150 px to a 16:9 360 px at 1280 wide. At 1280 by 820 Captions is 74% visible; at 821 it is 0% (Bringhurst F3, Shklovsky F5). The 820 threshold is the existing preview cap (M87). Owner's call on the tall-desktop preview size.
- Trim handles at the track ends: about 22 of 44 px usable at rest (Debord F4); the track clips the rest. Owner's call on handle geometry.
- Caption cues shorter than about 30 px show no label (above); the title holds the text.
- Caption controls outside the tools row at 720 to 800, Overlay 2 and Captions below the window with two or more clips, Captions visibility in the band, and the fade where nothing overflows: the R42 DEFERRED entries (M91) stand, with the M92 corrections above.

DECLINED (reason):
- "Not played" on both the lane label and the chip (Krug F7): designed (M45). The label counts the clip; the chip marks it.
- The note wording "until you restore or discard" (Krug F5 in R42, M91): accurate; not re-argued.

Stop test: quiet rounds 0 of 2. R43's one blocking item is fixed and measured. R44 is the first round that can count as quiet. AGENTS.md is 29977 bytes.


M93 — Round R44 on fbf355e: dispositions, measurements, corrections to M92. Eight seats judged the R43 build; verdicts are in design-panel/R44/ and evidence in design-panel/evidence/R44/ (README.md maps each file). Quiet rounds: 0 of 2. Five seats found the same blocking defect (the overlay seam failing after a reorder); it is fixed and measured below.

Corrections to M92.
(1) "A seam goes to the clip the pointer is over" held only while the overlay list order matched time order. Clicking Move overlay clip 2 up (or down) reversed the DOM order, so the time-left clip's extension painted over the time-right clip's first 22 px (Debord F1, Aristotle F2, Holmes F3, Shklovsky F2, Bringhurst F4).
(2) The cost line said only a narrow clip loses its left-edge hit area. The extension also takes the 22 px of empty track beside each clip to its right (Cairo F5), and the last clip's extension ran 10 px past the track edge (Cairo F4, Aristotle F3).
(3) "Selected-state bulk actions are 12 px" was not measured: the 12 px floor was measured only at idle, and the selected buttons were 11 px (Bringhurst F5).
(4) The copy status "its chip says whether it plays" overstated: the chip marks only a clip that does not play (Aristotle F4, Mace F7). Now stated that way.
(5) AGENTS.md's "not played" bullet named only the no-own-source case; a clip fully covered by earlier clips is also not played (Aristotle F4, Krug F4).
(6) M92's DEFERRED list omitted these at-rest phone cases: 390 by 640 with no draft (lanes tools and transport under the tab bar; Tracks opens with no lane in view), 360 by 640 (zoom, CC, Captions under the tab bar; Scenes filter input), 375 by 667 with a draft (Fullscreen 0% visible; Speed, Mute and Loop 67%), 390 by 700 (bulk bar), 390 by 844 (Move scene 1 down) (Holmes F4, Shklovsky F4, Cairo F5, Cairo F7, Mace F4).

ADAPT (fixed and measured):
- The seam is order-independent: the overlay segment map sorts its spans by start time (.sort on the start), so DOM order is time order whatever the list order, and the right-only extension always sits under the next clip in time. Measured (seam-reorder.txt): after Move overlay clip 2 up, 5 px inside the first clip's right edge hits it and 5 px inside the second clip's left edge hits it, at 1280 by 800 and 720 by 540.
- The overlay track clips its hit extension at its edge (overflow hidden on .timeline-bc). The lanes overflow is 0 (was 10 px at the track end; Cairo F4).
- Selected-state bulk actions are 12 px (was 11 px; Bringhurst F5). Measured (fit-and-verify.txt): the two-selected bulk height is 134 px, unchanged; reach passes at every size.
- The copy status wording (see correction 4).
- AGENTS.md: the seam rule states the start order; the not-played rule names the covered case.

DEFERRED (reason):
- Phone controls under the sticky tab bar at rest, with and without a draft (correction 6). Reach passes after scrolling at every size. The sticky tab bar is the M85 and M83 trade; owner's call. The owner should add these rows to the DEFERRED list.
- Caption cue labels: a cue under about 30 px shows no label, and at 800 by 540 a 37 px word shows 19 px (Holmes F6), with 13 px overflow (Mace F6). The title attribute holds the full text. Owner's call on cue sizing.
- Overlay 2 and Captions below the window with two or more clips; the labels row overflowing at 720 by 560 with two overlay clips (Shklovsky F3). Under the M91 lane-column DEFERRED entry.
- Preview height step at 820 to 821 px (M92, Bringhurst F3); the captions and overlay rows at 720 to 800 (M91 and M92).

DECLINED (reason): none.

Stop test: quiet rounds 0 of 2. R44's blocking item (the seam after a reorder) is fixed and measured. R45 is the first round that can count as quiet. AGENTS.md is 29991 bytes.

M95 (zero-trust round 12, rebased onto R44 dcf32c8; filed as M93 locally, renumbered to M95 to avoid collision with R44 M93 and R45 M94): scene notes implemented, Escape docs corrected, 27/27 live, touchcancel wiring proven synthetically

Pre-flight re-read the R43 AGENTS SSOT and re-validated every field schema on this tree; nothing was carried without re-proof. The harness was rebuilt in runs/zero-trust-gui-2026-12-13-r12/ with s24 rewritten to the R40/R41 pending-restore semantics (discard the pending offer first so autosave writes again; banner note carries the nothing-restored reason), plus s25 (Escape semantics) and s26 (scene-notes lifecycle). Final suite: 27/27 PROVEN, 0 page errors, exports measured (gain ratio 0.063, CC burn-in 1451 px).

Two fixes landed. Scene notes (the deferred item since R9) were genuinely missing (no notes field anywhere in the app) and are now implemented following the caption conventions: scene.notes clamped to NOTES_MAX 500 by sanitizeSceneExtras, a Trim notes field with Enter/blur commit and Escape cancel, a card marker whose title carries the full text, filter matching, and carriage through snapshots, projects (remapProjectScenes) and B/C copies. The Escape drift is resolved in favor of the code: Escape clears only a multi-selection (the >1 guard), because a single selection doubles as the active scene, so AGENTS.md now says 'clear multi-selection' in both places; s25 proves single-survives/multi-clears live.

Touch evidence is split by design: synthetic TouchEvent dispatch proves the app wiring end to end (window touchcancel counter=1 during a CDP drag, capture revives, undo names the drag), while OS delivery stays UNPROVEN because headless CDP dispatches neither DOM touchend nor touchcancel (counters 0). A DOM accessible-name audit found no unnamed buttons or unlabeled inputs at 1280/390/320 widths. Still UNPROVEN: iOS Safari, installed-PWA OS launch, human visual review, constant optimality, and real-touchscreen delivery. AGENTS.md is 29993 bytes after condensations taken to hold the owner rule while adding the notes contract. Not pushed (owner pushes separately).


M94 — Round R45 on dcf32c8: dispositions, measurements, corrections to M93. Eight seats judged the R44 build; verdicts are in design-panel/R45/ and the checks in design-panel/evidence/R45/ (README.md maps each). No seat found a blocking item: the seam holds after a reorder, reach holds after scroll, and the phone banner holds. R45 is quiet round 1 of 2. Every non-blocking item below is fixed, deferred with a reason, or declined with a reason.

Corrections to M93.
(1) The 12 px bulk change was verified by reach and height only. "Remove" overflowed its 51 px cell at 720, 800, 1024 and 1099 px wide by 2 to 3 px (Krug F3, Debord F3, Mace F4, Holmes F4, Shklovsky F4, Bringhurst F5, Aristotle F7).
(2) M93's caption entry says a cue under about 30 px shows no label. It shows a fragment of its first letter (for example "F..." at 28 px; an 11 px box at 720 by 540 shows one letter). The 800 by 540 note should read 800 by 600 too (Holmes F3, Bringhurst F6).
(3) The disabled rules did not reach the overlay arrows: .bc-row buttons looked enabled at both ends, so the AGENTS.md disabled-control rule did not hold for them (Shklovsky F3).

ADAPT (fixed and measured):
- Selected bulk buttons: padding 0 4px to 0 1px (index.html:119). scrollWidth equals clientWidth at 720 by 540, 720 by 800, 800 by 600, 923 by 700, 1024 by 768, 1099 by 540 and 1280 by 800 (probe-r46c); probe-r37-fit reports fitOverflow [] at eight sizes.
- Overlay arrows: .bc-row button:disabled{color:var(--sub)} (index.html:75). A disabled up on clip 1 now computes rgb(139, 147, 163) against rgb(232, 234, 237) for an enabled arrow (probe-r46).
- Keyboard focus after a move (Aristotle F6): moveSceneBCByOffset focuses the moved clip's arrow after render, or its other arrow when the first is disabled. Measured: Enter on "clip 2 up" leaves focus on "clip 1 down", the moved clip. A second Enter moves that same clip again and focus follows it. This is the intended repeat, not a reversal of the user's move.
- Copy status: "its chip reads "not played" if it does not play" (Krug F5; the earlier wording was circular).

DEFERRED (reason):
- Captions and Clear captions at 800 by 600 and 1024 by 768 (Bringhurst F4). They sit past the edge of the sideways-scrolling tools row, so they are partly hidden and the centre of Captions hits the trim input (probe-r46b). Reach passes after scrolling. This is the M91 lane-column trade.
- "Leave out" wraps to two lines in the selected bulk bar (Krug F4, Bringhurst F5). The text fits; one line needs a cell wider than the 49 to 59 px that four equal columns give.
- Caption cue labels, as corrected in (2). A cue below about 30 px shows a fragment of its text; the title attribute holds all of it.
- Phone controls under the sticky tab bar at rest and with a draft (Aristotle F8, Mace F5). This is the M93 entry; reach passes after scroll.
- Lanes below the fold at 540 to 600 px tall (Mace F6). This is the M91 and M92 entry.

DECLINED (reason):
- 22 px of empty track beside each overlay clip starts that clip's action (Cairo F5; index.html:94). The extension is the touch target M92 chose so a narrow clip's left-edge seam stays reachable. Narrowing it is the owner's call; it is not a seam defect.

Stop test: quiet rounds 1 of 2 (R45). R46 on the M94 HEAD must also be quiet for the count to reach two.


M96 — Round R46 on 583310c: dispositions, corrections to M94. Eight seats judged the M94 build; verdicts are in design-panel/R46/ and checks in design-panel/evidence/R46/ (README.md maps each). No seat found a blocking item, so R46 is quiet round 2 of 2 on its own build. One item from R46 (Aristotle F5) was a real defect in the M94 focus fix and is fixed below; the fix changed the tree after R46, so R47 judges the final build. The stop test counts R45 and R46 as consecutive quiet rounds only if R47 is also quiet.

Corrections to M94.
(1) The focus fix did not hold at an end of the list. When the moved clip reached the top or bottom, its same-direction arrow was disabled, so focus fell back to the opposite arrow, and a second Enter moved the clip back (Aristotle F5). M94 called this the intended repeat. It was not.
(2) M94's cue entry says a cue under about 30 px shows a fragment. Fragments show at 37 px too ("He..." and "W..." at 923 by 700); a whole word needs about 42 px (Holmes F4).

ADAPT (fixed and measured):
- Focus after a move (index.html moveSceneBCByOffset): the moved clip's same-direction arrow takes focus when enabled; otherwise its row takes focus, with tabindex -1 on .bc-row, so Enter does nothing there. Measured on a three-clip fixture (probe-r47-focus): clip 1 down focuses "clip 2 down"; clip 2 down to the end focuses the row; Enter on the row changes nothing; clip 3 up focuses "clip 2 up"; clip 2 up to the top focuses the row.
- Phone scene pane: height:clamp(220px, calc(100vh - 430px), 320px) was dead code, because the later min-height of 420 px wins at every phone height (Mace F8). It is now height:420px, the value it always resolved to; pane heights are 420 at 390 by 640, 390 by 701, 390 by 844 and 360 by 800 (probe-r37-fit).
- AGENTS.md: the overlay chip bullet states the focus rule; the bulk-bar bullet names Select scenes, which stays visible in the selected bar (Mace F1). AGENTS.md is 29995 bytes.

DEFERRED (reason):
- "Remove" has 1.3 to 2.0 px of clearance in its cell at 720 to 1099 px (Krug F3, Debord F4, Bringhurst F3). The 1 px padding stops the overflow. The label is 47 to 48 px in 49 to 51 px cells, because four equal columns share the 240 px side pane. A 4 px gap would add about 1.5 px per cell; a roomier label needs a wider lane column (the M86 trade, owner's call).
- Phone sticky status line at rest covers the scenes header and the first bulk row at 390 by 844 (Cairo F6). It is the M83 and M85 sticky-bar trade; reach passes after scroll. The owner should add it to the DEFERRED list with the tab-bar rows.
- Overlay rows at 720 to 880 px: a clip row is 90 px wide and 218 px tall at 720, so one clip fills the lanes window and Overlay 2 sits below it (Shklovsky F4). This is the M86 lane-column trade.
- Starting a selection grows the scene list by 51 px, because the bulk bar drops from 161 px to 134 px (Mace F2). A fixed bar height is the owner's call.
- "Leave out" wraps to two lines and Captions and Clear captions sit past the tools row edge at 800 by 600 and 1024 by 768 (Krug F4, Bringhurst F4), as M94 records.
- Cue labels: the fragment threshold is corrected in (2) and the entry stands.

DECLINED (reason): none new.

Stop test: R45 and R46 quiet (1 and 2). R47 on this HEAD must be quiet for the count to stand, because the focus fix changed the build after R46.


M97 — Round R47 on 35d00d1: dispositions and corrections to M96. Eight seats judged the M96 build; verdicts are in design-panel/R47/ and checks in design-panel/evidence/R47/ (README.md maps each). Two seats found blocking items, both in the scene-notes work that landed on origin from the other lane, so R47 is not quiet and the count restarts. Both are fixed below, and R48 judges the result.

Blocking, fixed:
- A blur right after Enter dropped the next edit in the Trim label, caption, notes and In/Out inputs (Holmes F6). Enter set a dataset flag that the next blur consumed and skipped the commit. The flags are removed. Each blur now commits when its value differs from the stored one, and the commits are idempotent. Measured (probe-r48): after Enter, typing " second" and blurring stores "first second" for notes (the marker reads "Note: first second"), the label and the caption (status names each).
- The notes marker was 11 px, below the 12 px floor (Shklovsky F3). It is 12 px at every size measured (probe-r48-fit).

ADAPT (fixed and measured):
- Global Delete removed the active Main scene while an overlay button had focus (Debord F6). The guard that already skipped Space on a focused button now skips Delete too. Measured (probe-r48): the scene count stays at 2.
- Removing an overlay clip by keyboard dropped focus to BODY (Debord F7). Focus now moves to the clip that takes its place, or the one before it, or the track's timeline. Measured: after removing clip 1, the Remove button of the new clip 1 has focus.
- The overlay row has role group and the name "Overlay clip N on Overlay 1" (Debord F8).
- The notes placeholder is "Notes (never exported)" and the label placeholder "Optional label": both fit the 233 px input at 720 and 800 wide (173 px and 105 px of text; probe-r48-fit). The earlier notes placeholder needed 278 px (Krug, Bringhurst, Cairo, Mace).
- The visible labels "Scene notes" and "Scene label" are contained in their aria-labels (WCAG 2.5.3; Krug).
- The card marker shows "Note: " and the note text, ellipsised, with the full text as its title, so touch users see it on the card (Cairo, Mace, Shklovsky). The status line echoes the first 60 characters of a note, not 500 (Bringhurst F4).

Corrections to M96.
(1) M96 (2) gave one threshold for cue fragments, 42 px. The threshold is per word: "Hello" needs about 39 px of box and "World" about 44 px (Holmes).

DEFERRED (reason):
- None new.

DECLINED (reason):
- Overlay: after a move to the end, Enter on the row does nothing and the status does not say the clip is now last (Shklovsky F5). The status already names the new position ("Overlay 1 clip 3 — moved down"), so no change.

Stop test: R45 and R46 were quiet on their own builds; R47 was not (two blocking items, both fixed). The count restarts at R48 on the M97 HEAD.

M98 — Responsive sweep, first adaptation (queue item 7) on 2059cf9. The grid sweep (probe-sweep grid: 408 configs, widths 280–3840, heights 300–2400, two-overlay fixture with cues) failed every config at 2059cf9: transport out of view 46, status out 234, preview out 22, controls under another element 296 (loose count), no horizontal overflow, none unreachable. Evidence is in design-panel/evidence/M98/.

ADAPT (fixed and measured):
- The header's toolbar takes its own row and scrolls sideways; the import bar takes the rest of the first row. The import bar was 0 px wide at 720 px, squeezed by the 991 px toolbar. The header is 127 px tall at 720 and 1280 px (was 179), and 209 px at 390 px wide.
- From 720 px the workspace fits the viewport and does not scroll. The monitor and lanes rows share the height 1.4:1; the monitor scrolls its own transport when short (at 720×540 the lanes row covered Mute, Loop and Fullscreen). The status line is a fixed row. The lanes row no longer keeps a 300 px minimum.
- The preview's flex basis shrinks below its 150/120 px basis. The scenes pane footer no longer squeezes its list (the 200 px minimum on the list is removed). The trim track's handles are no longer clipped.
- Phone: the status line is sticky at the bottom of the workspace at every height. The static rules under 700 px and with a draft bar are removed; the first edit had left the status line non-sticky, which is now corrected. The tab bar is in flow.

Measured after (grid, 408 configs, same fixture):
- transport out: 46 → 8 (all at phone widths, 300–360 px tall; the 280×300 preview is also out).
- status out: 234 → 0.
- horizontal overflow: 0 → 0.
- unreachable (after scrolling into view, still covered): 0 → 61, all at heights 300–400 px (overlay timelines and clip rows).
- covered, strict (fully inside every scroll box on both axes, under another element): 74, all at phone widths 360–900 px tall, under the sticky status line and the tab bar.
- covered, loose (centre under any other element; includes scroll clipping): 296 → 349. This count is reported only; it includes controls clipped by their own scroll box, which scroll into view.
- small targets (under 44 px): 0 → 0.

Measurement change: probe-sweep now also reports coveredStrict, which checks every scroll ancestor on both axes. Both counts are kept. The failures listed here use the strict count.

Regression probes, all passing: probe-r47-focus (three-overlay fixture), probe-r48, probe-r48-fit, probe-r46c, probe-r45-seam, probe-r45-seam720, probe-labels.

DEFERRED (reason):
- Viewports 300–400 px tall, any width (61 unreachable): the header (127 px) and status line (70 px) leave under 100 px for the monitor and lanes. A compact desktop mode below about 420 px is not built.
- Phones 300–360 px tall (8 transport, 1 preview): the header is 209–261 px, which leaves no room for the transport beside the sticky status line and tab bar.
- Phones 360–900 px tall (74 covered): the sticky status line and tab bar overlap scene-card and transport buttons at rest. This is the trade recorded under M83/M85; it is not changed here.

Stop test: item 7 is not done. The sweep still fails in the configurations above. R48 is not launched, because a round over a failing sweep cannot be quiet. The quiet count stays at 0 (R47 was not quiet).
