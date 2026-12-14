// ═══════════════════════════════════════════════════════════════════════════
// Hoodie × Hoodie — Code Lyrics Visualizer (Synced to assets/hoodie_x_hoodie.mp3)
// ═══════════════════════════════════════════════════════════════════════════
const AUDIO_FILE = 'assets/hoodie_x_hoodie.mp3';
let MASTER_SPEED = 1.0;
const BLACK_PAUSE_END = 1.0;
const AUTO_LOOP = true;

let editCamEnabled = true;
let portraitMode = false;

const CAMERA_ANGLES = {
  center:       { rotateX:  0.0, rotateY:  0.0, rotateZ:  0.0, scaleBoost:  0.00, panX:   0 },
  'tilt-left':  { rotateX:  2.2, rotateY: -4.2, rotateZ: -1.3, scaleBoost:  0.06, panX:  -8 },
  'tilt-right': { rotateX: -1.8, rotateY:  4.2, rotateZ:  1.3, scaleBoost:  0.06, panX:   8 },
  'drop-punch': { rotateX:  3.6, rotateY: -2.8, rotateZ: -1.7, scaleBoost:  0.11, panX:   0 },
  'whip-left':  { rotateX:  2.6, rotateY: -5.4, rotateZ: -1.6, scaleBoost:  0.08, panX: -12 },
  'whip-right': { rotateX: -2.2, rotateY:  5.4, rotateZ:  1.6, scaleBoost:  0.08, panX:  12 },
  'low-push':   { rotateX:  4.5, rotateY:  2.0, rotateZ:  0.9, scaleBoost:  0.10, panX:   6 },
  'wide-drift': { rotateX:  0.6, rotateY: -1.0, rotateZ:  0.2, scaleBoost: -0.10, panX:   0 },
};

// ═══════════════════════════════════════════════════════════════════════════
// HOW TO MANUALLY EDIT LYRICS & TIMING:
//   Edit the `timeline` array right below in js/hoodie.js:
//   - start:        Exact song timestamp in seconds when the main line begins
//   - dualStart:    Optional timestamp when dualText enters (synced to harmony!)
//   - text:         Main lyric line (formatted like code)
//   - dualText:     Optional second (indented) harmony/mashup lyric line ('' for none)
//   - speed:        Typing speed multiplier (higher = types faster)
//   - dualSpeed:    Optional typing speed multiplier for dualText
//   - pause:        Hold duration after typing (used for outro closing / fallback)
//   - midPause:     Optional { before: '"word"', duration: 0.30, popup?: true }
//   - dualMidPause: Optional pause specifically for dualText
//   - glitch:       true = crimson glitch accent, false = clean midnight VS Code mode
//   - angle:        'center' | 'tilt-left' | 'tilt-right' | 'drop-punch' |
//                   'whip-left' | 'whip-right' | 'low-push' | 'wide-drift'
//
// Beat-locked timeline synced to assets/hoodie_x_hoodie.mp3 (25.15s)
// ═══════════════════════════════════════════════════════════════════════════
const timeline = [
  // ── INTRO / BUILD ──
  {
    start: 0.20,
    speed: 1.24,
    pause: 0.25,
    midPause: { before: '"it hurts"', duration: 0.22 },
    text: 'even.though( "it hurts" );',
    glitch: false,
    angle: 'tilt-left',
  },
  {
    start: 1.92,
    speed: 1.24,
    pause: 0.14,
    midPause: { before: '"hoodie"', duration: 0.38, popup: true },
    text: 'still.rocking( "your" ){ "hoodie" };',
    glitch: false,
    angle: 'low-push',
  },

  // ── DROP + DUAL LYRICS (STAGGERED TO REAL HARMONY VOCALS) ──
  {
    start: 4.02,
    dualStart: 4.55,
    speed: 1.22,
    dualSpeed: 1.48,
    pause: 0.70,
    text:     'if( "you want" ){ it: "back" };',
    dualText: 'and.chewing( "on" ){ the: "strings" };',
    glitch: true,
    angle: 'drop-punch',
  },
  {
    start: 6.53,
    dualStart: 7.08,
    speed: 1.38,
    dualSpeed: 1.38,
    pause: 0.40,
    midPause: { before: 'i\'m', duration: 0.36 },
    text:     'if( "you want" ){ it: "back", i\'m: "here waiting" };',
    dualText: 'it.makes( "me think" ){ about: "you" };',
    glitch: true,
    angle: 'whip-right',
  },
  {
    start: 9.07,
    dualStart: 9.60,
    speed: 1.20,
    dualSpeed: 1.56,
    pause: 0.65,
    dualMidPause: { before: 'when', duration: 0.24 },
    text:     'come.take( "it" ){ "back" };',
    dualText: 'so.i( "wear it" ){ when: "i sleep" };',
    glitch: true,
    angle: 'whip-left',
  },
  {
    start: 11.57,
    dualStart: 12.12,
    speed: 1.20,
    dualSpeed: 1.42,
    pause: 0.65,
    text:     'come.take( "it" ){ "back" };',
    dualText: 'i.kept( "the" ){ broken: "zipper" };',
    glitch: true,
    angle: 'tilt-right',
  },

  // ── DUAL CHORUS CLIMAX ──
  {
    start: 14.11,
    dualStart: 14.68,
    speed: 1.22,
    dualSpeed: 1.55,
    pause: 0.70,
    dualMidPause: { before: '"burns"', duration: 0.28 },
    text:     'if( "you want" ){ it: "back" };',
    dualText: 'and.cigarette( "burns" );',
    glitch: true,
    angle: 'drop-punch',
  },
  {
    start: 16.67,
    dualStart: 17.16,
    speed: 1.38,
    dualSpeed: 1.46,
    pause: 0.40,
    midPause: { before: 'i\'m', duration: 0.32 },
    dualMidPause: { before: '"hoodie"', duration: 0.28, popup: true },
    text:     'if( "you want" ){ it: "back", i\'m: "here waiting" };',
    dualText: 'still.rocking( "your" ){ "hoodie" };',
    glitch: true,
    angle: 'whip-left',
  },
  {
    start: 19.17,
    dualStart: 19.72,
    speed: 1.20,
    dualSpeed: 1.62,
    pause: 0.65,
    dualMidPause: { before: 'it', duration: 0.22 },
    text:     'come.take( "it" ){ "back" };',
    dualText: 'baby.even( "though" ){ it: "hurts" };',
    glitch: true,
    angle: 'whip-right',
  },
  {
    start: 21.68,
    speed: 2.35,
    pause: 0.12,
    text: 'come.take( "it" ){ "back" };',
    glitch: true,
    angle: 'low-push',
  },

  // ── CLOSING / OUTRO (22.32s -> breath pause 23.14-23.56 -> "hoodie" @ 23.60 -> pullback + terminal) ──
  {
    start: 22.32,
    speed: 1.76,
    pause: 1.24,
    midPause: { before: '"hoodie"', duration: 0.42, popup: true },
    text: 'i\'m.still( "rocking your" ){ "hoodie" };',
    glitch: false,
    angle: 'wide-drift',
  },
];

