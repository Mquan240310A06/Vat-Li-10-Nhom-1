/* ==========================================================================
   STUDY.JS — BIÊN NIÊN SỬ VẬT LÍ HỌC (SẢN PHẨM B: TÀI LIỆU TƯƠNG TÁC KÉO CUỘN)
   - Living Scroll-Scrubbed Physics Instrument Canvas (Astrolabe -> EM Wave -> Spacetime)
   - Scroll-Triggered Light -> Dark Polarity Inversion & Mouse Drag Horizontal Reel
   - 3 Interactive Physics Labs + 4-Question Diagnostic Self-Test (Empty/Wrong/Correct/Reset)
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
     1. SCROLL PROGRESS, POLARITY INVERSION & GSAP SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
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

    // Smooth Polarity Inversion when scrolling into Modern Physics (1900 - Present)
    if (modernSec) {
      var rect = modernSec.getBoundingClientRect();
      var shouldBeDark = rect.top < window.innerHeight * 0.48;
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

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    // Monumental Hero Word Scroll Scrub
    window.gsap.to("#hero-giant-word", {
      scale: 0.88,
      yPercent: -12,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: 0.35
      }
    });

    // Parallax portrait drift
    var pImg = document.querySelector("[data-parallax]");
    if (pImg) {
      window.gsap.fromTo(pImg, { yPercent: -8 }, {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.4
        }
      });
    }

    // Reveal-up cards on scroll
    var cards = document.querySelectorAll(".reveal-up");
    cards.forEach(function (card) {
      window.gsap.fromTo(card,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true
          }
        }
      );
    });
  }

  // Mouse Drag-to-Scroll on Horizontal Scientists Filmstrip (#reel-viewport)
  (function initDragReel() {
    var vp = document.getElementById("reel-viewport");
    if (!vp) return;
    var isDown = false, startX = 0, scrollLeft = 0;
    vp.style.cursor = "grab";
    vp.addEventListener("mousedown", function (e) {
      isDown = true;
      vp.style.cursor = "grabbing";
      startX = e.pageX - vp.offsetLeft;
      scrollLeft = vp.scrollLeft;
    });
    window.addEventListener("mouseup", function () {
      isDown = false;
      vp.style.cursor = "grab";
    });
    vp.addEventListener("mousemove", function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - vp.offsetLeft;
      vp.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
  })();

  /* ------------------------------------------------------------------------
     2. LIVING BACKGROUND INSTRUMENT CANVAS (ASTROLABE -> EM WAVE -> SPACETIME)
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
      var accCol = dark ? "rgba(255,77,42,0.45)" : "rgba(230,59,46,0.34)";

      if (scrollNorm < 0.36) {
        // Era 1: Astrolabe Dial & Galilean Pendulum synced to scroll
        var cx = w * 0.82, cy = h * 0.46;
        var r = Math.min(w, h) * 0.32;
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.68, 0, Math.PI * 2); ctx.stroke();

        var ang = scrollNorm * Math.PI * 8 + now * 0.0004;
        for (var i = 0; i < 24; i++) {
          var a = (i / 24) * Math.PI * 2 + ang * 0.25;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10));
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
          ctx.stroke();
        }
        ctx.strokeStyle = accCol;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        ctx.stroke();
      } else if (scrollNorm < 0.68) {
        // Era 2: Traveling Classical Electromagnetic Wave (Faraday - Maxwell)
        ctx.strokeStyle = accCol;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (var x = 0; x <= w; x += 18) {
          var y = h * 0.5 + Math.sin(x * 0.012 - scrollNorm * 35 - now * 0.002) * (65 + Math.min(50, Math.abs(smoothVel) * 1.5));
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.strokeStyle = lineCol;
        ctx.beginPath();
        for (var x2 = 0; x2 <= w; x2 += 18) {
          var y2 = h * 0.5 + Math.cos(x2 * 0.012 - scrollNorm * 35 - now * 0.002) * 48;
          if (x2 === 0) ctx.moveTo(x2, y2);
          else ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      } else {
        // Era 3: Modern Physics Warped Spacetime Grid responding to cursor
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
     3. TRẠM TƯƠNG TÁC 01: THÍ NGHIỆM THÁP PISA & KIỂM CHỨNG GIẢ THUYẾT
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

      // Grid & height markers
      ctx.strokeStyle = "rgba(18,18,18,0.10)";
      for (var y = 58; y <= groundY; y += 56) {
        ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(W - 30, y); ctx.stroke();
      }

      // Leaning Tower architectural silhouette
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

      // Ground
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(20, groundY); ctx.lineTo(W - 20, groundY); ctx.stroke();

      // Environment badge
      ctx.fillStyle = isVacuum ? "#E63B2E" : "#121212";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText(isVacuum ? "CHẾ ĐỘ: BUỒNG CHÂN KHÔNG (0 Pa)" : "CHẾ ĐỘ: CÓ KHÔNG KHÍ (1 atm)", 220, 30);

      // Heavy Sphere
      ctx.fillStyle = "#121212";
      ctx.beginPath(); ctx.arc(310, ballY, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F2EFE9";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(massKg + "kg", 310, ballY + 3);

      // Feather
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
      var tRealMax = 3.38; // sqrt(2*56/9.81)
      var animDur = 1.65; // scaled seconds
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
            // Let feather finish drifting gently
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
            feedback.innerHTML = "<strong>Dự đoán chưa khớp thực nghiệm — Hãy tự kiểm chứng lại:</strong> Bạn dự đoán hai vật rơi lệch nhau, nhưng trên buồng chân không cả quả cầu <strong>" + massKg + " kg</strong> lẫn lông vũ đều chạm đất cùng lúc (3.38 s)! Lí do: vật nặng chịu lực hút lớn hơn nhưng cũng có quán tính <code>m</code> lớn hơn tương ứng, nên gia tốc <code>g</code> bằng nhau. Chỉ khi chuyển sang nút <em>[CÓ KHÔNG KHÍ]</em> thì sức cản mới làm lông vũ rơi chậm.";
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
     4. TRẠM TƯƠNG TÁC 02: ĐĨA FARADAY & KIỂM TRA BIẾN THIÊN TỪ THÔNG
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

      // Copper disk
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

      // Magnet zone
      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230,59,46,0.12)";
      ctx.fillRect(dx + 35, dy - 55, 92, 110);
      ctx.strokeRect(dx + 35, dy - 55, 92, 110);
      ctx.fillStyle = "#E63B2E";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("NAM CHÂM B = " + bField.toFixed(1) + "T", dx + 22, dy - 64);

      // Galvanometer dial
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
     5. TRẠM TƯƠNG TÁC 03: BỨC XẠ VẬT ĐEN TUYỆT ĐỐI (CỔ ĐIỂN vs PLANCK 1900)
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

      // UV zone shading
      ctx.fillStyle = "rgba(255,77,42,0.14)";
      ctx.fillRect(ox, 28, gw * 0.25, oy - 28);
      ctx.fillStyle = "#FF4D2A";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("VÙNG TỬ NGOẠI (UV)", ox + 8, 48);

      // Axes
      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox, 24); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy);
      ctx.stroke();

      // Classical Rayleigh-Jeans (diverges to infinity as lambda -> 0)
      ctx.save();
      ctx.beginPath(); ctx.rect(ox, 24, gw, oy - 24); ctx.clip();
      ctx.strokeStyle = "#FF4D2A";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      var tScale = T / 5000;
      for (var i = 4; i <= 200; i++) {
        var lam = (i / 200) * 2400; // nm
        var uClass = (tScale * 1.1e11) / Math.pow(lam, 3.6);
        var px = ox + (i / 200) * gw;
        var py = oy - Math.min(gh + 40, uClass * gh);
        if (i === 4) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Planck Quantum Curve
      ctx.setLineDash([]);
      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      var c2 = 1.4388e7; // nm * K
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
     6. PHIẾU TỰ KIỂM TRA 04 CÂU (XỬ LÝ TRỐNG / SAI CÓ GỢI Ý TỰ SỬA / ĐẶT LẠI)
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
/* ============================================================================
   MODULE MỞ RỘNG: HỆ QUY CHIẾU BIẾN HÌNH #SEC-GALLERY & SỔ TAY THÍ NGHIỆM
   ============================================================================ */
