/* ==========================================================================
   STUDY.JS — BIÊN NIÊN SỬ VẬT LÍ HỌC (SCROLL-DRIVEN OBYS MORPH ENGINE)
   - Lenis Smooth Scroll + GSAP ScrollTrigger Scrubbing
   - Hero Type Parting + Chamfer-to-Rectangle Polygon Morph
   - Pinned Astrolabe 24-Vertex Shape Morph (Circle -> Triangle -> Octagon)
   - Pinned Horizontal Scientist Filmstrip Reel
   - Polarity Inversion (Light -> Dark) + 3 Interactive Labs + 4-Q Self-Test
   ========================================================================== */

(function () {
  "use strict";

  var scrollPctEl = document.getElementById("scroll-pct");
  var scrollBarEl = document.getElementById("scroll-bar");
  var scrollNorm = 0;
  var scrollVel = 0;
  var lastScrollY = window.scrollY || 0;
  var mouseX = window.innerWidth * 0.7;
  var mouseY = window.innerHeight * 0.5;

  window.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  /* ------------------------------------------------------------------------
     1. LENIS SMOOTH SCROLL + SCROLL TELEMETRY & POLARITY INVERSION
     ------------------------------------------------------------------------ */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.18,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
    if (window.gsap && window.gsap.ticker) {
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function rafLenis(time) {
        lenis.raf(time);
        requestAnimationFrame(rafLenis);
      }
      requestAnimationFrame(rafLenis);
    }
  }

  // Smooth anchor scrolling for top nav links
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -54 });
      }
    });
  });

  var modernSec = document.getElementById("sec-modern");

  function updateScrollTelemetry() {
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var y = window.scrollY || window.pageYOffset || 0;
    scrollVel = y - lastScrollY;
    lastScrollY = y;
    scrollNorm = Math.max(0, Math.min(1, y / docH));

    var pct = Math.round(scrollNorm * 100);
    if (scrollPctEl) {
      scrollPctEl.textContent = (pct < 10 ? "00" + pct : (pct < 100 ? "0" + pct : "100")) + "%";
    }
    if (scrollBarEl) {
      scrollBarEl.style.width = (scrollNorm * 100).toFixed(2) + "%";
    }

    if (modernSec) {
      var rect = modernSec.getBoundingClientRect();
      var shouldBeDark = rect.top < window.innerHeight * 0.50;
      var curTheme = document.documentElement.getAttribute("data-theme");
      var nextTheme = shouldBeDark ? "dark" : "light";
      if (curTheme !== nextTheme) {
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
    }
  }

  window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
  window.addEventListener("resize", updateScrollTelemetry);
  updateScrollTelemetry();

  /* ------------------------------------------------------------------------
     2. 24-VERTEX POLYGON INTERPOLATOR FOR SCROLL-SCRUBBED SHAPE MORPHING
     ------------------------------------------------------------------------ */
  var N_VERTS = 24;
  function makeCircleVerts() {
    var pts = [];
    for (var i = 0; i < N_VERTS; i++) {
      var a = (i / N_VERTS) * Math.PI * 2 - Math.PI * 0.5;
      pts.push([50 + 48 * Math.cos(a), 50 + 48 * Math.sin(a)]);
    }
    return pts;
  }

  function samplePolygon(corners) {
    var pts = [];
    var segs = corners.length;
    for (var i = 0; i < N_VERTS; i++) {
      var f = (i / N_VERTS) * segs;
      var idx = Math.floor(f) % segs;
      var next = (idx + 1) % segs;
      var t = f - Math.floor(f);
      pts.push([
        corners[idx][0] + (corners[next][0] - corners[idx][0]) * t,
        corners[idx][1] + (corners[next][1] - corners[idx][1]) * t
      ]);
    }
    return pts;
  }

  var SHAPE_CIRCLE = makeCircleVerts();
  var SHAPE_TRIANGLE = samplePolygon([[50, 4], [96, 88], [4, 88]]);
  var SHAPE_OCTAGON = samplePolygon([[22, 4], [78, 4], [96, 22], [96, 78], [78, 96], [22, 96], [4, 78], [4, 22]]);
  var SHAPES = [SHAPE_CIRCLE, SHAPE_TRIANGLE, SHAPE_OCTAGON];

  function interpShape(a, b, t) {
    var parts = [];
    for (var i = 0; i < N_VERTS; i++) {
      var x = a[i][0] + (b[i][0] - a[i][0]) * t;
      var y = a[i][1] + (b[i][1] - a[i][1]) * t;
      parts.push(x.toFixed(2) + "% " + y.toFixed(2) + "%");
    }
    return "polygon(" + parts.join(", ") + ")";
  }

  /* ------------------------------------------------------------------------
     3. GSAP SCROLLTRIGGER CHOREOGRAPHY (HERO MORPH, ASTROLABE PIN, HORIZONTAL REEL)
     ------------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // A. Hero Monumental Type Parting + Chamfer-to-Rectangle Aperture Morph
    gsap.to(".hw-left", {
      xPercent: -14,
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.4 }
    });
    gsap.to(".hw-right", {
      xPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.4 }
    });
    gsap.fromTo("#hero-morph-frame",
      { clipPath: "polygon(0% 0%, 88% 0%, 100% 14%, 100% 100%, 12% 100%, 0% 86%)" },
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%)",
        ease: "none",
        scrollTrigger: { trigger: ".hero-section", start: "top top", end: "65% top", scrub: 0.35 }
      }
    );
    gsap.fromTo("#hero-parallax-img",
      { yPercent: -10, scale: 1.08 },
      {
        yPercent: 6,
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 0.4 }
      }
    );

    // B. Pinned Section 01: Astrolabe Dial & 3-Era Shape Morph
    var morphBox = document.getElementById("morph-aperture-box");
    var ring = document.getElementById("astrolabe-ring");
    var pill = document.getElementById("morph-era-pill");
    var shapeTag = document.getElementById("morph-shape-tag");
    var eraCards = document.querySelectorAll(".morph-era-card");
    var morphImgs = [
      document.getElementById("morph-img-1"),
      document.getElementById("morph-img-2"),
      document.getElementById("morph-img-3")
    ];
    var ERA_LABELS = [
      ["585 TCN – TK XVI", "HÌNH THÁI 01: VÒNG TRÒN SUY LUẬN"],
      ["TK XVII – TK XIX", "HÌNH THÁI 02: LĂNG KÍNH THỰC NGHIỆM"],
      ["CUỐI TK XIX – NAY", "HÌNH THÁI 03: BÁT GIÁC LƯỢNG TỬ"]
    ];

    if (morphBox) {
      morphBox.style.clipPath = interpShape(SHAPE_CIRCLE, SHAPE_CIRCLE, 0);

      ScrollTrigger.create({
        trigger: "#sec-morph",
        start: "top 52px",
        end: "+=1400",
        pin: true,
        scrub: 0.45,
        onUpdate: function (self) {
          var p = self.progress; // 0..1
          if (ring) {
            ring.style.transform = "rotate(" + (p * 360).toFixed(1) + "deg)";
          }

          var seg = p < 0.5 ? 0 : 1;
          var localT = seg === 0 ? p * 2 : (p - 0.5) * 2;
          morphBox.style.clipPath = interpShape(SHAPES[seg], SHAPES[seg + 1], localT);

          var activeIdx = p < 0.34 ? 0 : (p < 0.68 ? 1 : 2);
          eraCards.forEach(function (c, idx) {
            c.classList.toggle("is-active", idx === activeIdx);
          });
          morphImgs.forEach(function (im, idx) {
            if (im) im.classList.toggle("is-visible", idx === activeIdx);
          });
          if (pill) pill.textContent = ERA_LABELS[activeIdx][0];
          if (shapeTag) shapeTag.textContent = ERA_LABELS[activeIdx][1];
        }
      });
    }

    // C. Pinned Section 03: Horizontal Scientist Filmstrip Reel
    var pinWrapper = document.getElementById("gallery-pin-wrapper");
    var reelViewport = document.getElementById("reel-viewport");
    var reelTrack = document.getElementById("reel-track");

    if (pinWrapper && reelViewport && reelTrack) {
      gsap.to(reelTrack, {
        x: function () {
          return -Math.max(0, reelTrack.scrollWidth - reelViewport.clientWidth + 60);
        },
        ease: "none",
        scrollTrigger: {
          trigger: pinWrapper,
          start: "top 52px",
          end: function () {
            return "+=" + Math.max(600, reelTrack.scrollWidth - reelViewport.clientWidth + 240);
          },
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
    }

    // D. Reveal-Up Cards in Modern Section
    document.querySelectorAll(".reveal-up").forEach(function (card) {
      gsap.fromTo(card,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true }
        }
      );
    });
  }

  /* ------------------------------------------------------------------------
     4. LIVING BACKGROUND INSTRUMENT CANVAS (ASTROLABE -> EM WAVE -> SPACETIME)
     ------------------------------------------------------------------------ */
  (function initChronicleCanvas() {
    var cv = document.getElementById("chronicle-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var w = 0, h = 0;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    var smoothVel = 0;
    function loop(now) {
      smoothVel += (scrollVel - smoothVel) * 0.1;
      scrollVel *= 0.9;
      ctx.clearRect(0, 0, w, h);

      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var lineCol = dark ? "rgba(242,239,233,0.14)" : "rgba(18,18,18,0.10)";
      var accCol = dark ? "rgba(255,77,42,0.42)" : "rgba(230,59,46,0.32)";

      if (scrollNorm < 0.38) {
        var cx = w * 0.84, cy = h * 0.46;
        var r = Math.min(w, h) * 0.30;
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx.stroke();

        var ang = scrollNorm * Math.PI * 8 + now * 0.0004;
        ctx.strokeStyle = accCol;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        ctx.stroke();
      } else if (scrollNorm < 0.68) {
        ctx.strokeStyle = accCol;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (var x = 0; x <= w; x += 18) {
          var y = h * 0.5 + Math.sin(x * 0.012 - scrollNorm * 35 - now * 0.002) * (60 + Math.min(48, Math.abs(smoothVel) * 1.4));
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        var cols = 16, rows = 10;
        var sx = w / cols, sy = h / rows;
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 1;
        for (var r2 = 1; r2 < rows; r2++) {
          ctx.beginPath();
          for (var c2 = 0; c2 <= cols; c2++) {
            var gx = c2 * sx, gy = r2 * sy;
            var dx = mouseX - gx, dy = mouseY - gy;
            var d = Math.sqrt(dx * dx + dy * dy + 2800);
            var pull = Math.min(36, 2600 / d);
            var wx = gx + (dx / d) * pull, wy = gy + (dy / d) * pull;
            if (c2 === 0) ctx.moveTo(wx, wy);
            else ctx.lineTo(wx, wy);
          }
          ctx.stroke();
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();

  /* ------------------------------------------------------------------------
     5. TRẠM TƯƠNG TÁC 01: THÍ NGHIỆM THÁP PISA & KIỂM CHỨNG GIẢ THUYẾT
     ------------------------------------------------------------------------ */
  (function initPisaStation() {
    var cv = document.getElementById("pisa-lab-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var massSlider = document.getElementById("mass-slider");
    var massReadout = document.getElementById("mass-readout");
    var btnVac = document.getElementById("env-vacuum");
    var btnAir = document.getElementById("env-air");
    var btnRun = document.getElementById("btn-run-pisa");
    var btnReset = document.getElementById("btn-reset-pisa");
    var feedback = document.getElementById("pisa-feedback");
    var timerEl = document.getElementById("pisa-timer");

    var isVacuum = true;
    var massKg = 15;
    var ballY = 58, featherY = 58;
    var running = false;
    var raf = null;

    function drawStage(tSec, done) {
      var W = cv.width, H = cv.height;
      var groundY = H - 42;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#EAE4D7";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(18,18,18,0.10)";
      for (var y = 58; y <= groundY; y += 56) {
        ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(W - 30, y); ctx.stroke();
      }

      ctx.save();
      ctx.translate(125, groundY);
      ctx.rotate(4 * Math.PI / 180);
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-42, -335, 84, 335);
      for (var f = 1; f <= 6; f++) {
        ctx.beginPath(); ctx.moveTo(-44, -f * 54); ctx.lineTo(44, -f * 54); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(20, groundY); ctx.lineTo(W - 20, groundY); ctx.stroke();

      ctx.fillStyle = isVacuum ? "#E63B2E" : "#121212";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText(isVacuum ? "CHẾ ĐỘ: BUỒNG CHÂN KHÔNG (0 Pa)" : "CHẾ ĐỘ: CÓ KHÔNG KHÍ (1 atm)", 220, 30);

      ctx.fillStyle = "#121212";
      ctx.beginPath(); ctx.arc(310, ballY, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F2EFE9";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(massKg + "kg", 310, ballY + 3);

      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230,59,46,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(455, featherY, 18, 7, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#121212";
      ctx.fillText("CẦU SẮT", 284, groundY + 22);
      ctx.fillStyle = "#E63B2E";
      ctx.fillText("LÔNG VŨ (0.01kg)", 405, groundY + 22);

      if (timerEl) timerEl.textContent = "t = " + tSec.toFixed(2) + " s" + (done ? " (HOÀN TẤT)" : "");
    }

    drawStage(0, false);

    massSlider.addEventListener("input", function () {
      massKg = parseInt(massSlider.value, 10) || 15;
      massReadout.textContent = massKg + " kg";
      if (!running) drawStage(0, false);
    });

    function setEnv(vac) {
      isVacuum = vac;
      btnVac.classList.toggle("is-selected", vac);
      btnAir.classList.toggle("is-selected", !vac);
      if (!running) drawStage(0, false);
    }
    btnVac.addEventListener("click", function () { setEnv(true); });
    btnAir.addEventListener("click", function () { setEnv(false); });

    btnRun.addEventListener("click", function () {
      var chosen = document.querySelector('input[name="pisa-predict"]:checked');
      if (!chosen) {
        feedback.className = "feedback-panel is-warn";
        feedback.innerHTML = "<strong>Chưa chọn giả thuyết (Trạng thái trống):</strong> Hãy tích chọn 1 trong 3 dự đoán ở Bước 1 trước khi thả vật để đối chiếu phương pháp thực nghiệm!";
        return;
      }

      if (raf) cancelAnimationFrame(raf);
      running = true;
      var groundY = cv.height - 59;
      var startY = 58;
      var distPx = groundY - startY;
      var tRealMax = 3.38;
      var animDur = 1.65;
      var t0 = performance.now();

      function step(now) {
        var frac = Math.min(1, (now - t0) / (animDur * 1000));
        var simT = frac * tRealMax;
        var ballProg = Math.min(1, frac * frac);
        var featherProg = isVacuum ? ballProg : Math.min(1, frac * 0.52);

        ballY = startY + distPx * ballProg;
        featherY = startY + distPx * featherProg;

        var finished = isVacuum ? (ballProg >= 1) : (frac >= 1);
        drawStage(simT, finished);

        if (!finished) {
          raf = requestAnimationFrame(step);
        } else {
          if (!isVacuum) {
            featherY = groundY;
            drawStage(5.85, true);
          }
          running = false;
          var val = chosen.value;
          if (val === "equal") {
            feedback.className = "feedback-panel is-ok";
            feedback.innerHTML = "<strong>Chính xác!</strong> Trong chân không (không còn sức cản không khí), dù quả cầu nặng <strong>" + massKg + " kg</strong> hay nhẹ đến đâu, gia tốc <code>a = F/m = (m·g)/m = g ≈ 9.81 m/s²</code> luôn như nhau — cả hai chạm đất đồng thời ở <strong>t ≈ 3.38 s</strong>!";
          } else {
            feedback.className = "feedback-panel is-warn";
            feedback.innerHTML = "<strong>Dự đoán chưa khớp thực nghiệm — Hãy tự kiểm chứng lại:</strong> Bạn dự đoán hai vật rơi lệch nhau, nhưng trên buồng chân không cả quả cầu <strong>" + massKg + " kg</strong> lẫn lông vũ đều chạm đất cùng lúc (3.38 s)! Lí do: vật nặng chịu lực hút lớn hơn nhưng cũng có quán tính <code>m</code> lớn hơn tương ứng, nên gia tốc <code>g</code> bằng nhau.";
          }
        }
      }
      raf = requestAnimationFrame(step);
    });

    btnReset.addEventListener("click", function () {
      if (raf) cancelAnimationFrame(raf);
      running = false;
      ballY = 58;
      featherY = 58;
      var checked = document.querySelector('input[name="pisa-predict"]:checked');
      if (checked) checked.checked = false;
      setEnv(true);
      drawStage(0, false);
      feedback.className = "feedback-panel";
      feedback.innerHTML = "Đã đặt lại buồng thí nghiệm. Hãy chọn giả thuyết và thử nghiệm lại.";
    });
  })();

  /* ------------------------------------------------------------------------
     6. TRẠM TƯƠNG TÁC 02: ĐĨA FARADAY & KIỂM TRA BIẾN THIÊN TỪ THÔNG
     ------------------------------------------------------------------------ */
  (function initFaradayStation() {
    var cv = document.getElementById("faraday-study-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var rpmSlider = document.getElementById("rpm-slider");
    var turnsSlider = document.getElementById("turns-slider");
    var rpmReadout = document.getElementById("rpm-readout");
    var fluxReadout = document.getElementById("flux-readout");
    var emfReadout = document.getElementById("faraday-emf-readout");
    var inputEl = document.getElementById("faraday-input");
    var btnCheck = document.getElementById("btn-check-faraday");
    var fb = document.getElementById("faraday-feedback");

    var rpm = 120;
    var bField = 0.8;
    var angle = 0;

    function updateLabels() {
      rpm = parseInt(rpmSlider.value, 10) || 0;
      bField = (parseInt(turnsSlider.value, 10) || 0) / 10;
      rpmReadout.textContent = rpm + " RPM";
      fluxReadout.textContent = bField.toFixed(1) + " T";
      var emf = (rpm * bField * 0.2).toFixed(1);
      emfReadout.textContent = "e = +" + emf + " mV";
    }

    rpmSlider.addEventListener("input", updateLabels);
    turnsSlider.addEventListener("input", updateLabels);
    updateLabels();

    function drawDisk() {
      var W = cv.width, H = cv.height;
      ctx.fillStyle = "#EAE4D7";
      ctx.fillRect(0, 0, W, H);

      angle += (rpm / 300) * 0.14;
      var emf = rpm * bField * 0.2;

      var dx = 195, dy = 180, r = 115;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(angle);
      ctx.fillStyle = "rgba(212, 130, 70, 0.30)";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230,59,46,0.12)";
      ctx.fillRect(dx + 35, dy - 55, 92, 110);
      ctx.strokeRect(dx + 35, dy - 55, 92, 110);
      ctx.fillStyle = "#E63B2E";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("NAM CHÂM B = " + bField.toFixed(1) + "T", dx + 22, dy - 64);

      var gx = 465, gy = 180, gr = 68;
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx, dy); ctx.lineTo(dx, 44); ctx.lineTo(gx, 44); ctx.lineTo(gx, gy - gr);
      ctx.moveTo(dx + r, dy); ctx.lineTo(dx + r, 316); ctx.lineTo(gx, 316); ctx.lineTo(gx, gy + gr);
      ctx.stroke();

      ctx.fillStyle = "#F2EFE9";
      ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#121212";
      ctx.textAlign = "center";
      ctx.fillText("ĐIỆN KẾ G", gx, gy + 28);

      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(Math.min(1.1, emf / 45));
      ctx.strokeStyle = "#E63B2E";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -gr + 12); ctx.stroke();
      ctx.restore();
      ctx.textAlign = "left";

      requestAnimationFrame(drawDisk);
    }
    requestAnimationFrame(drawDisk);

    btnCheck.addEventListener("click", function () {
      var raw = (inputEl.value || "").trim();
      if (!raw) {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Ô trả lời đang trống:</strong> Hãy nhập một giá trị số (mV) trước khi bấm [KIỂM TRA].";
        return;
      }
      var num = parseFloat(raw.replace(",", "."));
      if (isNaN(num)) {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Định dạng chưa hợp lệ:</strong> Hãy nhập con số cụ thể (ví dụ: <code>0</code>).";
        return;
      }
      if (Math.abs(num) < 1e-6) {
        rpmSlider.value = "0";
        updateLabels();
        fb.className = "feedback-panel is-ok";
        fb.innerHTML = "<strong>Chính xác (e = 0 mV)!</strong> Dù từ trường nam châm <code>B</code> mạnh đến đâu, nếu đĩa đứng yên (<code>ω = 0</code>) thì từ thông gửi qua mạch không biến thiên (<code>ΔΦ/Δt = 0</code>), nên không sinh ra dòng điện cảm ứng!";
      } else {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Chưa chính xác:</strong> Bạn thử kéo thanh trượt <code>ω</code> về <code>0 RPM</code> ngay trên mô phỏng để quan sát kim điện kế G! Dòng điện cảm ứng chỉ sinh ra khi có sự <em>biến thiên</em> từ thông.";
      }
    });
  })();

  /* ------------------------------------------------------------------------
     7. TRẠM TƯƠNG TÁC 03: BỨC XẠ VẬT ĐEN TUYỆT ĐỐI (CỔ ĐIỂN vs PLANCK 1900)
     ------------------------------------------------------------------------ */
  (function initPlanckStation() {
    var cv = document.getElementById("planck-study-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var slider = document.getElementById("temp-slider");
    var tempOut = document.getElementById("temp-readout");
    var peakOut = document.getElementById("wien-peak");

    function renderCurve() {
      var T = parseInt(slider.value, 10) || 5000;
      tempOut.textContent = T + " K";
      var lambdaMax = Math.round(2898000 / T);
      peakOut.textContent = "λ_max ≈ " + lambdaMax + " nm";

      var W = cv.width, H = cv.height;
      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, W, H);

      var ox = 56, oy = H - 44, gw = W - 84, gh = H - 76;

      ctx.fillStyle = "rgba(255,77,42,0.14)";
      ctx.fillRect(ox, 28, gw * 0.25, oy - 28);
      ctx.fillStyle = "#FF4D2A";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("VÙNG TỬ NGOẠI (UV)", ox + 8, 48);

      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox, 24); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy);
      ctx.stroke();

      ctx.save();
      ctx.beginPath(); ctx.rect(ox, 24, gw, oy - 24); ctx.clip();
      ctx.strokeStyle = "#FF4D2A";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      var tScale = T / 5000;
      for (var i = 4; i <= 200; i++) {
        var lam = (i / 200) * 2400;
        var uClass = (tScale * 1.1e11) / Math.pow(lam, 3.6);
        var px = ox + (i / 200) * gw;
        var py = oy - Math.min(gh + 40, uClass * gh);
        if (i === 4) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      var c2 = 1.4388e7;
      var normPeak = 1 / (Math.pow(580, 5) * (Math.exp(c2 / (580 * 5500)) - 1));
      for (var j = 4; j <= 200; j++) {
        var lamP = (j / 200) * 2400;
        var denom = Math.pow(lamP, 5) * (Math.exp(c2 / (lamP * T)) - 1);
        var val = (1 / denom) / normPeak;
        var qx = ox + (j / 200) * gw;
        var qy = oy - Math.min(gh * 0.94, val * gh * 0.55);
        if (j === 4) ctx.moveTo(qx, qy);
        else ctx.lineTo(qx, qy);
      }
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "rgba(242,239,233,0.75)";
      ctx.fillText("--- CỔ ĐIỂN MAXWELL (PHÂN KÌ → ∞)", ox + gw * 0.34, 48);
      ctx.fillStyle = "#F2EFE9";
      ctx.fillText("─── LƯỢNG TỬ PLANCK 1900 (KHỚP THỰC NGHIỆM)", ox + gw * 0.34, 68);
      ctx.fillText("BƯỚC SÓNG λ (100 nm → 2400 nm)", ox + gw * 0.32, H - 14);
    }

    slider.addEventListener("input", renderCurve);
    renderCurve();
  })();

  /* ------------------------------------------------------------------------
     8. PHIẾU TỰ KIỂM TRA 04 CÂU (XỬ LÝ TRỐNG / SAI CÓ GỢI Ý TỰ SỬA / ĐẶT LẠI)
     ------------------------------------------------------------------------ */
  (function initSelfTest() {
    var form = document.getElementById("self-test-form");
    var btnGrade = document.getElementById("btn-grade-test");
    var btnReset = document.getElementById("btn-reset-test");
    var summary = document.getElementById("test-summary");
    if (!form) return;

    var cards = form.querySelectorAll(".test-card");

    btnGrade.addEventListener("click", function () {
      var unanswered = [];
      var correctCount = 0;

      cards.forEach(function (card, idx) {
        var qName = card.getAttribute("data-q");
        var ans = card.getAttribute("data-ans");
        var hint = card.getAttribute("data-hint");
        var msg = card.querySelector(".test-msg");
        var picked = form.querySelector('input[name="' + qName + '"]:checked');

        card.classList.remove("is-correct", "is-wrong");

        if (!picked) {
          unanswered.push(idx + 1);
          card.classList.add("is-wrong");
          msg.style.color = "#E67700";
          msg.textContent = "Bạn chưa chọn đáp án cho câu này — hãy chọn 1 phương án trước khi nộp!";
        } else if (picked.value === ans) {
          correctCount++;
          card.classList.add("is-correct");
          msg.style.color = "#2F9E44";
          msg.textContent = "Chính xác! Kiến thức hoàn toàn khớp tài liệu giáo khoa.";
        } else {
          card.classList.add("is-wrong");
          msg.style.color = "#FF4D2A";
          msg.textContent = "Chưa chính xác. " + hint;
        }
      });

      if (unanswered.length > 0) {
        summary.textContent = "Còn " + unanswered.length + " câu bỏ trống (Câu " + unanswered.join(", ") + "). Các lựa chọn đã tích của bạn vẫn được giữ nguyên — hãy hoàn thành nốt rồi bấm chấm điểm lại!";
      } else {
        summary.textContent = "KẾT QUẢ: ĐẠT " + correctCount + " / " + cards.length + " CÂU ĐÚNG (" + Math.round((correctCount / cards.length) * 100) + "%). " +
          (correctCount === cards.length
            ? "Xuất sắc! Bạn đã nắm vững cả 3 mục tiêu học tập (MT1, MT2, MT3)."
            : "Hãy đọc gợi ý tự sửa màu cam dưới câu chưa đúng để chọn lại và bấm chấm điểm lần nữa!");
      }
    });

    btnReset.addEventListener("click", function () {
      form.reset();
      cards.forEach(function (card) {
        card.classList.remove("is-correct", "is-wrong");
        var msg = card.querySelector(".test-msg");
        if (msg) msg.textContent = "";
      });
      summary.textContent = "Đã đặt lại phiếu tự kiểm tra về trạng thái ban đầu.";
    });
  })();
})();
