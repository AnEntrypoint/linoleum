# R45 evidence

Checks behind M94 (DESIGN-LOG.md). The verdicts are in design-panel/R45/; the probes are the harness scripts named in each file.

- seam-and-focus.txt: the overlay seam after a reorder (both viewports, scrolled), and keyboard focus after Enter on a move arrow. Focus follows the moved clip; a second Enter moves that clip again.
- bulk-fit.txt: selected bulk buttons, scrollWidth against clientWidth, at 720 by 540, 720 by 800, 800 by 600, 923 by 700, 1024 by 768, 1099 by 540 and 1280 by 800. Each equal; fitOverflow is empty at every size the fit probe covers.
- lanes-tools-overlap.txt: at 800 by 600 and 1024 by 768 the Captions and Clear captions buttons sit past the sideways-scrolling tools row's edge (DEFERRED, M94).
- battery-exit-codes.txt: the regression battery on the M94 tree, all exit 0 (the SRT probe was rerun with its index.html argument).
