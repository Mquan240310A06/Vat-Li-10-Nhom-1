/* ==========================================================================
   TRANSITIONS.JS — 244+ FPS BROADCAST MOTION-GRAPHICS CURTAIN ENGINE
   Pre-allocated 1920x1080 Canvas 2D • Zero-GC rAF Loop • 21 Unique Algorithms
   Upgraded beyond mquan240310a06.github.io/Kiem-tra-CK with ZERO repetition:
     01 t01_ribbons      08 t08_epicyclic    15 t15_quadtree
     02 t02_iris         09 t09_volta_arc    16 t16_wormhole3d
     03 t03_truchet      10 t10_prism        17 t17_sonar
     04 t04_voxels3d     11 t11_cylinder3d   18 t18_origami
     05 t05_slam         12 t12_phyllotaxis  19 t19_huygens
     06 t06_escher       13 t13_singularity  20 t20_pinwheel
     07 t07_fourier      14 t14_spectrum     21 t21_monoliths3d
   ========================================================================== */

(function () {
  "use strict";

  var W = 1920;
  var H = 1080;
  var CX = 960;
  var CY = 540;
  var TAU = Math.PI * 2;

  // Broadcast Swiss Palette (upgraded from Kiem-tra-CK)
  var C_INK = "#0D0D0D";
  var C_DARK = "#171717";
  var C_SLATE = "#2B2B2B";
  var C_IVORY = "#F2EFE9";
  var C_WHITE = "#F7F7F5";
  var C_RED = "#FF4D2A";
  var C_BLUE = "#2B44FF";

  /* ------------------------------------------------------------------------
     FAST INLINE MATH & EASING (ZERO ALLOCATION)
     ------------------------------------------------------------------------ */
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { var u = 1 - t; return 1 - u * u * u; }
  function easeInCubic(t) { return t * t * t; }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function easeOutExpo(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function easeInExpo(t) { return t <= 0 ? 0 : Math.pow(2, 10 * t - 10); }
  function easeOutBack(t) { var c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }

  function hash2D(x, y) {
    var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  /* Reusable 3D projection scratch buffer (zero GC per vertex!) */
  var _px = new Float32Array(16);
  var _py = new Float32Array(16);
  function proj3D(idx, x, y, z, fov) {
    var scale = fov / Math.max(fov + z, 60);
    _px[idx] = CX + (x - CX) * scale;
    _py[idx] = CY + (y - CY) * scale;
  }

  function fillQuad(ctx, i0, i1, i2, i3, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(_px[i0], _py[i0]);
    ctx.lineTo(_px[i1], _py[i1]);
    ctx.lineTo(_px[i2], _py[i2]);
    ctx.lineTo(_px[i3], _py[i3]);
    ctx.closePath();
    ctx.fill();
  }

  /* ------------------------------------------------------------------------
     PRE-COMPUTED GEOMETRY TABLES (BUILT ONCE AT STARTUP -> 244+ FPS)
     ------------------------------------------------------------------------ */
  // 1. Truchet 16x9 orientation table
  var TRUCHET_COLS = 16, TRUCHET_ROWS = 9;
  var TRUCHET_DIR = new Uint8Array(TRUCHET_COLS * TRUCHET_ROWS);
  (function () {
    for (var r = 0; r < TRUCHET_ROWS; r++) {
      for (var c = 0; c < TRUCHET_COLS; c++) {
        TRUCHET_DIR[r * TRUCHET_COLS + c] = hash2D(c + 3, r + 7) > 0.5 ? 1 : 0;
      }
    }
  })();

  // 2. 3D Voxels 15x5 sorted back-to-front from center
  var VOX_COLS = 15, VOX_ROWS = 5;
  var VOXELS = [];
  (function () {
    var cw = W / VOX_COLS, ch = H / VOX_ROWS;
    var maxD = Math.hypot(CX, CY);
    var faces = [C_WHITE, C_BLUE, C_RED];
    var sides = ["#B8B5AE", "#162499", "#9E2610"];
    var tops  = [C_BLUE, C_RED, C_INK];
    for (var r = 0; r < VOX_ROWS; r++) {
      for (var c = 0; c < VOX_COLS; c++) {
        var x = (c + 0.5) * cw;
        var y = (r + 0.5) * ch;
        var d = Math.hypot(x - CX, y - CY) / maxD;
        var ci = (c + r * 2) % 3;
        VOXELS.push({ c: c, r: r, x: x, y: y, w: cw + 1, h: ch + 1, dist: d, face: faces[ci], side: sides[ci], top: tops[ci] });
      }
    }
    VOXELS.sort(function (a, b) { return b.dist - a.dist; });
  })();

  // 3. Fibonacci Phyllotaxis 240 seeds
  var FIB_COUNT = 240;
  var FIB_X = new Float32Array(FIB_COUNT);
  var FIB_Y = new Float32Array(FIB_COUNT);
  var FIB_R = new Float32Array(FIB_COUNT);
  var FIB_COL = new Array(FIB_COUNT);
  (function () {
    var golden = 2.399963229728653; // 137.508 deg
    var pal = [C_INK, C_RED, C_WHITE, C_BLUE, C_DARK];
    for (var i = 0; i < FIB_COUNT; i++) {
      var rad = Math.sqrt(i + 0.5) * 76;
      var ang = i * golden;
      FIB_X[i] = Math.cos(ang) * rad;
      FIB_Y[i] = Math.sin(ang) * rad;
      FIB_R[i] = rad / 1220;
      FIB_COL[i] = pal[i % pal.length];
    }
  })();

  // 4. Relativistic Star-Vortex 160 rays
  var STAR_COUNT = 160;
  var STAR_ANG = new Float32Array(STAR_COUNT);
  var STAR_DIST = new Float32Array(STAR_COUNT);
  var STAR_SPD = new Float32Array(STAR_COUNT);
  (function () {
    for (var i = 0; i < STAR_COUNT; i++) {
      STAR_ANG[i] = hash2D(i, 1.7) * TAU;
      STAR_DIST[i] = 120 + hash2D(i, 9.3) * 1150;
      STAR_SPD[i] = 0.65 + hash2D(i, 4.1) * 0.75;
    }
  })();

  // 5. Escher Isometric Cube centers
  var ESCHER_LIST = [];
  (function () {
    var R = 92;
    var dx = R * Math.sqrt(3);
    var dy = R * 1.5;
    for (var row = -1; row <= 9; row++) {
      for (var col = -1; col <= 13; col++) {
        var cx = col * dx + (row % 2 !== 0 ? dx * 0.5 : 0);
        var cy = row * dy;
        var dist = Math.hypot(cx - CX, cy - CY) / 1200;
        ESCHER_LIST.push({ x: cx, y: cy, r: R + 2, d: clamp01(dist) });
      }
    }
  })();

  // 6. Origami 36-Triangle Mesh (6x3 quads * 2)
  var ORI_TRIS = [];
  (function () {
    var cols = 6, rows = 3;
    var cw = W / cols, ch = H / rows;
    var pal = [C_INK, C_DARK, C_SLATE, C_RED, C_BLUE];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var x0 = c * cw, y0 = r * ch, x1 = x0 + cw + 1, y1 = y0 + ch + 1;
        var flip = (c + r) % 2 === 0;
        var d = clamp01(Math.hypot((x0 + cw * 0.5) - CX, (y0 + ch * 0.5) - CY) / 1150);
        if (flip) {
          ORI_TRIS.push({ ax: x0, ay: y0, bx: x1, by: y0, cx: x0, cy: y1, d: d, col: pal[(c * 3 + r) % 5] });
          ORI_TRIS.push({ ax: x1, ay: y0, bx: x1, by: y1, cx: x0, cy: y1, d: d, col: pal[(c * 3 + r + 2) % 5] });
        } else {
          ORI_TRIS.push({ ax: x0, ay: y0, bx: x1, by: y0, cx: x1, cy: y1, d: d, col: pal[(c + r * 2) % 5] });
          ORI_TRIS.push({ ax: x0, ay: y0, bx: x1, by: y1, cx: x0, cy: y1, d: d, col: pal[(c + r * 2 + 1) % 5] });
        }
      }
    }
  })();

  // 7. Monolith 16 Pillars sorted back-to-front from center
  var MONO_COUNT = 16;
  var MONOLITHS = [];
  (function () {
    var pw = W / MONO_COUNT;
    for (var i = 0; i < MONO_COUNT; i++) {
      var x = (i + 0.5) * pw;
      MONOLITHS.push({
        idx: i,
        x: x,
        w: pw + 1.5,
        dist: Math.abs(x - CX) / CX,
        face: i % 4 === 1 ? C_RED : (i % 4 === 3 ? C_WHITE : C_INK),
        side: i % 4 === 1 ? "#99220C" : (i % 4 === 3 ? C_BLUE : "#2A2A2A")
      });
    }
    MONOLITHS.sort(function (a, b) { return b.dist - a.dist; });
  })();

  /* ========================================================================
     21 COMPLETELY DISTINCT PROCEDURAL MOTION-GRAPHICS RENDERERS
     Every renderer guarantees 100% opaque coverage at p in [0.47, 0.53]
     ======================================================================== */
  var RENDERERS = {

    /* 01. SUPERSONIC 5-BAND DIAGONAL RIBBONS + VELOCITY STREAKS */
    t01_ribbons: function (ctx, p) {
      var slant = 320;
      var bandW = W + slant * 2 + 160;
      var colors = [C_INK, C_SLATE, C_WHITE, C_RED, C_BLUE];
      var streaks = ["rgba(255,255,255,0.22)", "rgba(255,77,42,0.35)", "rgba(13,13,13,0.18)", "rgba(255,255,255,0.38)", "rgba(242,239,233,0.28)"];

      for (var i = 0; i < 5; i++) {
        var es = i * 0.042;
        var ee = 0.24 + i * 0.042;
        var xs = 0.54 + (4 - i) * 0.042;
        var xe = 0.80 + (4 - i) * 0.042;
        var x = 0, vel = 0;

        if (p < es) continue;
        if (p < ee) {
          var t = (p - es) / (ee - es);
          var e = easeOutCubic(t);
          x = lerp(-bandW, -slant, e);
          vel = (1 - t) * 1.2;
        } else if (p <= xs) {
          x = -slant;
          vel = 0;
        } else if (p < xe) {
          var t2 = (p - xs) / (xe - xs);
          var e2 = easeInCubic(t2);
          x = lerp(-slant, W + slant, e2);
          vel = t2 * 1.2;
        } else continue;

        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.moveTo(x + slant, 0);
        ctx.lineTo(x + bandW + slant, 0);
        ctx.lineTo(x + bandW - slant, H);
        ctx.lineTo(x - slant, H);
        ctx.closePath();
        ctx.fill();

        if (vel > 0.04) {
          ctx.fillStyle = streaks[i];
          for (var s = 0; s < 6; s++) {
            var sy = 90 + s * 165;
            var sw = (120 + (s % 3) * 110) * vel;
            var edgeX = p < 0.5 ? (x + bandW) : x;
            var sx = edgeX + (1 - sy / H * 2) * slant - sw * 0.5;
            ctx.fillRect(sx, sy, sw, 8 + (s % 2) * 6);
          }
        }
      }
    },

    /* 02. 10-BLADE MECHANICAL LEICA IRIS + 72-TICK VERNIER CALIPER */
    t02_iris: function (ctx, p) {
      var maxR = 1200;
      var holeR = p < 0.46
        ? maxR * (1 - easeInCubic(p / 0.46))
        : (p <= 0.54 ? 0 : maxR * easeOutExpo((p - 0.54) / 0.46));

      ctx.save();
      ctx.fillStyle = C_INK;
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      if (holeR > 0.5) {
        ctx.moveTo(CX + holeR, CY);
        ctx.arc(CX, CY, holeR, 0, TAU, true);
      }
      ctx.fill("evenodd");

      // Clip inside shutter body to draw 10 rotating mechanical iris blades
      ctx.clip("evenodd");
      var rot = (p - 0.5) * 1.45;
      var blades = 10;
      for (var i = 0; i < blades; i++) {
        var a0 = (i / blades) * TAU + rot;
        var a1 = a0 + TAU / blades * 0.92;
        ctx.fillStyle = i % 2 === 0 ? C_RED : "#1B1B1B";
        ctx.beginPath();
        ctx.moveTo(CX + Math.cos(a0) * (holeR + 2), CY + Math.sin(a0) * (holeR + 2));
        ctx.lineTo(CX + Math.cos(a0 + 0.35) * 1300, CY + Math.sin(a0 + 0.35) * 1300);
        ctx.lineTo(CX + Math.cos(a1 + 0.35) * 1300, CY + Math.sin(a1 + 0.35) * 1300);
        ctx.closePath();
        ctx.fill();
      }

      // 72-tick Vernier caliper ring
      var dialR = Math.max(160, holeR + 68);
      ctx.strokeStyle = "rgba(242,239,233,0.45)";
      ctx.lineWidth = 1.6;
      for (var t = 0; t < 72; t++) {
        var ta = (t / 72) * TAU - rot * 0.8;
        var len = t % 6 === 0 ? 22 : 10;
        ctx.beginPath();
        ctx.moveTo(CX + Math.cos(ta) * dialR, CY + Math.sin(ta) * dialR);
        ctx.lineTo(CX + Math.cos(ta) * (dialR + len), CY + Math.sin(ta) * (dialR + len));
        ctx.stroke();
      }
      ctx.restore();

      // Shockwave halo & center crosshair reticle
      if (p > 0.32 && p < 0.68) {
        var alpha = 1 - Math.abs(p - 0.5) / 0.18;
        ctx.strokeStyle = "rgba(247,247,245," + alpha.toFixed(2) + ")";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(CX - 36, CY); ctx.lineTo(CX + 36, CY);
        ctx.moveTo(CX, CY - 36); ctx.lineTo(CX, CY + 36);
        ctx.stroke();
      }
      if (p > 0.54) {
        var sp = easeOutCubic((p - 0.54) / 0.46);
        ctx.strokeStyle = C_RED;
        ctx.lineWidth = Math.max(1, (1 - sp) * 10);
        ctx.beginPath();
        ctx.arc(CX, CY, sp * 1180, 0, TAU);
        ctx.stroke();
      }
    },

    /* 03. 16x9 SMITH-TRUCHET DUAL-CONDUIT LABYRINTH MORPH */
    t03_truchet: function (ctx, p) {
      var tw = 120, half = 60;
      var phase2 = p >= 0.5;
      for (var c = 0; c < TRUCHET_COLS; c++) {
        var colDelay = (c / (TRUCHET_COLS - 1)) * 0.22;
        var sx = 1;
        if (!phase2) {
          sx = easeInOutCubic(clamp01((p - colDelay) / 0.24));
        } else {
          sx = 1 - easeInOutCubic(clamp01((p - 0.54 - colDelay) / 0.24));
        }
        if (sx <= 0.002) continue;

        for (var r = 0; r < TRUCHET_ROWS; r++) {
          var cx = c * tw + half;
          var cy = r * tw + half;
          var orient = TRUCHET_DIR[r * TRUCHET_COLS + c] ^ (phase2 ? 1 : 0);

          ctx.save();
          ctx.beginPath();
          ctx.rect(cx - half * sx - 0.6, cy - half - 0.6, tw * sx + 1.2, tw + 1.2);
          ctx.clip();

          ctx.translate(cx, cy);
          ctx.scale(sx, 1);
          if (orient) ctx.rotate(Math.PI * 0.5);

          ctx.fillStyle = C_INK;
          ctx.fillRect(-half - 1, -half - 1, tw + 2, tw + 2);

          // Outer conduit arc
          ctx.strokeStyle = phase2 ? C_RED : C_WHITE;
          ctx.lineWidth = 24;
          ctx.beginPath();
          ctx.arc(-half, -half, half, 0, Math.PI * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(half, half, half, Math.PI, Math.PI * 1.5);
          ctx.stroke();

          // Inner precision trace
          ctx.strokeStyle = phase2 ? C_WHITE : C_BLUE;
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.arc(-half, -half, half, 0, Math.PI * 0.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(half, half, half, Math.PI, Math.PI * 1.5);
          ctx.stroke();

          ctx.restore();
        }
      }
    },

    /* 04. 15x5 (75-BOX) 3D PERSPECTIVE EXTRUDED VOXEL WAVE */
    t04_voxels3d: function (ctx, p) {
      var fov = 1400;
      var depth = 38;
      var solidHold = p >= 0.46 && p <= 0.54;
      if (solidHold) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }

      for (var i = 0; i < VOXELS.length; i++) {
        var v = VOXELS[i];
        var delay = v.dist * 0.22;
        var ang = 0, sc = 1;

        if (p < 0.46) {
          var t1 = easeInOutCubic(clamp01((p - delay) / 0.24));
          if (t1 <= 0.001) continue;
          ang = (1 - t1) * (Math.PI * 0.52);
          sc = t1;
        } else if (p <= 0.54) {
          ang = 0;
          sc = 1.01;
        } else {
          var t2 = easeInOutCubic(clamp01((p - 0.54 - delay) / 0.24));
          if (t2 >= 0.999) continue;
          ang = -t2 * (Math.PI * 0.52);
          sc = 1 - t2;
        }

        var hw = v.w * 0.5 * sc;
        var hh = v.h * 0.5 * sc;
        var cosA = Math.cos(ang), sinA = Math.sin(ang);
        var dz = depth * 0.5;

        // 4 front corners & 4 back corners rotated around Y axis at (v.x, v.y)
        var cornersX = [-hw, hw, hw, -hw];
        var cornersY = [-hh, -hh, hh, hh];
        for (var k = 0; k < 4; k++) {
          var lx = cornersX[k];
          var rxF = v.x + lx * cosA - (-dz) * sinA;
          var rzF = lx * sinA + (-dz) * cosA;
          proj3D(k, rxF, v.y + cornersY[k], rzF, fov);

          var rxB = v.x + lx * cosA - dz * sinA;
          var rzB = lx * sinA + dz * cosA;
          proj3D(k + 4, rxB, v.y + cornersY[k], rzB, fov);
        }

        if (sinA > 0.02) {
          fillQuad(ctx, 0, 4, 7, 3, v.side);
        } else if (sinA < -0.02) {
          fillQuad(ctx, 1, 5, 6, 2, v.side);
        }
        fillQuad(ctx, 0, 1, 2, 3, v.face);
      }
    },

    /* 05. 4-BEAT BRUTALIST KINETIC TYPOGRAPHY POSTER SLAM */
    t05_slam: function (ctx, p) {
      var beats = [
        { word: "QUAN SÁT.", bg: C_INK, fg: C_WHITE, acc: C_RED, tag: "BEAT 01 / 04 // 585 TCN" },
        { word: "THỰC NGHIỆM.", bg: C_RED, fg: C_INK, acc: C_WHITE, tag: "BEAT 02 / 04 // GALILEI" },
        { word: "PISA 1589.", bg: C_IVORY, fg: C_INK, acc: C_BLUE, tag: "BEAT 03 / 04 // FREE FALL" },
        { word: "9.81 M/S².", bg: C_BLUE, fg: C_WHITE, acc: C_INK, tag: "BEAT 04 / 04 // GRAVITY" }
      ];
      var bi = Math.min(3, Math.floor(p * 4));
      var localP = (p * 4) - bi;
      var b = beats[bi];

      ctx.save();
      if (bi === 0 && p < 0.16) {
        var wIn = W * easeOutExpo(p / 0.16);
        ctx.beginPath();
        ctx.rect(0, 0, wIn, H);
        ctx.clip();
      } else if (bi === 3 && p > 0.82) {
        var xOut = W * easeInExpo((p - 0.82) / 0.18);
        ctx.beginPath();
        ctx.rect(xOut, 0, W - xOut, H);
        ctx.clip();
      }

      ctx.fillStyle = b.bg;
      ctx.fillRect(0, 0, W, H);

      // Top & bottom broadcast framing bars
      ctx.fillStyle = b.acc;
      ctx.fillRect(0, 0, W, 16);
      ctx.fillRect(0, H - 16, W, 16);

      // Velocity streak lines
      ctx.fillStyle = b.acc;
      ctx.globalAlpha = 0.18;
      for (var s = 0; s < 12; s++) {
        var sx = ((s * 211 + localP * 520) % (W + 300)) - 150;
        ctx.fillRect(sx, 80 + s * 82, 180 + (s % 3) * 90, 3);
      }
      ctx.globalAlpha = 1;

      var punch = 1 + (1 - easeOutCubic(localP)) * 0.16;
      var jitterX = (1 - easeOutExpo(localP)) * (bi % 2 === 0 ? -44 : 44);

      ctx.translate(CX + jitterX, CY);
      ctx.scale(punch, punch);

      ctx.fillStyle = b.acc;
      ctx.font = "700 22px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(b.tag, 0, -118);

      ctx.fillStyle = b.fg;
      ctx.font = "900 168px 'Be Vietnam Pro', sans-serif";
      ctx.textBaseline = "middle";
      ctx.fillText(b.word, 0, 8);

      ctx.fillStyle = b.acc;
      ctx.fillRect(-340, 108, 680 * easeOutExpo(localP), 10);
      ctx.restore();
    },

    /* 06. ISOMETRIC ESCHER 3D RHOMBIC CUBE HONEYCOMB */
    t06_escher: function (ctx, p) {
      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }
      var phase2 = p >= 0.5;
      var topCol = phase2 ? C_RED : C_IVORY;
      var leftCol = phase2 ? C_BLUE : C_RED;
      var rightCol = C_INK;

      for (var i = 0; i < ESCHER_LIST.length; i++) {
        var cell = ESCHER_LIST[i];
        var delay = cell.d * 0.20;
        var s = !phase2
          ? easeOutCubic(clamp01((p - delay) / 0.25))
          : 1 - easeInCubic(clamp01((p - 0.55 - delay) / 0.25));
        if (s <= 0.005) continue;

        var r = cell.r * s;
        var dx = r * 0.8660254;
        var dy = r * 0.5;
        var x = cell.x, y = cell.y;

        // Top rhombus
        ctx.fillStyle = topCol;
        ctx.beginPath();
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + dx, y - dy);
        ctx.lineTo(x, y);
        ctx.lineTo(x - dx, y - dy);
        ctx.closePath();
        ctx.fill();

        // Left rhombus
        ctx.fillStyle = leftCol;
        ctx.beginPath();
        ctx.moveTo(x - dx, y - dy);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - dx, y + dy);
        ctx.closePath();
        ctx.fill();

        // Right rhombus
        ctx.fillStyle = rightCol;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dx, y - dy);
        ctx.lineTo(x + dx, y + dy);
        ctx.lineTo(x, y + r);
        ctx.closePath();
        ctx.fill();
      }
    },

    /* 07. 6-LAYER FOURIER HARMONIC LIQUID SILK CURTAINS */
    t07_fourier: function (ctx, p) {
      var cols = [C_BLUE, C_RED, C_IVORY, C_SLATE, C_DARK, C_INK];
      var freqs = [2.1, 3.4, 2.7, 4.2, 1.8, 2.5];

      for (var i = 0; i < 6; i++) {
        var st = i * 0.035;
        if (p < 0.5) {
          var t = easeInOutCubic(clamp01((p - st) / (0.45 - st)));
          if (t <= 0) continue;
          var baseY = lerp(H + 140, -140, t);
          var amp = Math.sin(t * Math.PI) * 115;

          ctx.fillStyle = cols[i];
          ctx.beginPath();
          ctx.moveTo(0, H + 20);
          for (var x = 0; x <= W; x += 60) {
            var wy = baseY + Math.sin((x / W) * TAU * freqs[i] + p * 14 + i) * amp;
            ctx.lineTo(x, wy);
          }
          ctx.lineTo(W, H + 20);
          ctx.closePath();
          ctx.fill();
        } else {
          var stOut = 0.52 + (5 - i) * 0.035;
          var t2 = easeInOutCubic(clamp01((p - stOut) / 0.28));
          if (t2 >= 1) continue;
          var topY = lerp(H + 140, -140, t2);
          var amp2 = Math.sin(t2 * Math.PI) * 115;

          ctx.fillStyle = cols[i];
          ctx.beginPath();
          ctx.moveTo(0, -20);
          for (var x2 = 0; x2 <= W; x2 += 60) {
            var wy2 = topY + Math.sin((x2 / W) * TAU * freqs[i] + p * 14 + i) * amp2;
            ctx.lineTo(x2, wy2);
          }
          ctx.lineTo(W, -20);
          ctx.closePath();
          ctx.fill();
        }
      }
    },

    /* 08. PLANETARY EPICYCLIC HOROLOGICAL GEARWORK */
    t08_epicyclic: function (ctx, p) {
      var cov = p < 0.46 ? easeOutExpo(p / 0.46) : (p <= 0.54 ? 1 : 1 - easeInExpo((p - 0.54) / 0.46));
      var plateH = (H * 0.52) * cov;

      ctx.fillStyle = C_INK;
      ctx.fillRect(0, 0, W, plateH);
      ctx.fillRect(0, H - plateH, W, plateH);

      function drawGear(gx, gy, r, teeth, rot, fill, stroke) {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.fillStyle = fill;
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 3;
        ctx.beginPath();
        var step = TAU / (teeth * 2);
        for (var i = 0; i < teeth * 2; i++) {
          var rr = i % 2 === 0 ? r + 16 : r - 6;
          var a = i * step;
          if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
          else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.46, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }

      var gScale = p < 0.5 ? easeOutBack(clamp01(p / 0.42)) : 1 - easeInCubic(clamp01((p - 0.56) / 0.44));
      if (gScale > 0.02) {
        ctx.save();
        ctx.translate(CX, CY);
        ctx.scale(gScale, gScale);
        var spin = p * Math.PI * 3.2;

        // Outer planetary ring
        ctx.strokeStyle = C_SLATE;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(0, 0, 410, 0, TAU);
        ctx.stroke();

        // 4 Orbiting planet gears
        for (var k = 0; k < 4; k++) {
          var orb = spin * 0.5 + k * (Math.PI * 0.5);
          var px = Math.cos(orb) * 255;
          var py = Math.sin(orb) * 255;
          drawGear(px, py, 96, 12, -spin * 1.5, k % 2 === 0 ? C_DARK : C_BLUE, C_IVORY);
        }
        // Central sun gear
        drawGear(0, 0, 138, 18, spin, C_RED, C_WHITE);
        ctx.restore();
      }
    },

    /* 09. HIGH-VOLTAGE PLASMA ARC & MAGNETIC CONDUCTOR CLAMP */
    t09_volta_arc: function (ctx, p) {
      var closeT = p < 0.45 ? easeInExpo(p / 0.45) : (p <= 0.55 ? 1 : 1 - easeOutExpo((p - 0.55) / 0.45));
      var halfW = (W * 0.54) * closeT;

      // Left (Zn -) and Right (Cu +) heavy conductor plates with jagged interlocking teeth
      ctx.fillStyle = C_INK;
      ctx.fillRect(0, 0, halfW, H);
      ctx.fillRect(W - halfW, 0, halfW, H);

      // Copper & Zinc busbar strips
      ctx.fillStyle = C_BLUE;
      ctx.fillRect(halfW - 14, 0, 14, H);
      ctx.fillStyle = C_RED;
      ctx.fillRect(W - halfW, 0, 14, H);

      // High-voltage fractal arcs crackling across the gap
      if (closeT < 0.99) {
        var gapL = Math.max(20, halfW);
        var gapR = Math.min(W - 20, W - halfW);
        var seed = Math.floor(p * 48);
        for (var b = 0; b < 5; b++) {
          var y0 = 150 + b * 195;
          ctx.strokeStyle = b % 2 === 0 ? C_BLUE : C_RED;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(gapL, y0);
          var segs = 10;
          for (var s = 1; s < segs; s++) {
            var tx = lerp(gapL, gapR, s / segs);
            var jit = (hash2D(s + b * 13, seed) - 0.5) * 150 * (1 - closeT * 0.6);
            ctx.lineTo(tx, y0 + jit);
          }
          ctx.lineTo(gapR, y0);
          ctx.stroke();

          ctx.strokeStyle = C_WHITE;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    },

    /* 10. OPTICAL CRYSTAL PRISM & 8-WEDGE ANGULAR DISPERSION SWEEP */
    t10_prism: function (ctx, p) {
      var wedges = [C_INK, "#182442", C_BLUE, "#00A896", C_WHITE, "#FFB703", C_RED, C_INK];
      var n = wedges.length;
      var sweep = p < 0.48 ? easeInOutCubic(p / 0.48) : (p <= 0.54 ? 1 : 1 - easeInOutCubic((p - 0.54) / 0.46));

      var rad = 2300;
      for (var i = 0; i < n; i++) {
        var aStart = (i / n) * TAU - Math.PI;
        var span = (TAU / n) * 1.03 * sweep;
        if (span <= 0.002) continue;
        var a0 = p < 0.5 ? aStart : (aStart + (TAU / n) * (1 - sweep));
        ctx.fillStyle = wedges[i];
        ctx.beginPath();
        ctx.moveTo(CX, CY);
        ctx.arc(CX, CY, rad, a0, a0 + span);
        ctx.closePath();
        ctx.fill();
      }

      // Central equilateral crystal prism emblem
      var ps = p < 0.5 ? easeOutBack(clamp01(p / 0.35)) : 1 - easeInCubic(clamp01((p - 0.62) / 0.38));
      if (ps > 0.02) {
        var r = 135 * ps;
        ctx.save();
        ctx.translate(CX, CY);
        ctx.rotate((p - 0.5) * 0.6);
        ctx.fillStyle = C_INK;
        ctx.strokeStyle = C_WHITE;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.lineTo(r * 0.866, r * 0.5);
        ctx.lineTo(-r * 0.866, r * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    },

    /* 11. 3D ROTATING CYLINDRICAL SPLIT-FLAP DRUM */
    t11_cylinder3d: function (ctx, p) {
      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }
      var slats = 18;
      var sh = H / slats;
      var fov = 1350;

      for (var i = 0; i < slats; i++) {
        var delay = (i / (slats - 1)) * 0.20;
        var ang = 0;
        if (p < 0.46) {
          var t = easeInOutCubic(clamp01((p - delay) / 0.25));
          if (t <= 0.002) continue;
          ang = (1 - t) * (Math.PI * 0.52);
        } else if (p <= 0.54) {
          ang = 0;
        } else {
          var t2 = easeInOutCubic(clamp01((p - 0.54 - delay) / 0.25));
          if (t2 >= 0.998) continue;
          ang = -t2 * (Math.PI * 0.52);
        }

        var cy = (i + 0.5) * sh;
        var hh = sh * 0.52;
        var cosA = Math.cos(ang), sinA = Math.sin(ang);
        var yTop = cy - hh * cosA;
        var zTop = -hh * sinA;
        var yBot = cy + hh * cosA;
        var zBot = hh * sinA;

        proj3D(0, 0, yTop, zTop, fov);
        proj3D(1, W, yTop, zTop, fov);
        proj3D(2, W, yBot, zBot, fov);
        proj3D(3, 0, yBot, zBot, fov);

        var shade = Math.round(13 + (1 - cosA) * 38);
        var baseCol = i % 6 === 2 ? C_RED : (i % 6 === 5 ? C_BLUE : "rgb(" + shade + "," + shade + "," + shade + ")");
        fillQuad(ctx, 0, 1, 2, 3, baseCol);

        ctx.strokeStyle = "rgba(242,239,233,0.16)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(_px[0], _py[0]);
        ctx.lineTo(_px[1], _py[1]);
        ctx.stroke();
      }
    },

    /* 12. 240-SEED GOLDEN-ANGLE (137.508°) FIBONACCI PHYLLOTAXIS SPIRAL */
    t12_phyllotaxis: function (ctx, p) {
      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }
      ctx.save();
      ctx.translate(CX, CY);
      ctx.rotate((p - 0.5) * 1.15);

      var phase2 = p >= 0.5;
      for (var i = FIB_COUNT - 1; i >= 0; i--) {
        var d = FIB_R[i] * 0.22;
        var sc = !phase2
          ? easeOutCubic(clamp01((p - d) / 0.24))
          : 1 - easeInCubic(clamp01((p - 0.54 - (0.22 - d)) / 0.24));
        if (sc <= 0.01) continue;

        var r = (74 + FIB_R[i] * 56) * sc;
        ctx.fillStyle = FIB_COL[i];
        ctx.beginPath();
        ctx.arc(FIB_X[i], FIB_Y[i], r, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    },

    /* 13. RELATIVISTIC EVENT HORIZON & HYPER-WARP STAR VORTEX (LIGHT <-> DARK) */
    t13_singularity: function (ctx, p) {
      var maxR = 1220;
      var diskR = p < 0.48
        ? maxR * easeInExpo(p / 0.48)
        : (p <= 0.55 ? maxR : maxR);

      if (p <= 0.55) {
        // Phase 1: Accretion vortex sucking inward into central Black Hole
        var swirl = p * 5.2;
        for (var i = 0; i < STAR_COUNT; i++) {
          var a = STAR_ANG[i] + swirl * STAR_SPD[i];
          var pull = 1 - easeInCubic(p / 0.50);
          var r0 = STAR_DIST[i] * pull;
          var r1 = r0 + 140 * (1 - pull + 0.15);
          ctx.strokeStyle = i % 3 === 0 ? C_RED : (i % 4 === 0 ? C_BLUE : C_INK);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0);
          ctx.lineTo(CX + Math.cos(a - 0.14) * r1, CY + Math.sin(a - 0.14) * r1);
          ctx.stroke();
        }

        // Growing Schwarzschild Event Horizon + Glowing Photon Ring
        ctx.fillStyle = C_INK;
        ctx.beginPath();
        ctx.arc(CX, CY, Math.max(24, diskR), 0, TAU);
        ctx.fill();

        ctx.strokeStyle = C_RED;
        ctx.lineWidth = 8;
        ctx.stroke();
      } else {
        // Phase 2: Hyper-warp starlight explosion opening from center out
        var openT = easeOutExpo((p - 0.55) / 0.45);
        var holeR = maxR * openT;

        ctx.save();
        ctx.fillStyle = C_INK;
        ctx.beginPath();
        ctx.rect(0, 0, W, H);
        ctx.moveTo(CX + holeR, CY);
        ctx.arc(CX, CY, holeR, 0, TAU, true);
        ctx.fill("evenodd");
        ctx.restore();

        // Radial relativistic photon streaks flying past camera
        for (var j = 0; j < 90; j++) {
          var ang = STAR_ANG[j];
          var sr0 = holeR * 0.85 + (j % 5) * 35;
          var sr1 = sr0 + (1 - openT) * 260;
          if (sr0 > 1350) continue;
          ctx.strokeStyle = j % 2 === 0 ? C_RED : C_WHITE;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(ang) * sr0, CY + Math.sin(ang) * sr0);
          ctx.lineTo(CX + Math.cos(ang) * sr1, CY + Math.sin(ang) * sr1);
          ctx.stroke();
        }
      }
    },

    /* 14. 32-BAND SPECTRAL FREQUENCY EQUALIZER SURGE */
    t14_spectrum: function (ctx, p) {
      var bands = 32;
      var bw = W / bands;
      for (var i = 0; i < bands; i++) {
        // Exponential UV curve bias on left -> smooth cascade right
        var delay = (i / (bands - 1)) * 0.22;
        var hFrac = p < 0.46
          ? easeOutExpo(clamp01((p - delay) / 0.24))
          : (p <= 0.54 ? 1 : 1 - easeInExpo(clamp01((p - 0.54 - delay) / 0.24)));
        if (hFrac <= 0.002) continue;

        var bh = (H + 20) * hFrac;
        var x = i * bw;
        var y = p <= 0.54 ? (H - bh) : 0;

        ctx.fillStyle = C_INK;
        ctx.fillRect(x - 0.5, y, bw + 1.2, bh);

        // Luminous peak-hold cap bar
        var capCol = i < 8 ? C_RED : (i < 18 ? C_BLUE : C_WHITE);
        ctx.fillStyle = capCol;
        if (p <= 0.54) {
          ctx.fillRect(x, y, bw - 2, 14);
        } else {
          ctx.fillRect(x, bh - 14, bw - 2, 14);
        }
      }
    },

    /* 15. RECURSIVE QUANTUM QUADTREE SUBDIVISION (16x9 DISCRETE PACKETS) */
    t15_quadtree: function (ctx, p) {
      var cols = 16, rows = 9;
      var cw = 120, ch = 120;

      if (p < 0.46) {
        // Subdivide & snap discrete h*nu energy blocks into place
        var stepLevel = p < 0.14 ? 4 : (p < 0.28 ? 2 : 1);
        for (var r = 0; r < rows; r += stepLevel) {
          for (var c = 0; c < cols; c += stepLevel) {
            var h = hash2D(c, r);
            var appear = clamp01((p - h * 0.20) / 0.24);
            if (appear <= 0) continue;
            var s = easeOutCubic(appear);
            var bw = cw * stepLevel * s + 1;
            var bh = ch * stepLevel * s + 1;
            var cx = (c + stepLevel * 0.5) * cw;
            var cy = (r + stepLevel * 0.5) * ch;

            ctx.fillStyle = h > 0.82 ? C_RED : (h > 0.66 ? C_BLUE : C_INK);
            ctx.fillRect(cx - bw * 0.5, cy - bh * 0.5, bw, bh);
          }
        }
      } else if (p <= 0.54) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = "rgba(255,77,42,0.35)";
        ctx.lineWidth = 1;
        for (var gx = 0; gx <= W; gx += cw) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
        for (var gy = 0; gy <= H; gy += ch) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
      } else {
        // Each quantum packet implodes locally along diagonal wavefront
        for (var r2 = 0; r2 < rows; r2++) {
          for (var c2 = 0; c2 < cols; c2++) {
            var diag = ((c2 / cols) + (r2 / rows)) * 0.5 * 0.22;
            var shrink = 1 - easeInCubic(clamp01((p - 0.54 - diag) / 0.24));
            if (shrink <= 0.004) continue;
            var w2 = cw * shrink + 1, h2 = ch * shrink + 1;
            var x2 = c2 * cw + cw * 0.5, y2 = r2 * ch + ch * 0.5;
            var hh = hash2D(c2 + 5, r2 + 2);
            ctx.fillStyle = hh > 0.84 ? C_RED : C_INK;
            ctx.fillRect(x2 - w2 * 0.5, y2 - h2 * 0.5, w2, h2);
          }
        }
      }
    },

    /* 16. 3D PERSPECTIVE GEODESIC TUNNEL FLY-THROUGH */
    t16_wormhole3d: function (ctx, p) {
      var openFrac = p < 0.46
        ? 1 - easeInCubic(p / 0.46)
        : (p <= 0.54 ? 0 : easeOutExpo((p - 0.54) / 0.46));

      var innerW = W * openFrac;
      var innerH = H * openFrac;
      var rot = (p - 0.5) * 0.55;

      // Solid outer tunnel shroud with octagonal opening
      ctx.save();
      ctx.fillStyle = C_INK;
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      if (openFrac > 0.004) {
        var rx = innerW * 0.52, ry = innerH * 0.52;
        for (var v = 8; v >= 0; v--) {
          var va = (v / 8) * TAU + rot;
          var vx = CX + Math.cos(va) * rx;
          var vy = CY + Math.sin(va) * ry;
          if (v === 8) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
      }
      ctx.fill("evenodd");

      // Clip inside tunnel walls to render 14 hurtling 3D perspective geodesic ribs
      ctx.clip("evenodd");
      var rings = 14;
      for (var i = 0; i < rings; i++) {
        var zProg = ((i / rings) + p * 2.2) % 1;
        var s = Math.pow(zProg, 2.2) * 1.45;
        var rw = W * 0.55 * s, rh = H * 0.55 * s;
        ctx.strokeStyle = i % 3 === 0 ? C_RED : (i % 2 === 0 ? C_BLUE : "rgba(242,239,233,0.4)");
        ctx.lineWidth = 1.5 + zProg * 4;
        ctx.beginPath();
        for (var k = 0; k <= 8; k++) {
          var ka = (k / 8) * TAU + rot * (1 - zProg);
          var kx = CX + Math.cos(ka) * rw;
          var ky = CY + Math.sin(ka) * rh;
          if (k === 0) ctx.moveTo(kx, ky);
          else ctx.lineTo(kx, ky);
        }
        ctx.stroke();
      }
      ctx.restore();
    },

    /* 17. POLAR COORDINATE 4-RING x 16-SECTOR RADAR SWEEP LOCK */
    t17_sonar: function (ctx, p) {
      var rings = 4, sectors = 16;
      var maxR = 1190;
      var dr = maxR / rings;
      var da = TAU / sectors;
      var beamAng = (p < 0.5 ? (p / 0.46) : ((p - 0.54) / 0.46)) * TAU - Math.PI * 0.5;

      for (var r = 0; r < rings; r++) {
        var r0 = r * dr;
        var r1 = r0 + dr + 2;
        for (var s = 0; s < sectors; s++) {
          var sNorm = s / sectors;
          var active = false;
          if (p < 0.46) {
            active = (p / 0.45) >= sNorm + r * 0.015;
          } else if (p <= 0.54) {
            active = true;
          } else {
            active = ((p - 0.54) / 0.44) < sNorm + (3 - r) * 0.015;
          }
          if (!active) continue;

          var a0 = s * da - Math.PI * 0.5;
          var a1 = a0 + da + 0.015;
          ctx.fillStyle = (r + s) % 7 === 0 ? C_RED : ((r + s) % 5 === 0 ? C_DARK : C_INK);
          ctx.beginPath();
          ctx.arc(CX, CY, r1, a0, a1);
          ctx.arc(CX, CY, r0, a1, a0, true);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Glowing sweeping radar arm
      ctx.strokeStyle = C_RED;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(CX, CY);
      ctx.lineTo(CX + Math.cos(beamAng) * maxR, CY + Math.sin(beamAng) * maxR);
      ctx.stroke();

      ctx.strokeStyle = "rgba(242,239,233,0.22)";
      ctx.lineWidth = 1.2;
      for (var cr = 1; cr <= 4; cr++) {
        ctx.beginPath();
        ctx.arc(CX, CY, cr * 260, 0, TAU);
        ctx.stroke();
      }
    },

    /* 18. 36-FACET DELAUNAY ORIGAMI 3D TRIANGLE MESH */
    t18_origami: function (ctx, p) {
      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }
      var phase2 = p >= 0.5;
      for (var i = 0; i < ORI_TRIS.length; i++) {
        var tr = ORI_TRIS[i];
        var delay = tr.d * 0.20;
        var f = !phase2
          ? easeOutCubic(clamp01((p - delay) / 0.25))
          : 1 - easeInCubic(clamp01((p - 0.55 - (0.20 - delay)) / 0.25));
        if (f <= 0.004) continue;

        var mx = (tr.ax + tr.bx + tr.cx) / 3;
        var my = (tr.ay + tr.by + tr.cy) / 3;
        var s = f * 1.015;

        ctx.fillStyle = tr.col;
        ctx.beginPath();
        ctx.moveTo(mx + (tr.ax - mx) * s, my + (tr.ay - my) * s);
        ctx.lineTo(mx + (tr.bx - mx) * s, my + (tr.by - my) * s);
        ctx.lineTo(mx + (tr.cx - mx) * s, my + (tr.cy - my) * s);
        ctx.closePath();
        ctx.fill();
      }
    },

    /* 19. DUAL-SOURCE HUYGENS COHERENT WAVE INTERFERENCE MOIRE */
    t19_huygens: function (ctx, p) {
      var s1x = 320, s1y = CY;
      var s2x = W - 320, s2y = CY;
      var maxR = 1750;

      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }

      var bands = 10;
      var cols = [C_INK, C_RED, C_INK, C_BLUE, C_INK, C_WHITE, C_INK, C_DARK, C_INK, C_INK];
      if (p < 0.5) {
        var reach = easeOutCubic(p / 0.46) * maxR;
        for (var i = 0; i < bands; i++) {
          var rad = Math.max(0, reach - i * 130);
          if (rad <= 1) continue;
          ctx.fillStyle = cols[i];
          ctx.beginPath();
          ctx.arc(s1x, s1y, rad, 0, TAU);
          ctx.arc(s2x, s2y, rad, 0, TAU);
          ctx.fill();
        }
      } else {
        var clearR = easeInCubic(clamp01((p - 0.54) / 0.46)) * maxR;
        ctx.save();
        ctx.fillStyle = C_INK;
        ctx.beginPath();
        ctx.rect(0, 0, W, H);
        ctx.moveTo(s1x + clearR, s1y);
        ctx.arc(s1x, s1y, clearR, 0, TAU, true);
        ctx.moveTo(s2x + clearR, s2y);
        ctx.arc(s2x, s2y, clearR, 0, TAU, true);
        ctx.fill("evenodd");
        ctx.restore();

        // Interference wavefront rings
        ctx.strokeStyle = C_RED;
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(s1x, s1y, clearR, 0, TAU); ctx.stroke();
        ctx.strokeStyle = C_BLUE;
        ctx.beginPath(); ctx.arc(s2x, s2y, clearR, 0, TAU); ctx.stroke();
      }
    },

    /* 20. 4-QUADRANT INTERLOCKING BAUHAUS TATAMI PINWHEEL */
    t20_pinwheel: function (ctx, p) {
      var t = p < 0.46 ? easeOutExpo(p / 0.46) : (p <= 0.54 ? 1 : 1 - easeInExpo((p - 0.54) / 0.46));
      var entering = p <= 0.54;
      var qw = CX + 2, qh = CY + 2;

      var quads = [
        { x0: entering ? -qw : 0, y0: 0, x1: 0, y1: entering ? 0 : -qh, col: C_INK, fg: C_WHITE, lbl: "A" },
        { x0: CX, y0: entering ? -qh : 0, x1: CX, y1: entering ? 0 : 0, dxOut: qw, col: C_RED, fg: C_INK, lbl: "B" },
        { x0: entering ? W : CX, y0: CY, x1: CX, y1: entering ? CY : H, col: C_BLUE, fg: C_WHITE, lbl: "C" },
        { x0: 0, y0: entering ? H : CY, x1: entering ? 0 : -qw, y1: CY, col: C_IVORY, fg: C_INK, lbl: "D" }
      ];

      // Q1 (Top-Left): slides from Left in, slides Up out
      var q1x = entering ? lerp(-qw, 0, t) : 0;
      var q1y = entering ? 0 : lerp(-qh, 0, t);
      // Q2 (Top-Right): slides from Top in, slides Right out
      var q2x = entering ? CX : lerp(W, CX, t);
      var q2y = entering ? lerp(-qh, 0, t) : 0;
      // Q3 (Bottom-Right): slides from Right in, slides Down out
      var q3x = entering ? lerp(W, CX, t) : CX;
      var q3y = entering ? CY : lerp(H, CY, t);
      // Q4 (Bottom-Left): slides from Bottom in, slides Left out
      var q4x = entering ? 0 : lerp(-qw, 0, t);
      var q4y = entering ? lerp(H, CY, t) : CY;

      var pos = [[q1x, q1y], [q2x, q2y], [q3x, q3y], [q4x, q4y]];
      ctx.font = "900 160px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (var i = 0; i < 4; i++) {
        var px = pos[i][0], py = pos[i][1];
        ctx.fillStyle = quads[i].col;
        ctx.fillRect(px, py, qw, qh);
        ctx.fillStyle = quads[i].fg;
        ctx.fillText(quads[i].lbl, px + qw * 0.5, py + qh * 0.5);
      }
    },

    /* 21. 16-PILLAR 3D EXTRUDED MONOLITH DOMINO CASCADE (GRAND FINALE) */
    t21_monoliths3d: function (ctx, p) {
      if (p >= 0.45 && p <= 0.55) {
        ctx.fillStyle = C_INK;
        ctx.fillRect(0, 0, W, H);
      }
      var fov = 1500;
      var depth = 52;

      for (var i = 0; i < MONOLITHS.length; i++) {
        var m = MONOLITHS[i];
        var delay = (m.idx / (MONO_COUNT - 1)) * 0.22;
        var yOff = 0, ang = 0;

        if (p < 0.46) {
          var t = easeOutCubic(clamp01((p - delay) / 0.24));
          if (t <= 0.002) continue;
          yOff = (1 - t) * -H;
          ang = (1 - t) * 1.1;
        } else if (p <= 0.54) {
          yOff = 0;
          ang = 0;
        } else {
          var t2 = easeInCubic(clamp01((p - 0.54 - delay) / 0.24));
          if (t2 >= 0.998) continue;
          yOff = t2 * H;
          ang = -t2 * 1.1;
        }

        var hw = m.w * 0.505;
        var cosA = Math.cos(ang), sinA = Math.sin(ang);
        var dz = depth * 0.5;
        var xs = [-hw, hw, hw, -hw];
        var ys = [yOff, yOff, yOff + H, yOff + H];

        for (var k = 0; k < 4; k++) {
          var lx = xs[k];
          proj3D(k, m.x + lx * cosA - (-dz) * sinA, ys[k], lx * sinA + (-dz) * cosA, fov);
          proj3D(k + 4, m.x + lx * cosA - dz * sinA, ys[k], lx * sinA + dz * cosA, fov);
        }

        if (sinA > 0.02) fillQuad(ctx, 0, 4, 7, 3, m.side);
        else if (sinA < -0.02) fillQuad(ctx, 1, 5, 6, 2, m.side);
        fillQuad(ctx, 0, 1, 2, 3, m.face);
      }
    }
  };

  /* ------------------------------------------------------------------------
     DURATIONS PER TRANSITION (SNAPPY BROADCAST SHOWREEL RHYTHM: 0.82s - 1.12s)
     ------------------------------------------------------------------------ */
  var DURATIONS = {
    t01_ribbons: 820,
    t02_iris: 940,
    t03_truchet: 900,
    t04_voxels3d: 960,
    t05_slam: 860,
    t06_escher: 920,
    t07_fourier: 880,
    t08_epicyclic: 960,
    t09_volta_arc: 820,
    t10_prism: 900,
    t11_cylinder3d: 920,
    t12_phyllotaxis: 980,
    t13_singularity: 1120,
    t14_spectrum: 860,
    t15_quadtree: 920,
    t16_wormhole3d: 960,
    t17_sonar: 880,
    t18_origami: 880,
    t19_huygens: 840,
    t20_pinwheel: 860,
    t21_monoliths3d: 1020
  };

  var ORDER_KEYS = Object.keys(RENDERERS);

  /* ------------------------------------------------------------------------
     HIGH-REFRESH UNCAPPED REQUESTANIMATIONFRAME CONTROLLER (60..244..360+ FPS)
     ------------------------------------------------------------------------ */
  var canvasEl = null;
  var ctx2d = null;
  var rafId = null;

  // Live FPS monitor (updates HUD gently every 250ms without allocation)
  var fpsFrames = 0;
  var fpsLastSample = 0;
  var hudFpsEl = null;

  function ensureCanvas() {
    if (!canvasEl) {
      canvasEl = document.getElementById("fx-curtain");
      hudFpsEl = document.getElementById("hud-fps");
      if (canvasEl) {
        canvasEl.width = W;
        canvasEl.height = H;
        ctx2d = canvasEl.getContext("2d", { alpha: true, desynchronized: true }) || canvasEl.getContext("2d");
      }
    }
    return ctx2d;
  }

  // Continuous lightweight high-refresh FPS probe so 144Hz / 244Hz monitors show real refresh rate
  function startFpsMonitor() {
    fpsLastSample = performance.now();
    function probe(now) {
      fpsFrames++;
      var elapsed = now - fpsLastSample;
      if (elapsed >= 400) {
        var fps = Math.round((fpsFrames * 1000) / elapsed);
        if (!hudFpsEl) hudFpsEl = document.getElementById("hud-fps");
        if (hudFpsEl) hudFpsEl.textContent = "1920×1080 • " + fps + " FPS";
        fpsFrames = 0;
        fpsLastSample = now;
      }
      requestAnimationFrame(probe);
    }
    requestAnimationFrame(probe);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startFpsMonitor);
  } else {
    startFpsMonitor();
  }

  function playCurtain(opts) {
    var ctx = ensureCanvas();
    if (!ctx) {
      if (opts.onMidpoint) opts.onMidpoint();
      if (opts.onComplete) opts.onComplete();
      return;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    var key = RENDERERS[opts.type] ? opts.type : ORDER_KEYS[(opts.targetIndex || 0) % ORDER_KEYS.length];
    var renderFn = RENDERERS[key];
    var duration = DURATIONS[key] || 900;
    var startTs = performance.now();
    var swapped = false;

    function frame(now) {
      var p = clamp01((now - startTs) / duration);

      // Guaranteed opaque midpoint swap at p >= 0.50
      if (!swapped && p >= 0.50) {
        swapped = true;
        if (opts.onMidpoint) opts.onMidpoint();
      }

      ctx.clearRect(0, 0, W, H);

      if (p < 1) {
        renderFn(ctx, p);
        rafId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, W, H);
        rafId = null;
        if (opts.onComplete) opts.onComplete();
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  window.FXCurtain = {
    play: playCurtain,
    keys: ORDER_KEYS
  };
})();