(() => {
  const viewportEl = document.getElementById('viewport');
  const ambientGlowEl = document.getElementById('ambient-glow');
  const keyLightEl = document.getElementById('key-light');
  const autocompleteEl = document.getElementById('autocomplete-popup');
  const closingTermEl = document.getElementById('closing-terminal');
  const stage3DEl = document.getElementById('camera-stage');
  const cameraEl = document.getElementById('camera');
  const rowsContainer = document.getElementById('rows-container');
  const blackCurtain = document.getElementById('black-curtain');
  const speedBadge = document.getElementById('speed-badge');

  if (!viewportEl || !ambientGlowEl || !stage3DEl || !cameraEl || !rowsContainer || !blackCurtain || !speedBadge) {
    return;
  }

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const GLITCH_GLYPHS = '!@#$%^&*()_+-=[]{}|;:,.<>?/01XZ#~';

  const CONTROL_KW = new Set([
    'if', 'else', 'return', 'for', 'while', 'why', 'cause', "'cause", 'because',
    'and', 'but', 'in', 'how', 'its', 'oh', 'as', 'to', 'try', 'catch', 'throw',
    'so', 'still', 'even', 'though',
  ]);
  const TYPE_KW = new Set([
    'const', 'let', 'var', 'function', 'class', 'new', 'this', 'true', 'false',
    'null', 'undefined', 'not', 'error',
  ]);

  const TOKEN_RE = /(\/\/.*)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$'][A-Za-z0-9_$']*)(?=\s*\()|([A-Za-z_$'][A-Za-z0-9_$']*)(?=\s*:)|([A-Za-z_$'][A-Za-z0-9_$']*)|([(){}[\]])|([.,;:=<>!&|+\-*/?%]+)|(\s+)|([\s\S])/g;

  function tokenizeLine(text) {
    const tokens = [];
    if (text.trimStart().startsWith('//')) {
      const matchLeading = (text.match(/^\s*/) || [''])[0];
      if (matchLeading) {
        tokens.push({ raw: matchLeading, cls: '', isWord: false, length: matchLeading.length });
      }
      tokens.push({ raw: '//', cls: 'c-com', isWord: false, length: 2 });
      const rest = text.slice(matchLeading.length + 2);
      const commentRe = /(\s+)|([A-Za-z0-9_@'#$-]+)|([^\s\w]+)/g;
      let m;
      while ((m = commentRe.exec(rest)) !== null) {
        if (m[1]) tokens.push({ raw: m[1], cls: '', isWord: false, length: m[1].length });
        else if (m[2]) tokens.push({ raw: m[2], cls: 'c-com', isWord: true, length: m[2].length });
        else if (m[3]) tokens.push({ raw: m[3], cls: 'c-com', isWord: false, length: m[3].length });
      }
      return tokens;
    }

    TOKEN_RE.lastIndex = 0;
    let match;
    while ((match = TOKEN_RE.exec(text)) !== null) {
      const raw = match[0];
      let cls = 'c-punc';
      let isWord = false;
      if (match[1]) {
        cls = 'c-com';
      } else if (match[2]) {
        cls = 'c-str';
        isWord = true;
      } else if (match[3]) {
        cls = 'c-num';
        isWord = true;
      } else if (match[4]) {
        const id = match[4].toLowerCase();
        cls = CONTROL_KW.has(id) ? 'c-kw' : (TYPE_KW.has(id) ? 'c-type' : 'c-fn');
        isWord = true;
      } else if (match[5]) {
        cls = 'c-prop';
        isWord = true;
      } else if (match[6]) {
        const id = match[6].toLowerCase();
        cls = CONTROL_KW.has(id) ? 'c-kw' : (TYPE_KW.has(id) ? 'c-type' : 'c-var');
        isWord = true;
      } else if (match[7]) {
        cls = 'c-b';
      } else if (match[9]) {
        cls = '';
      }
      tokens.push({ raw, cls, isWord, length: raw.length });
    }
    return tokens;
  }

  const START_DELAY = 0.20;
  const BASE_CHAR_TIME = 0.052;
  let cursorTime = START_DELAY;

  const computed = timeline.map((item, idx) => {
    const start = typeof item.start === 'number' ? item.start : cursorTime;
    const dualStart = typeof item.dualStart === 'number' ? item.dualStart : start;
    const nextItem = timeline[idx + 1];
    const typingDuration = Math.max(0.28, (item.text.length * BASE_CHAR_TIME) / item.speed);
    const mainPauseDur = item.midPause ? (item.midPause.duration || 0) : 0;
    const dualMidPause = item.dualMidPause || (item.dualText && item.midPause && item.dualText.includes(item.midPause.before) ? item.midPause : null);
    const dualPauseDur = dualMidPause ? (dualMidPause.duration || 0) : 0;
    const end = nextItem && typeof nextItem.start === 'number'
      ? nextItem.start
      : start + typingDuration + mainPauseDur + item.pause;
    const hasMainMidPause = Boolean(item.midPause && item.text.includes(item.midPause.before));
    const hasDualMidPause = Boolean(dualMidPause && item.dualText && item.dualText.includes(dualMidPause.before));
    const mainWindow = Math.max(0.28, end - start - (hasMainMidPause ? mainPauseDur : 0) - 0.04);
    const dualWindow = Math.max(0.28, end - dualStart - (hasDualMidPause ? dualPauseDur : 0) - 0.08);
    const dualTypingDuration = item.dualText
      ? clamp((item.dualText.length * BASE_CHAR_TIME) / (item.dualSpeed || item.speed), 0.28, dualWindow)
      : typingDuration;
    cursorTime = end;
    return {
      ...item,
      start,
      dualStart,
      dualMidPause,
      typingTime: Math.min(typingDuration, mainWindow),
      dualTypingTime: dualTypingDuration,
      end,
    };
  });

  function buildTokens(text, container, start, typingTime, midPause) {
    const tokens = tokenizeLine(text);
    const totalChars = text.length || 1;
    let acc = 0;
    let pauseApplied = false;
    let pauseWindow = null;
    const toks = tokens.map((tok) => {
      if (midPause && !pauseApplied && tok.raw === midPause.before) {
        const pStart = start + acc;
        acc += midPause.duration || 0;
        const pEnd = start + acc;
        pauseWindow = { start: pStart, end: pEnd, popup: Boolean(midPause.popup) };
        pauseApplied = true;
      }
      const span = document.createElement('span');
      span.className = 'tok ' + tok.cls;
      container.appendChild(span);
      const dur = (tok.length / totalChars) * typingTime;
      const tStart = start + acc;
      const tEnd = tStart + dur;
      acc += dur;
      return {
        el: span,
        raw: tok.raw,
        isWord: tok.isWord,
        start: tStart,
        end: tEnd,
        length: tok.length,
        typedCount: 0,
      };
    });
    return { toks, pauseWindow };
  }

  const cursorEl = document.createElement('span');
  cursorEl.className = 'neon-cursor';
  const dualCursorEl = document.createElement('span');
  dualCursorEl.className = 'neon-cursor-dual';

  const lineNodes = computed.map((item, idx) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'row' + (item.glitch ? ' glitch-row' : '');

    const track = document.createElement('div');
    track.className = 'line-track';
    const ln = document.createElement('span');
    ln.className = 'ln';
    ln.textContent = String(idx + 1).padStart(2, '0');
    const codeLineEl = document.createElement('div');
    codeLineEl.className = 'code-line';

    const reflectionEl = document.createElement('div');
    reflectionEl.className = 'code-reflection';
    codeLineEl.appendChild(reflectionEl);

    const builtMain = buildTokens(item.text, codeLineEl, item.start, item.typingTime, item.midPause);
    const tokens = builtMain.toks;

    track.appendChild(ln);
    track.appendChild(codeLineEl);
    rowEl.appendChild(track);

    let dualTrackEl = null;
    let dualLineEl = null;
    let dualTokens = [];
    let dualPauseWindow = null;
    const hasDual = Boolean(item.dualText);
    if (hasDual && item.dualText) {
      dualTrackEl = document.createElement('div');
      dualTrackEl.className = 'line-track line-track-dual';
      const dualLn = document.createElement('span');
      dualLn.className = 'ln ln-dual';
      dualLn.textContent = '×';
      dualLineEl = document.createElement('div');
      dualLineEl.className = 'dual-line';
      const builtDual = buildTokens(item.dualText, dualLineEl, item.dualStart, item.dualTypingTime, item.dualMidPause);
      dualTokens = builtDual.toks;
      dualPauseWindow = builtDual.pauseWindow;
      dualTrackEl.appendChild(dualLn);
      dualTrackEl.appendChild(dualLineEl);
      rowEl.appendChild(dualTrackEl);
    }

    const maxChars = Math.max(
      item.text.length,
      item.dualText ? item.dualText.length * 0.88 + 2 : 0,
    );

    rowsContainer.appendChild(rowEl);
    return {
      rowEl,
      lnEl: ln,
      codeLineEl,
      reflectionEl,
      dualTrackEl,
      dualLineEl,
      tokens,
      dualTokens,
      mainPauseWindow: builtMain.pauseWindow,
      dualPauseWindow,
      maxChars,
      start: item.start,
      dualStart: item.dualStart,
      typingEnd: item.start + item.typingTime + (item.midPause && item.text.includes(item.midPause.before) ? item.midPause.duration : 0),
      end: item.end,
      glitch: item.glitch,
      hasDual,
      angle: item.angle || 'center',
    };
  });

  lineNodes[0].codeLineEl.appendChild(cursorEl);
  const totalLyricsDuration = lineNodes[lineNodes.length - 1].end;

  let audioEl = null;
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let isPaused = true;
  let pauseOffset = 0;
  let lastClockPerf = performance.now();
  let isResetting = false;
  let badgeTimer = null;

  let audioTriedFallback = false;
  if (AUDIO_FILE) {
    audioEl = new Audio(AUDIO_FILE);
    audioEl.preload = 'auto';
    audioEl.playbackRate = MASTER_SPEED;
    audioEl.volume = 1;
    audioEl.addEventListener('error', () => {
      if (!audioTriedFallback) {
        audioTriedFallback = true;
        audioEl.src = '/' + AUDIO_FILE.replace(/^\/+/, '');
        audioEl.load();
      } else {
        showHudBadge('AUDIO NOT FOUND: ' + AUDIO_FILE);
      }
    });
  }

  function ensureAnalyser() {
    if (!audioEl || audioCtx) return;
    // Skip MediaElementSource on file:// so local browsers never mute audio due to CORS
    if (window.location.protocol === 'file:') return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      const src = audioCtx.createMediaElementSource(audioEl);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.72;
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
    } catch {
      // Fallback silently if Web Audio graph cannot attach; audioEl still plays normally
      analyser = null;
      freqData = null;
    }
  }

  function startOrToggle() {
    if (isPaused) {
      ensureAnalyser();
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      isPaused = false;
      lastClockPerf = performance.now();
      if (audioEl) {
        audioEl.muted = false;
        audioEl.volume = 1;
        audioEl.playbackRate = MASTER_SPEED;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            showHudBadge('CLICK AGAIN TO ENABLE AUDIO');
          });
        }
      }
    } else {
      pauseOffset = getCurrentTime();
      isPaused = true;
      if (audioEl) audioEl.pause();
    }
  }

  viewportEl.addEventListener('click', startOrToggle);

  function getCurrentTime() {
    if (audioEl && !audioEl.paused && !audioEl.ended) {
      pauseOffset = audioEl.currentTime;
      lastClockPerf = performance.now();
      return audioEl.currentTime;
    }
    if (isPaused) return pauseOffset;
    const now = performance.now();
    const dt = (now - lastClockPerf) / 1000;
    lastClockPerf = now;
    pauseOffset += dt * MASTER_SPEED;
    return pauseOffset;
  }

  function getBassLevel() {
    if (isPaused) return 0;
    if (!analyser || !freqData) {
      // Subtle beat pulse fallback if analyser is unavailable (e.g. file://)
      return pauseOffset >= 4.0 ? 0.35 + 0.25 * Math.abs(Math.sin(pauseOffset * Math.PI * 1.6)) : 0.1;
    }
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    const bins = Math.min(6, freqData.length);
    for (let i = 0; i < bins; i++) sum += freqData[i];
    return clamp((sum / (bins * 255) - 0.25) / 0.65, 0, 1);
  }

  function getAbsoluteX(el) {
    let x = 0;
    let curr = el;
    while (curr && curr !== cameraEl) {
      x += curr.offsetLeft;
      curr = curr.offsetParent;
    }
    return x;
  }

  function updateTokenList(tokens, mode, time, glitch, cur) {
    let focus = null;
    for (const tok of tokens) {
      if (mode === 'past') {
        if (tok.typedCount !== tok.length) {
          tok.el.textContent = tok.raw;
          tok.typedCount = tok.length;
        }
        if (tok.zoomState) {
          tok.el.classList.remove('word-zoom');
          tok.zoomState = false;
        }
        if (tok.landedState) {
          tok.el.classList.remove('just-landed');
          tok.landedState = false;
        }
      } else if (mode === 'future') {
        if (tok.typedCount !== 0) {
          tok.el.textContent = '';
          tok.typedCount = 0;
        }
        if (tok.zoomState) {
          tok.el.classList.remove('word-zoom');
          tok.zoomState = false;
        }
        if (tok.landedState) {
          tok.el.classList.remove('just-landed');
          tok.landedState = false;
        }
      } else if (time >= tok.end) {
        if (tok.typedCount !== tok.length) {
          tok.el.textContent = tok.raw;
          tok.typedCount = tok.length;
        }
        if (tok.zoomState) {
          tok.el.classList.remove('word-zoom');
          tok.zoomState = false;
        }
        const landed = tok.isWord && time - tok.end < 0.22;
        if (tok.landedState !== landed) {
          tok.el.classList.toggle('just-landed', landed);
          tok.landedState = landed;
        }
      } else if (time >= tok.start) {
        const p = clamp((time - tok.start) / Math.max(0.001, tok.end - tok.start), 0, 1);
        const chars = Math.max(1, Math.floor(p * tok.length));
        if (glitch && chars > 3 && chars < tok.length && Math.random() > 0.78) {
          tok.el.textContent =
            tok.raw.slice(0, chars - 1) +
            GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)];
        } else if (tok.typedCount !== chars) {
          tok.el.textContent = tok.raw.slice(0, chars);
          tok.typedCount = chars;
        }
        if (tok.zoomState !== tok.isWord) {
          tok.el.classList.toggle('word-zoom', tok.isWord);
          tok.zoomState = tok.isWord;
        }
        if (tok.landedState) {
          tok.el.classList.remove('just-landed');
          tok.landedState = false;
        }
        focus = tok;
        if (cur && cur.previousSibling !== tok.el && tok.el.parentNode) {
          tok.el.parentNode.insertBefore(cur, tok.el.nextSibling);
        }
      } else {
        if (tok.typedCount !== 0) {
          tok.el.textContent = '';
          tok.typedCount = 0;
        }
        if (tok.zoomState) {
          tok.el.classList.remove('word-zoom');
          tok.zoomState = false;
        }
        if (tok.landedState) {
          tok.el.classList.remove('just-landed');
          tok.landedState = false;
        }
      }
    }
    return focus;
  }


  let curCamX = 0;
  let curCamY = 0;
  let curScale = 0.88;
  let curRotX = 0;
  let curRotY = 0;
  let curRotZ = 0;
  let punchScale = 0;
  let impRotX = 0;
  let impRotY = 0;
  let impRotZ = 0;
  let impPanX = 0;
  let smoothBass = 0;
  let prevLineIdx = -1;
  let prevDualLineIdx = -1;
  let lastHacked = null;
  let lastDualMode = null;
  let lastOutroFade = null;
  let lastClosingTerm = null;
  let lastAcShown = false;
  let isInitialFrame = true;
  let lastFrameTime = performance.now();

  function restartExperience() {
    if (isResetting) return;
    isResetting = true;
    pauseOffset = 0;
    lastClockPerf = performance.now();
    isInitialFrame = true;
    prevLineIdx = -1;
    prevDualLineIdx = -1;
    punchScale = 0;
    impRotX = 0;
    impRotY = 0;
    impRotZ = 0;
    impPanX = 0;
    document.body.classList.remove('hacked-mode', 'dual-mode');
    viewportEl.classList.remove('outro-fade');
    if (autocompleteEl) autocompleteEl.classList.remove('show');
    if (closingTermEl) closingTermEl.classList.remove('show');
    if (audioEl) {
      audioEl.currentTime = 0;
      audioEl.playbackRate = MASTER_SPEED;
      if (!isPaused) audioEl.play().catch(() => {});
    }
    setTimeout(() => {
      blackCurtain.classList.remove('fade-black');
      isResetting = false;
    }, 300);
  }

  function updateFrame(now) {
    requestAnimationFrame(updateFrame);
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    const currentTime = getCurrentTime();
    smoothBass += (getBassLevel() - smoothBass) * (1 - Math.exp(-dt * 14));

    const fadeStart = totalLyricsDuration - 0.35;
    if (currentTime >= fadeStart) {
      blackCurtain.classList.add('fade-black');
      if (AUTO_LOOP && !isResetting && currentTime >= totalLyricsDuration + BLACK_PAUSE_END) {
        restartExperience();
        return;
      }
    } else {
      blackCurtain.classList.remove('fade-black');
    }

    let idx = 0;
    for (let i = 0; i < lineNodes.length; i++) {
      if (lineNodes[i].start <= currentTime) idx = i;
      else break;
    }

    const activeLine = lineNodes[idx];
    const isLastLine = idx === lineNodes.length - 1;
    const isClosingPullback = isLastLine && currentTime >= activeLine.typingEnd + 0.05;

    if (lastOutroFade !== isClosingPullback) {
      viewportEl.classList.toggle('outro-fade', isClosingPullback);
      lastOutroFade = isClosingPullback;
    }
    if (closingTermEl) {
      const showTerm = isClosingPullback && currentTime < fadeStart + 0.25;
      if (lastClosingTerm !== showTerm) {
        closingTermEl.classList.toggle('show', showTerm);
        lastClosingTerm = showTerm;
      }
    }

    if (prevLineIdx !== idx) {
      if (prevLineIdx !== -1 && editCamEnabled) {
        const heavy =
          activeLine.angle === 'drop-punch' ||
          activeLine.angle === 'whip-left' ||
          activeLine.angle === 'whip-right';
        punchScale = heavy ? 0.055 : 0.026;
        const dir = idx % 2 === 0 ? 1 : -1;
        impRotZ = (heavy ? 1.8 : 0.9) * dir;
        impRotY = (activeLine.angle === 'whip-left' ? -3.0 : activeLine.angle === 'whip-right' ? 3.0 : 1.2 * dir);
        impRotX = heavy ? 1.4 : 0.6;
        impPanX = activeLine.angle === 'whip-left' ? -12 : activeLine.angle === 'whip-right' ? 12 : 0;
      }
      prevLineIdx = idx;
    }
    if (
      activeLine.hasDual &&
      !isLastLine &&
      currentTime >= activeLine.dualStart &&
      prevDualLineIdx !== idx
    ) {
      prevDualLineIdx = idx;
      if (editCamEnabled) {
        const counterDir = idx % 2 === 0 ? -1 : 1;
        punchScale += 0.02;
        impRotY += 1.8 * counterDir;
        impRotZ += 0.7 * counterDir;
        impRotX += 0.6;
      }
    }
    const impDecay = Math.exp(-dt * 5.8);
    punchScale *= Math.exp(-dt * 5.4);
    impRotX *= impDecay;
    impRotY *= impDecay;
    impRotZ *= impDecay;
    impPanX *= impDecay;

    const violent =
      activeLine.glitch &&
      currentTime >= activeLine.start &&
      currentTime <= activeLine.start + 1.1;
    const isDualActive = activeLine.hasDual && currentTime >= activeLine.dualStart;
    if (lastHacked !== activeLine.glitch) {
      document.body.classList.toggle('hacked-mode', activeLine.glitch);
      lastHacked = activeLine.glitch;
    }
    if (lastDualMode !== isDualActive) {
      document.body.classList.toggle('dual-mode', isDualActive);
      lastDualMode = isDualActive;
    }

    if (cursorEl.parentElement !== activeLine.codeLineEl) {
      activeLine.codeLineEl.appendChild(cursorEl);
    }
    const showDualCursor = activeLine.hasDual && activeLine.dualLineEl && currentTime >= activeLine.dualStart;
    if (showDualCursor) {
      if (dualCursorEl.parentElement !== activeLine.dualLineEl) {
        activeLine.dualLineEl.appendChild(dualCursorEl);
      }
    } else if (dualCursorEl.parentElement) {
      dualCursorEl.remove();
    }

    const mpw = activeLine.mainPauseWindow;
    const dpw = activeLine.dualPauseWindow;
    const mainBreathing = Boolean(mpw && currentTime >= mpw.start && currentTime <= mpw.end);
    const dualBreathing = Boolean(dpw && currentTime >= dpw.start && currentTime <= dpw.end);
    const isBreathing = mainBreathing || dualBreathing;

    if (cursorEl.classList.contains('breathing') !== mainBreathing) {
      cursorEl.classList.toggle('breathing', mainBreathing);
    }
    if (dualCursorEl.classList.contains('breathing') !== dualBreathing) {
      dualCursorEl.classList.toggle('breathing', dualBreathing);
    }

    let pFocus = null;
    let dFocus = null;
    lineNodes.forEach((line, i) => {
      const mode = i < idx ? 'past' : i === idx ? 'active' : 'future';
      const nextCls =
        'row' +
        (mode === 'active' ? ' active-line' : mode === 'past' ? ' past-line' : '') +
        (mode === 'active' && isBreathing ? ' breathing' : '') +
        (line.glitch ? ' glitch-row' : '') +
        (mode === 'active' && violent ? ' violent-glitch' : '');
      if (line.lastRowCls !== nextCls) {
        line.rowEl.className = nextCls;
        line.lastRowCls = nextCls;
      }

      const f1 = updateTokenList(
        line.tokens,
        mode,
        currentTime,
        line.glitch,
        mode === 'active' ? cursorEl : null,
      );
      if (mode === 'active' && f1) pFocus = f1;

      if (line.hasDual) {
        if (line.dualTrackEl) {
          const waitDual = mode === 'active' && currentTime < line.dualStart;
          if (line.lastWaitDual !== waitDual) {
            line.dualTrackEl.classList.toggle('waiting-dual', waitDual);
            line.lastWaitDual = waitDual;
          }
        }
        const f2 = updateTokenList(
          line.dualTokens,
          mode,
          currentTime,
          line.glitch,
          mode === 'active' && currentTime >= line.dualStart ? dualCursorEl : null,
        );
        if (mode === 'active' && f2) dFocus = f2;
      }
    });

    if (!pFocus && activeLine.codeLineEl.lastElementChild !== cursorEl) {
      activeLine.codeLineEl.appendChild(cursorEl);
    }
    if (activeLine.reflectionEl) {
      const reflText = activeLine.tokens.map((t) => t.el.textContent).join('');
      if (activeLine.reflectionEl.textContent !== reflText) {
        activeLine.reflectionEl.textContent = reflText;
      }
    }
    if (
      activeLine.hasDual &&
      activeLine.dualLineEl &&
      currentTime >= activeLine.dualStart &&
      !dFocus &&
      activeLine.dualLineEl.lastElementChild !== dualCursorEl
    ) {
      activeLine.dualLineEl.appendChild(dualCursorEl);
    }

    if (autocompleteEl) {
      const acPw =
        (dpw && dpw.popup && currentTime >= dpw.start - 0.04 && currentTime <= dpw.end + 0.08)
          ? { pw: dpw, anchor: dualCursorEl }
          : (mpw && mpw.popup && currentTime >= mpw.start - 0.04 && currentTime <= mpw.end + 0.08)
            ? { pw: mpw, anchor: cursorEl }
            : null;
      const showAc = Boolean(acPw);
      if (lastAcShown !== showAc) {
        autocompleteEl.classList.toggle('show', showAc);
        lastAcShown = showAc;
      }
      if (acPw) {
        let ax = 0;
        let ay = 0;
        let c = acPw.anchor;
        while (c && c !== cameraEl) {
          ax += c.offsetLeft;
          ay += c.offsetTop;
          c = c.offsetParent;
        }
        autocompleteEl.style.left = `${ax}px`;
        autocompleteEl.style.top = `${ay + (acPw.anchor.offsetHeight || 42) + 8}px`;
      }
    }

    const viewW = viewportEl.clientWidth;
    const viewH = viewportEl.clientHeight;
    const rowFontSize = parseFloat(getComputedStyle(activeLine.rowEl).fontSize) || 38;
    const gutterW = activeLine.lnEl ? activeLine.lnEl.offsetWidth : 64;
    const baseScale = portraitMode ? 0.80 : 0.88;
    const angleDef = CAMERA_ANGLES[activeLine.angle] || CAMERA_ANGLES.center;
    const portraitFactor = portraitMode ? 0.62 : 1.0;

    let targetRotX = 0;
    let targetRotY = 0;
    let targetRotZ = 0;
    let targetScale = baseScale;
    let targetPanX = 0;

    if (editCamEnabled) {
      const floatZ = Math.sin(currentTime * 1.45) * 0.52 + Math.cos(currentTime * 2.2) * 0.20;
      const floatX = Math.cos(currentTime * 1.15) * 0.42;
      const floatY = Math.sin(currentTime * 1.30) * 0.52;
      const breathZoom = isBreathing ? 0.026 : 0;
      targetRotX = (angleDef.rotateX + floatX + impRotX + (isBreathing ? 0.5 : 0)) * portraitFactor;
      targetRotY = (angleDef.rotateY + floatY + impRotY) * portraitFactor;
      targetRotZ = (angleDef.rotateZ + floatZ + impRotZ) * portraitFactor;
      targetScale =
        baseScale + angleDef.scaleBoost * 0.82 + punchScale + breathZoom + smoothBass * 0.028;
      targetPanX = (angleDef.panX + impPanX) * portraitFactor;
      if (isClosingPullback) {
        targetRotX = 0.5 * portraitFactor;
        targetRotY = 0;
        targetRotZ = 0;
        targetScale = portraitMode ? 0.70 : 0.72;
        targetPanX = 0;
      }
    }

    ambientGlowEl.style.transform = `scale(${(1 + smoothBass * 0.10).toFixed(3)})`;
    ambientGlowEl.style.opacity = `${Math.min(0.95, 0.72 + smoothBass * 0.25).toFixed(3)}`;
    if (keyLightEl) {
      keyLightEl.style.opacity = `${Math.min(0.95, 0.55 + smoothBass * 0.35 + (isBreathing ? 0.14 : 0)).toFixed(3)}`;
      keyLightEl.style.transform = `translate3d(${(curRotY * -2.2).toFixed(1)}px, ${(curRotX * 1.6).toFixed(1)}px, 0)`;
    }

    const gutterLeft = getAbsoluteX(activeLine.rowEl);

    let focusBiasY = 0;
    if (activeLine.hasDual && currentTime >= activeLine.dualStart) {
      if (dFocus && !pFocus) focusBiasY = 12;
      else if (pFocus && !dFocus) focusBiasY = -10;
    }
    const lineCenterY = activeLine.rowEl.offsetTop + activeLine.rowEl.offsetHeight / 2 + focusBiasY;
    const targetCamY = viewH / 2 - lineCenterY - (isClosingPullback ? viewH * 0.12 : 0);

    if (isInitialFrame) {
      curScale = targetScale;
    } else {
      curScale += (targetScale - curScale) * (1 - Math.exp(-dt * 7.2));
    }
    const liveScale = curScale;

    const estRowWidth = gutterW + activeLine.maxChars * rowFontSize * 0.61;
    const scaledRowWidth = estRowWidth * liveScale;

    const minScreenLeft = portraitMode
      ? clamp(viewW * 0.06, 16, 36)
      : clamp(viewW * 0.09, 40, 140);
    const maxScreenLeft = portraitMode ? viewW * 0.24 : viewW * 0.34;
    const centeredScreenLeft = (viewW - scaledRowWidth) / 2;
    const desiredScreenLeft = clamp(centeredScreenLeft, minScreenLeft, maxScreenLeft);

    const stageLeft = viewW / 2 + (desiredScreenLeft - viewW / 2) / liveScale;
    const baseCamX = stageLeft - gutterLeft + targetPanX / liveScale;

    const mainCursorRel = cursorEl.parentElement ? getAbsoluteX(cursorEl) : 0;
    const dualCursorRel = showDualCursor && dualCursorEl.parentElement ? getAbsoluteX(dualCursorEl) : 0;
    const leadCursorRel = Math.max(mainCursorRel, dualCursorRel);
    const activeCursorRel =
      pFocus && dFocus
        ? (mainCursorRel + dualCursorRel) * 0.5
        : dFocus
          ? dualCursorRel
          : pFocus
            ? mainCursorRel
            : leadCursorRel;

    const activeScreenX = viewW / 2 + (activeCursorRel + baseCamX - viewW / 2) * liveScale;

    let targetCamX = baseCamX;
    const followSweetSpot = viewW * (portraitMode ? 0.68 : 0.64);
    if (activeScreenX > followSweetSpot) {
      targetCamX -= ((activeScreenX - followSweetSpot) * 0.55) / liveScale;
    }
    const rightScreenLimit = viewW * (portraitMode ? 0.88 : 0.84);
    const projectedLeadAfterFollow = viewW / 2 + (leadCursorRel + targetCamX - viewW / 2) * liveScale;
    if (projectedLeadAfterFollow > rightScreenLimit) {
      targetCamX -= (projectedLeadAfterFollow - rightScreenLimit) / liveScale;
    }

    if (isInitialFrame) {
      curCamX = targetCamX;
      curCamY = targetCamY;
      curRotX = targetRotX;
      curRotY = targetRotY;
      curRotZ = targetRotZ;
      isInitialFrame = false;
    }

    curCamX += (targetCamX - curCamX) * (1 - Math.exp(-dt * 5.2));
    curCamY += (targetCamY - curCamY) * (1 - Math.exp(-dt * 5.2));
    curRotX += (targetRotX - curRotX) * (1 - Math.exp(-dt * 5.8));
    curRotY += (targetRotY - curRotY) * (1 - Math.exp(-dt * 5.8));
    curRotZ += (targetRotZ - curRotZ) * (1 - Math.exp(-dt * 5.8));

    const swayAmp = violent ? smoothBass * 0.9 : smoothBass * 0.25;
    const tx = swayAmp > 0.1 ? Math.sin(currentTime * 19.0) * swayAmp : 0;
    const ty = swayAmp > 0.1 ? Math.cos(currentTime * 15.0) * swayAmp * 0.7 : 0;

    cameraEl.style.transform = `translate3d(${(curCamX + tx).toFixed(2)}px, ${(curCamY + ty).toFixed(2)}px, 0)`;
    stage3DEl.style.transform = `perspective(1200px) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg) rotateZ(${curRotZ.toFixed(2)}deg) scale(${curScale.toFixed(4)})`;
  }

  function showHudBadge(text) {
    speedBadge.textContent = text;
    speedBadge.classList.add('show');
    clearTimeout(badgeTimer);
    badgeTimer = setTimeout(() => speedBadge.classList.remove('show'), 1400);
  }

  function setSpeed(v) {
    MASTER_SPEED = clamp(Number(v.toFixed(2)), 0.2, 3.0);
    if (audioEl) audioEl.playbackRate = MASTER_SPEED;
    showHudBadge(`SPEED: ${MASTER_SPEED.toFixed(2)}x`);
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      startOrToggle();
    } else if (e.key === 'r' || e.key === 'R') {
      restartExperience();
    } else if (e.code === 'ArrowRight') {
      const t = Math.min(totalLyricsDuration, getCurrentTime() + 3);
      pauseOffset = t;
      if (audioEl) audioEl.currentTime = t;
    } else if (e.code === 'ArrowLeft') {
      const t = Math.max(0, getCurrentTime() - 3);
      pauseOffset = t;
      if (audioEl) audioEl.currentTime = t;
    } else if (e.key === '+' || e.key === '=') {
      setSpeed(MASTER_SPEED + 0.1);
    } else if (e.key === '-' || e.key === '_') {
      setSpeed(MASTER_SPEED - 0.1);
    } else if (e.key === '0') {
      setSpeed(1.0);
    } else if (e.key === 'c' || e.key === 'C') {
      editCamEnabled = !editCamEnabled;
      showHudBadge(editCamEnabled ? 'EDIT CAM: ON' : 'EDIT CAM: OFF');
    } else if (e.key === 'p' || e.key === 'P') {
      portraitMode = !portraitMode;
      document.body.classList.toggle('portrait-mode', portraitMode);
      isInitialFrame = true;
      showHudBadge(portraitMode ? 'FRAME: 9:16' : 'FRAME: FULL');
    }
  });

  requestAnimationFrame(updateFrame);
})();
