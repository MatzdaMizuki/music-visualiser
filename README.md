# Music Visualiser

An interactive, real-time music visualiser built with **p5.js**, **p5.sound** and **p5.gui**. Five pages react to the audio using FFT spectrum, waveform and amplitude analysis, with beat-triggered fireworks, a Perlin-noise flow field and a particle-driven circular waveform.

**Live demo:** https://matzdamizuki.github.io/music-visualiser/ (press play, then use the arrows to change page)

University of London (Goldsmiths) BSc Computer Science, CM1010 final project.

| 1. Spectrum (cover) | 2. Waves with speed slider |
|---|---|
| ![Spectrum](docs/spectrum.png) | ![Waves](docs/gui.png) |

| 3. Noise flow field | 4. Needles |
|---|---|
| ![Noise](docs/noise.png) | ![Needles](docs/needles.png) |

| 5. Circle wave pattern |
|---|
| ![Circle wave](docs/wave.png) |

## Features

- Five visualisations driven by one shared `p5.FFT` and `p5.Amplitude`
- Play/pause, next/previous page, song menu, fullscreen; mouse and touch support
- Responsive layout for mobile, tablet and desktop (every page has a resize handler)
- Beat detection (from the lecture code) triggering fireworks on the cover page
- A GUI slider (p5.gui) to control the speed of the travelling (background-removed) children on the Fibonacci page, whose largest squares are occasionally filled with photos
- Apple Music inspired controls (control dock, round list button, song cards) and system-font typography
- Object-oriented structure: each page is a constructor function with `name`, `draw()` and `onResize()`, held in a `Visualisations` container

## What I wrote

- The control layer: `ControlsAndInput`, `PlayButton`, `ForwardButton`, `BackButton`, `HamburgerButton` and `SongButton` (static instance tracking, touch support)
- `MusicalText` on the cover page and the `Messages` class on the circle page
- `Switching_Images` and `Travelling_Images` (images in an array rather than a single object, with resize handling)
- Extensions to the flow field (colour driven by the loudest frequency), the needle plots (2x2 layout over an animated wave pattern) and the circle visualiser (messages inside the circle)

Based on course lecture code and these tutorials: Daniel Shiffman's Coding Challenge #24 (Perlin noise flow field), Colorful Coding's p5.js audio visualiser, and the seigaiha wave code from *Designing Math* by Masahiko Koga.

## Media in this public version

My submitted version used personal photos and commercial recordings, so this public demo uses free Unsplash photos and a public-domain (CC0) piano recording: four variations from Bach's Goldberg Variations played by Kimiko Ishizaka. The code is otherwise the same. See [CREDITS.md](CREDITS.md).

## Run locally

Browsers block audio loading from `file://`, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Tech

JavaScript, p5.js 0.6.0, p5.sound, p5.gui, QuickSettings. No build step.
