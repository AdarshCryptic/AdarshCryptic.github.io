/* Christmas theme — temporary, self-removing.
   Active until 30 Dec 2026, 11:59 PM IST.
   From 31 Dec 2026, 12:00 AM IST this file does nothing and the
   portfolio automatically returns to its normal look. No manual
   removal is needed. */
(function () {
  "use strict";

  var END = new Date("2026-12-31T00:00:00+05:30").getTime();
  var now = Date.now();
  if (now >= END) return;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var style = document.createElement("style");
  style.id = "christmas-theme-style";
  style.textContent = [
    "#xmas-glow{position:fixed;inset:0;pointer-events:none;z-index:1;",
    "background:radial-gradient(720px 340px at 12% -6%,rgba(46,224,111,.10),transparent 62%),",
    "radial-gradient(720px 340px at 88% -6%,rgba(255,46,46,.12),transparent 62%),",
    "radial-gradient(520px 260px at 50% -8%,rgba(255,176,32,.08),transparent 62%)}",
    "#xmas-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}",
    "#xmas-lights{position:fixed;top:0;left:0;right:0;height:28px;pointer-events:none;z-index:60;overflow:hidden}",
    "#xmas-lights .wire{position:absolute;top:-14px;left:-2%;right:-2%;height:28px;",
    "border-bottom:1.5px solid rgba(255,255,255,.16);border-radius:50%}",
    "#xmas-lights .bulb{position:absolute;top:9px;width:7px;height:11px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;",
    "transform:translateX(-50%);box-shadow:0 0 10px 2px currentColor}",
    reduced ? "" :
      "#xmas-lights .bulb{animation:xmas-twinkle 2.6s ease-in-out infinite alternate}" +
      "@keyframes xmas-twinkle{from{opacity:.55}to{opacity:1}}",
    "#xmas-badge{position:fixed;right:16px;bottom:16px;z-index:60;pointer-events:none;",
    "display:inline-flex;align-items:center;gap:8px;padding:8px 13px;border-radius:999px;",
    "font-family:var(--font-mono,ui-monospace,monospace);font-size:11px;letter-spacing:.12em;",
    "text-transform:uppercase;color:#ffe9c9;background:rgba(10,18,12,.78);",
    "border:1px solid rgba(255,176,32,.38);backdrop-filter:blur(10px);",
    "box-shadow:0 8px 28px rgba(0,0,0,.38)}",
    "#xmas-badge .tree{width:0;height:0;border-left:6px solid transparent;",
    "border-right:6px solid transparent;border-bottom:11px solid #2ee06f;",
    "filter:drop-shadow(0 0 5px rgba(46,224,111,.65))}",
    "@media(max-width:560px){#xmas-badge{right:12px;bottom:12px;font-size:10px;padding:7px 11px}}"
  ].join("");
  document.head.appendChild(style);

  var glow = document.createElement("div");
  glow.id = "xmas-glow";
  glow.setAttribute("aria-hidden", "true");

  var lights = document.createElement("div");
  lights.id = "xmas-lights";
  lights.setAttribute("aria-hidden", "true");
  var wire = document.createElement("div");
  wire.className = "wire";
  lights.appendChild(wire);

  var colours = ["#ff2e2e", "#ffb020", "#2ee06f", "#35d3f4"];
  var count = Math.max(14, Math.min(42, Math.floor(window.innerWidth / 46)));
  for (var i = 0; i < count; i++) {
    var bulb = document.createElement("span");
    bulb.className = "bulb";
    var x = ((i + 0.5) / count) * 100;
    bulb.style.left = x + "%";
    /* Follow the shallow curve of the wire. */
    bulb.style.top = (7 + Math.sin((x / 100) * Math.PI) * 7) + "px";
    bulb.style.background = colours[i % colours.length];
    bulb.style.color = colours[i % colours.length];
    bulb.style.animationDelay = (i % 7) * 0.32 + "s";
    lights.appendChild(bulb);
  }

  var badge = document.createElement("div");
  badge.id = "xmas-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.innerHTML = '<span class="tree"></span><span>Merry Christmas</span>';

  var canvas = document.createElement("canvas");
  canvas.id = "xmas-snow";
  canvas.setAttribute("aria-hidden", "true");

  document.body.appendChild(glow);
  document.body.appendChild(canvas);
  document.body.appendChild(lights);
  document.body.appendChild(badge);

  /* Gentle snowfall. Pauses in a hidden tab; off for reduced motion. */
  var ctx = canvas.getContext("2d");
  var flakes = [];
  var raf = null;

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var total = window.innerWidth < 640 ? 42 : 78;
    flakes = [];
    for (var j = 0; j < total; j++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 0.8 + Math.random() * 1.9,
        speed: 0.35 + Math.random() * 0.75,
        drift: Math.random() * Math.PI * 2,
        opacity: 0.28 + Math.random() * 0.55
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = "#ffffff";
    for (var j = 0; j < flakes.length; j++) {
      var f = flakes[j];
      ctx.globalAlpha = f.opacity;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.speed;
      f.drift += 0.008;
      f.x += Math.sin(f.drift) * 0.35;
      if (f.y > window.innerHeight + 4) {
        f.y = -4;
        f.x = Math.random() * window.innerWidth;
      }
      if (f.x > window.innerWidth + 4) f.x = -4;
      if (f.x < -4) f.x = window.innerWidth + 4;
    }
    ctx.globalAlpha = 1;
    raf = window.requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  if (!reduced) {
    draw();
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (raf) window.cancelAnimationFrame(raf);
        raf = null;
      } else if (!raf && Date.now() < END) {
        draw();
      }
    });
  }

  /* ---------- Christmas music: "Jingle Bells" ----------
     A fourth track in the existing soundtrack section, beside
     Night Ops / Orbital Drift / Red Alert. Like the other tracks
     it is synthesized live with Web Audio — bell melody, soft
     chords, gentle bass and sleigh-bell shimmer. No audio file,
     nothing downloaded, and it never autoplays: the visitor picks
     the track, then switches Music on, exactly like the others.
     The button and track disappear with the theme after 30 Dec. */
  var trackRow = document.querySelector(".track-row");
  var soundBtn = document.getElementById("soundToggle");
  var xmasBtn = null;
  var introPara = null;
  var introOriginal = null;
  var xmasSelected = false;
  var xmasPlaying = false;
  var actx = null;
  var master = null;
  var schedTimer = null;
  var nextNoteTime = 0;
  var noteIndex = 0;
  var beatIndex = 0;

  /* Jingle Bells chorus, C major. [MIDI note, beats]; 0 = rest. */
  var MELODY = [
    [76,1],[76,1],[76,2],[76,1],[76,1],[76,2],
    [76,1],[79,1],[72,1.5],[74,0.5],[76,4],
    [77,1],[77,1],[77,1.5],[77,0.5],[77,1],[76,1],[76,1],[76,0.5],[76,0.5],
    [76,1],[74,1],[74,1],[76,1],[74,2],[79,2],
    [76,1],[76,1],[76,2],[76,1],[76,1],[76,2],
    [76,1],[79,1],[72,1.5],[74,0.5],[76,4],
    [77,1],[77,1],[77,1.5],[77,0.5],[77,1],[76,1],[76,1],[76,0.5],[76,0.5],
    [79,1],[79,1],[77,1],[74,1],[72,4],[0,4]
  ];
  /* One soft chord per 8 beats: C, C, F, G, C, C, F, C. */
  var CHORDS = [
    { root: 48, pad: [60, 64, 67] },
    { root: 48, pad: [60, 64, 67] },
    { root: 53, pad: [57, 60, 65] },
    { root: 55, pad: [59, 62, 67] },
    { root: 48, pad: [60, 64, 67] },
    { root: 48, pad: [60, 64, 67] },
    { root: 53, pad: [57, 60, 65] },
    { root: 48, pad: [60, 64, 67] }
  ];
  var BEAT = 60 / 116; /* 116 BPM */

  function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function bell(t, midi) {
    var freq = mf(midi);
    [[1, 0.22], [2.76, 0.07], [5.4, 0.025]].forEach(function (part) {
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.type = "sine";
      o.frequency.value = freq * part[0];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(part[1], t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 1.45);
    });
  }

  function pad(t, notes, dur) {
    notes.forEach(function (m) {
      var o = actx.createOscillator();
      var g = actx.createGain();
      var f = actx.createBiquadFilter();
      o.type = "triangle";
      o.frequency.value = mf(m);
      f.type = "lowpass"; f.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.035, t + Math.min(1, dur * 0.3));
      g.gain.setValueAtTime(0.035, t + Math.max(0, dur - 0.4));
      g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.3);
      o.connect(f); f.connect(g); g.connect(master);
      o.start(t); o.stop(t + dur + 0.4);
    });
  }

  function bass(t, midi) {
    var o = actx.createOscillator();
    var g = actx.createGain();
    o.type = "triangle";
    o.frequency.value = mf(midi);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.13, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + BEAT * 0.95);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + BEAT);
  }

  function sleigh(t) {
    var len = Math.floor(actx.sampleRate * 0.08);
    var buf = actx.createBuffer(1, len, actx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = actx.createBufferSource(); src.buffer = buf;
    var f = actx.createBiquadFilter();
    f.type = "highpass"; f.frequency.value = 6500;
    var g = actx.createGain(); g.gain.value = 0.045;
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
  }

  function schedule() {
    while (nextNoteTime < actx.currentTime + 0.18) {
      var note = MELODY[noteIndex];
      var chord = CHORDS[Math.floor(beatIndex / 8) % CHORDS.length];
      if (beatIndex % 8 === 0) pad(nextNoteTime, chord.pad, BEAT * 8);
      if (Number.isInteger(beatIndex)) {
        bass(nextNoteTime, chord.root + (beatIndex % 2 ? 7 : 0));
        sleigh(nextNoteTime + BEAT / 2);
      }
      if (note[0]) bell(nextNoteTime, note[0]);
      nextNoteTime += note[1] * BEAT;
      beatIndex += note[1];
      noteIndex = (noteIndex + 1) % MELODY.length;
      if (noteIndex === 0) beatIndex = 0;
    }
  }

  function paintSoundBtn() {
    if (!soundBtn) return;
    soundBtn.textContent = xmasPlaying
      ? "♪ Music — ON · Jingle Bells"
      : "♪ Music — OFF";
    soundBtn.classList.toggle("active", xmasPlaying);
    soundBtn.setAttribute("aria-pressed", xmasPlaying ? "true" : "false");
  }

  function startXmas() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!actx) {
      actx = new AC();
      master = actx.createGain();
      master.gain.value = 0;
      master.connect(actx.destination);
    }
    if (actx.state === "suspended" && actx.resume) actx.resume();
    master.gain.cancelScheduledValues(actx.currentTime);
    master.gain.setValueAtTime(master.gain.value, actx.currentTime);
    master.gain.linearRampToValueAtTime(0.9, actx.currentTime + 0.5);
    noteIndex = 0;
    beatIndex = 0;
    nextNoteTime = actx.currentTime + 0.08;
    if (schedTimer) clearInterval(schedTimer);
    schedTimer = setInterval(schedule, 40);
    schedule();
    xmasPlaying = true;
    paintSoundBtn();
  }

  function stopXmas() {
    if (schedTimer) { clearInterval(schedTimer); schedTimer = null; }
    if (actx && master) {
      master.gain.cancelScheduledValues(actx.currentTime);
      master.gain.setValueAtTime(master.gain.value, actx.currentTime);
      master.gain.linearRampToValueAtTime(0, actx.currentTime + 0.35);
    }
    xmasPlaying = false;
    if (xmasSelected) paintSoundBtn();
  }

  if (trackRow && soundBtn) {
    var style2 = document.createElement("style");
    style2.textContent =
      "#xmas-track.active{background:#ffb020;color:#1a1206;border-color:#ffb020;font-weight:700}";
    document.head.appendChild(style2);

    xmasBtn = document.createElement("button");
    xmasBtn.type = "button";
    xmasBtn.id = "xmas-track";
    xmasBtn.className = "track-btn";
    xmasBtn.setAttribute("data-track", "jinglebells");
    xmasBtn.textContent = "♪ Jingle Bells";
    trackRow.appendChild(xmasBtn);

    var card = trackRow.closest(".controls-card");
    introPara = card ? card.querySelector("p") : null;
    if (introPara) {
      introOriginal = introPara.innerHTML;
      introPara.innerHTML = introOriginal.replace(
        "three original tracks synthesized live in your browser",
        "four tracks synthesized live in your browser — including a Christmas Jingle Bells"
      );
    }

    var otherBtns = Array.prototype.slice.call(
      trackRow.querySelectorAll(".track-btn:not(#xmas-track)")
    );

    xmasBtn.addEventListener("click", function () {
      if (xmasSelected) return;
      var wasPlaying = soundBtn.classList.contains("active");
      /* Stop the built-in engine first so two tracks never overlap. */
      if (wasPlaying) soundBtn.click();
      xmasSelected = true;
      otherBtns.forEach(function (b) { b.classList.remove("active"); });
      xmasBtn.classList.add("active");
      if (wasPlaying) startXmas(); else paintSoundBtn();
    });

    otherBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        if (!xmasSelected) return;
        var wasPlaying = xmasPlaying;
        stopXmas();
        xmasSelected = false;
        xmasBtn.classList.remove("active");
        /* The built-in handler runs after this and selects its track;
           restart it so switching while playing keeps the music going. */
        if (wasPlaying) {
          window.setTimeout(function () {
            if (!soundBtn.classList.contains("active")) soundBtn.click();
          }, 0);
        }
      }, true);
    });

    /* Capture on document so this runs before the built-in Music
       handler on the button itself while Jingle Bells is selected. */
    document.addEventListener("click", function (e) {
      if (!xmasSelected || e.target !== soundBtn) return;
      e.preventDefault();
      e.stopPropagation();
      if (xmasPlaying) stopXmas(); else startXmas();
    }, true);
  }

  /* If the page stays open past the end time, remove everything live. */
  var remaining = END - Date.now();
  if (remaining < 2147483647) {
    window.setTimeout(function () {
      if (raf) window.cancelAnimationFrame(raf);
      stopXmas();
      xmasSelected = false;
      if (introPara && introOriginal) introPara.innerHTML = introOriginal;
      [style, glow, canvas, lights, badge, xmasBtn].forEach(function (el) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
    }, remaining);
  }
})();