(function () {
  "use strict";

  // 1. Nút bật/tắt [SỔ TAY THÍ NGHIỆM // LAB NOTES]
  const labNotesBtn = document.getElementById("btn-lab-notes");
  if (labNotesBtn) {
    labNotesBtn.addEventListener("click", () => {
      const isActive = document.body.classList.toggle("lab-notes-active");
      labNotesBtn.setAttribute("aria-pressed", String(isActive));
      if (window.ScrollTrigger) {
        setTimeout(() => ScrollTrigger.refresh(), 200);
      }
    });
  }

  // 2. Cảm biến Hệ quy chiếu Vật lí & Quán tính cuộn trong #sec-gallery
  const reelCards = Array.from(document.querySelectorAll("#sec-gallery .reel-card"));
  const telemetryYear = document.getElementById("telemetry-year");
  const telemetryFrame = document.getElementById("telemetry-frame");
  const telemetryEq = document.getElementById("telemetry-eq");
  const telemetryFill = document.getElementById("telemetry-fill");
  const formulaStream = document.getElementById("kinetic-formula-stream");

  if (!reelCards.length) return;

  let lastScrollY = window.scrollY;
  let currentSkew = 0;

  function updateGalleryPhysicsState() {
    const viewportCenter = window.innerWidth * 0.5;
    let closestCard = reelCards[0];
    let minDistance = Infinity;
    let closestIndex = 0;

    reelCards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width * 0.5;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestCard = card;
        closestIndex = index;
      }
    });

    // Kích hoạt trạng thái Focus cho thẻ đang ở tâm Hệ quy chiếu
    reelCards.forEach((card) => {
      card.classList.toggle("is-in-focus", card === closestCard);
    });

    // Cập nhật thông số lên bảng Telemetry HUD
    if (closestCard) {
      if (telemetryYear) telemetryYear.textContent = closestCard.dataset.year || "1687";
      if (telemetryFrame) telemetryFrame.textContent = closestCard.dataset.frameLabel || "";
      if (telemetryEq) telemetryEq.textContent = closestCard.dataset.eq || "";
      if (telemetryFill) {
        const pct = ((closestIndex + 1) / reelCards.length) * 100;
        telemetryFill.style.width = pct.toFixed(1) + "%";
      }
    }

    // Hiệu ứng nghiêng quán tính vận tốc cuộn (Inertial Velocity Skew) & chạy chữ công thức nền
    const dy = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    const targetSkew = Math.max(-4.5, Math.min(4.5, dy * -0.08));
    currentSkew += (targetSkew - currentSkew) * 0.25;

    reelCards.forEach((card) => {
      const scaleVal = card.classList.contains("is-in-focus") ? 1.02 : 0.985;
      card.style.transform = `skewX(${currentSkew.toFixed(2)}deg) scale(${scaleVal})`;
    });

    if (formulaStream) {
      const shiftX = (window.scrollY * -0.35) % 1200;
      formulaStream.style.transform = `translate3d(${shiftX}px, -50%, 0)`;
    }
  }

  window.addEventListener("scroll", updateGalleryPhysicsState, { passive: true });
  window.addEventListener("resize", updateGalleryPhysicsState);
  updateGalleryPhysicsState();
})();
/* ==========================================================================
   OBYS AGENCY (FORMAT) MOTION ENGINE — LENIS + GSAP SCROLLTRIGGER
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof Lenis === "undefined" || typeof gsap === "undefined") return;

  gsap.registerPlugin(ScrollTrigger);

  // 1. Khởi tạo Lenis Smooth Scroll với độ trượt mượt đặc trưng của Obys
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 2. Hiệu ứng nghiêng hình theo vận tốc cuộn (Velocity Skew — đặc sản Obys)
  let proxy = { skew: 0 };
  const skewSetter = gsap.quickSetter(".card, article, .gallery-item, section img", "skewY", "deg");
  const clampSkew = gsap.utils.clamp(-4.5, 4.5);

  ScrollTrigger.create({
    onUpdate: (self) => {
      const skew = clampSkew(self.getVelocity() / -350);
      if (Math.abs(skew) > Math.abs(proxy.skew)) {
        proxy.skew = skew;
        gsap.to(proxy, {
          skew: 0,
          duration: 0.85,
          ease: "power3.out",
          overwrite: true,
          onUpdate: () => skewSetter(proxy.skew)
        });
      }
    }
  });

  // 3. Hiệu ứng trồi tiêu đề sắc nét (Editorial Reveal)
  gsap.utils.toArray("h1, h2").forEach((heading) => {
    gsap.fromTo(
      heading,
      { y: 45, opacity: 0, clipPath: "inset(0 0 100% 0)" },
      {
        y: 0,
        opacity: 1,
        clipPath: "inset(0 0 0% 0)",
        duration: 1.05,
        ease: "power4.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 88%",
          once: true
        }
      }
    );
  });

  // 4. Tự động chuyển nền sang Đen Mực (#0E0E0E) khi cuộn tới khu vực Gallery (#sec-gallery)
  const gallerySection = document.querySelector("#sec-gallery");
  if (gallerySection) {
    ScrollTrigger.create({
      trigger: gallerySection,
      start: "top 55%",
      end: "bottom 45%",
      onEnter: () => document.body.classList.add("obys-dark-mode"),
      onLeave: () => document.body.classList.remove("obys-dark-mode"),
      onEnterBack: () => document.body.classList.add("obys-dark-mode"),
      onLeaveBack: () => document.body.classList.remove("obys-dark-mode")
    });
  }

  // 5. Con trỏ từ tính biến hình [XEM] khi rê vào ảnh hoặc thẻ
  const cursor = document.createElement("div");
  cursor.className = "obys-cursor";
  document.body.appendChild(cursor);

  const moveX = gsap.quickTo(cursor, "left", { duration: 0.22, ease: "power3.out" });
  const moveY = gsap.quickTo(cursor, "top", { duration: 0.22, ease: "power3.out" });

  window.addEventListener("mousemove", (e) => {
    moveX(e.clientX);
    moveY(e.clientY);
  });

  document.querySelectorAll("img, .gallery-item, .card, article").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("is-active");
      cursor.textContent = "[XEM]";
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-active");
      cursor.textContent = "";
    });
  });
});
