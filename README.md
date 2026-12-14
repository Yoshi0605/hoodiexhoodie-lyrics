# Hoodie × Hoodie — Code Lyrics Visualizer

A zero-build, pure HTML / CSS / JavaScript VS Code lyric visualizer synced to the **Hoodie × Hoodie** mashup (`assets/hoodie_x_hoodie.mp3`). Designed to run directly in **VS Code Live Server** or any browser with kinetic 3D edit camera tracking, beat-locked staggered dual lyrics, neon carets, autocomplete pause popups, and a terminal outro.

---

## Project Structure

Only these four items are needed to run or share the visualizer:

```text
├── index.html                 # Editor window, tabs, breadcrumbs, autocomplete & closing terminal
├── css/hoodie.css             # Midnight VS Code palette, syntax colors, dual indent & camera styling
├── js/hoodie.js               # Beat-locked timeline, dual-timing engine & 3D Steadicam loop
└── assets/hoodie_x_hoodie.mp3 # Synchronized 25.15s mashup track
```

---

## How to Run (VS Code Live Server / Local Browser)

1. Open this folder in **VS Code**.
2. Right-click `index.html` and choose **Open with Live Server** (recommended so Web Audio bass reactivity is enabled), or double-click `index.html` directly in your browser.
3. Click anywhere or press **`Space`** to start playback.

---

## Keyboard Controls

| Key | Action |
| :--- | :--- |
| **`Space`** or **Click** | Play / Pause |
| **`R`** | Restart from the beginning |
| **`←`** / **`→`** | Seek back / forward 3 seconds |
| **`+`** / **`-`** | Increase / decrease playback speed |
| **`0`** | Reset playback speed to `1.00x` |
| **`C`** | Toggle 3D Edit Camera motion |
| **`P`** | Toggle `9:16` TikTok portrait frame preview |

---

## Customizing Lyrics, Dual Timing & Camera

All lyrics, breath pauses, dual timings, and camera angles live in the `timeline` array at the top of **`js/hoodie.js`**:

```js
{
  start: 4.02,                                              // Exact timestamp (seconds) for the main line
  dualStart: 4.55,                                          // Exact timestamp (seconds) when the dual harmony enters
  speed: 1.22,                                              // Main line typing speed multiplier
  dualSpeed: 1.48,                                          // Dual line typing speed multiplier
  pause: 0.70,                                              // Fallback hold duration after typing
  midPause: { before: '"hoodie"', duration: 0.38, popup: true }, // Main-line breath pause (+ optional autocomplete popup)
  dualMidPause: { before: '"burns"', duration: 0.28 },      // Optional breath pause for dualText
  text:     'if( "you want" ){ it: "back" };',
  dualText: 'and.chewing( "on" ){ the: "strings" };',
  glitch: true,                                             // Crimson glitch accent vs. clean midnight mode
  angle: 'drop-punch',                                      // Camera preset
}
```

### Available Camera Presets (`angle`)
- `'center'`, `'tilt-left'`, `'tilt-right'`, `'drop-punch'`, `'whip-left'`, `'whip-right'`, `'low-push'`, `'wide-drift'`

> **Tip when downloading/copying for VS Code:** Files like `package.json`, `vite.config.ts`, `tsconfig.json`, `metadata.json`, `node_modules/`, `dist/`, and `.aistudio/` are only for the hosted preview/build environment—you only need `index.html`, `css/`, `js/`, `assets/`, and `README.md` to run locally.
