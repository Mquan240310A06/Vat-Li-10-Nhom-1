/* ==========================================================================
   DEMOS.JS — BỘ MÔ PHỎNG VẬT LÍ TƯƠNG TÁC THỜI GIAN THỰC (MATTER.JS & CANVAS)
   1. pisa     — Cảnh 6: Tháp nghiêng Pisa (Có không khí vs Chân không, Matter.js)
   2. faraday  — Cảnh 9: Đĩa Faraday & Cảm ứng điện từ (2D Canvas)
   3. newton   — Cảnh 13: Quả táo Newton (Matter.js + Chữ dạt từ trường)
   4. einstein — Cảnh 17: Lưới không-thời gian cong theo con trỏ chuột (Canvas)
   5. sandbox  — Cảnh 22: Sandbox thả khối công thức vật lí (Matter.js)
   +  triggerQuizParticles — Hạt vật lí chúc mừng Quiz (Cảnh 19–21)
   ========================================================================== */

(function () {
  "use strict";

  var activeCleanup = null;
  var activeQuizRaf = null;

  function createHiDPICanvas(host) {
    var canvas = document.createElement("canvas");
    host.innerHTML = "";
    host.appendChild(canvas);
    var ctx = canvas.getContext("2d");

    function resize() {
      var rect = host.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(Math.floor(rect.width), 300);
      var h = Math.max(Math.floor(rect.height), 220);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: w, h: h };
    }

    var size = resize();
    return { canvas: canvas, ctx: ctx, resize: resize, size: size };
  }

  /* ------------------------------------------------------------------------
     1. CẢNH 06 — THÁP NGHIÊNG PISA (MATTER.JS)
     ------------------------------------------------------------------------ */
  function mountPisa(sceneRoot) {
    var host = sceneRoot.querySelector(".lab-canvas-host");
    var telemetryEl = sceneRoot.querySelector(".telemetry-readout");
    var btnAir = sceneRoot.querySelector('[data-ctrl="pisa-air"]');
    var btnVac = sceneRoot.querySelector('[data-ctrl="pisa-vacuum"]');
    var btnDrop = sceneRoot.querySelector('[data-ctrl="pisa-drop"]');
    if (!host || !window.Matter) return function () {};

    var Matter = window.Matter;
    var setup = createHiDPICanvas(host);
    var canvas = setup.canvas;
    var ctx = setup.ctx;
    var w = setup.size.w;
    var h = setup.size.h;

    var engine = Matter.Engine.create();
    engine.gravity.y = 0.92;

    var isVacuum = false;
    var groundY = h - 38;
    var dropY = 66;
    var ballX = w * 0.54;
    var featherX = w * 0.74;

    var ground = Matter.Bodies.rectangle(w / 2, groundY + 25, w * 2, 50, {
      isStatic: true,
      restitution: 0.15,
      friction: 0.8
    });

    var ball = null;
    var feather = null;
    var startTime = performance.now();
    var ballLandTime = null;
    var featherLandTime = null;

    function spawnBodies() {
      if (ball) Matter.Composite.remove(engine.world, ball);
      if (feather) Matter.Composite.remove(engine.world, feather);

      ballX = w * 0.54;
      featherX = w * 0.74;

      ball = Matter.Bodies.circle(ballX, dropY, 17, {
        restitution: 0.18,
        frictionAir: isVacuum ? 0 : 0.0015,
        density: 0.08
      });

      feather = Matter.Bodies.rectangle(featherX, dropY, 30, 10, {
        restitution: 0.05,
        frictionAir: isVacuum ? 0 : 0.115,
        density: 0.0005
      });

      Matter.Composite.add(engine.world, [ball, feather]);
      startTime = performance.now();
      ballLandTime = null;
      featherLandTime = null;

      if (telemetryEl) {
        telemetryEl.textContent = isVacuum
          ? "CHÂN KHÔNG (P = 0 Pa) • ĐANG RƠI TỰ DO..."
          : "KHÔNG KHÍ (1 ATM) • LỰC CẢN KHÍ ĐỘNG HỌC";
      }
    }

    Matter.Composite.add(engine.world, ground);
    spawnBodies();

    function setMode(vacuum) {
      isVacuum = vacuum;
      if (btnAir) btnAir.classList.toggle("is-active", !isVacuum);
      if (btnVac) btnVac.classList.toggle("is-active", isVacuum);
      spawnBodies();
    }

    var onAir = function () { setMode(false); };
    var onVac = function () { setMode(true); };
    var onDrop = function () { spawnBodies(); };

    if (btnAir) btnAir.addEventListener("click", onAir);
    if (btnVac) btnVac.addEventListener("click", onVac);
    if (btnDrop) btnDrop.addEventListener("click", onDrop);
    canvas.addEventListener("click", onDrop);

    function drawTower(ctx, h, groundY) {
      ctx.save();
      var baseX = w * 0.25;
      ctx.translate(baseX, groundY);
      ctx.rotate((4.1 * Math.PI) / 180); // 4-degree iconic Pisa lean

      var tw = Math.min(104, w * 0.18);
      var th = groundY - 52;
      var floors = 7;
      var fh = th / floors;

      ctx.strokeStyle = "rgba(18, 18, 18, 0.42)";
      ctx.fillStyle = "rgba(18, 18, 18, 0.04)";
      ctx.lineWidth = 1.2;

      ctx.fillRect(-tw / 2, -th, tw, th);
      ctx.strokeRect(-tw / 2, -th, tw, th);

      for (var i = 1; i <= floors; i++) {
        var y = -i * fh;
        ctx.beginPath();
        ctx.moveTo(-tw / 2 - 4, y);
        ctx.lineTo(tw / 2 + 4, y);
        ctx.stroke();

        // Colonnade arches
        var cols = 4;
        var cw = tw / cols;
        for (var c = 0; c < cols; c++) {
          var cx = -tw / 2 + c * cw;
          ctx.beginPath();
          ctx.moveTo(cx, y);
          ctx.lineTo(cx, y + fh);
          ctx.stroke();
        }
      }

      // Top belfry crown
      var bw = tw * 0.72;
      ctx.strokeRect(-bw / 2, -th - 20, bw, 20);
      // Balcony cantilever beam out over drop zone
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = "#E63B2E";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(w * 0.25 + 32, dropY);
      ctx.lineTo(w * 0.85, dropY);
      ctx.stroke();
      ctx.restore();
    }

    var rafId = null;
    var lastTs = performance.now();

    function tick(now) {
      var dt = Math.min(now - lastTs, 32);
      lastTs = now;

      // In air mode, impart gentle aerodynamic sway to feather while falling
      if (!isVacuum && feather && !featherLandTime) {
        var sway = Math.sin(now * 0.007) * 0.000045;
        Matter.Body.applyForce(feather, feather.position, { x: sway, y: 0 });
        Matter.Body.setAngle(feather, Math.sin(now * 0.006) * 0.32);
      } else if (isVacuum && feather) {
        Matter.Body.setAngle(feather, -0.18);
      }

      Matter.Engine.update(engine, dt);

      var elapsed = (now - startTime) / 1000;
      if (ball && !ballLandTime && ball.position.y >= groundY - 19) {
        ballLandTime = elapsed;
      }
      if (feather && !featherLandTime && feather.position.y >= groundY - 9) {
        featherLandTime = elapsed;
      }

      if (ballLandTime && featherLandTime && telemetryEl) {
        var diff = Math.abs(featherLandTime - ballLandTime).toFixed(2);
        telemetryEl.textContent = isVacuum
          ? "CHẠM ĐẤT ĐỒNG THỜI! t = " + ballLandTime.toFixed(2) + "s (Δt = 0.00s)"
          : "CẦU SẮT: " + ballLandTime.toFixed(2) + "s • LÔNG VŨ: " + featherLandTime.toFixed(2) + "s (Δt = " + diff + "s)";
      }

      ctx.clearRect(0, 0, w, h);

      // Background blueprint grid
      ctx.strokeStyle = "rgba(18, 18, 18, 0.07)";
      ctx.lineWidth = 1;
      for (var gx = 0; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (var gy = 0; gy < groundY; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Altitude ruler on right
      ctx.fillStyle = "rgba(18, 18, 18, 0.5)";
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      var altitudes = [56, 42, 28, 14, 0];
      for (var a = 0; a < altitudes.length; a++) {
        var ratio = 1 - altitudes[a] / 56;
        var ay = dropY + ratio * (groundY - dropY);
        ctx.fillText(altitudes[a] + "m", w - 38, ay + 3);
      }

      // Vacuum chamber indicator border
      if (isVacuum) {
        ctx.save();
        ctx.strokeStyle = "#E63B2E";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([7, 5]);
        ctx.strokeRect(w * 0.43, 22, w * 0.45, groundY - 22);
        ctx.fillStyle = "#E63B2E";
        ctx.font = "700 10px 'JetBrains Mono', monospace";
        ctx.fillText("BUỒNG CHÂN KHÔNG (KHÔNG SỨC CẢN)", w * 0.45, 38);
        ctx.restore();
      }

      drawTower(ctx, h, groundY);

      // Ground line
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(16, groundY);
      ctx.lineTo(w - 16, groundY);
      ctx.stroke();

      // Draw Iron Cannonball (10 kg)
      if (ball) {
        ctx.save();
        ctx.translate(ball.position.x, ball.position.y);
        ctx.fillStyle = "#121212";
        ctx.beginPath();
        ctx.arc(0, 0, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F2EFE9";
        ctx.font = "700 9px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText("10KG", 0, 3);
        ctx.restore();

        ctx.fillStyle = "#121212";
        ctx.font = "600 10px 'JetBrains Mono', monospace";
        ctx.fillText(
          ballLandTime ? "t = " + ballLandTime.toFixed(2) + "s" : "CẦU SẮT",
          ball.position.x - 26,
          ball.position.y - 24
        );
      }

      // Draw Feather (0.01 kg)
      if (feather) {
        ctx.save();
        ctx.translate(feather.position.x, feather.position.y);
        ctx.rotate(feather.angle);
        ctx.strokeStyle = "#E63B2E";
        ctx.fillStyle = "rgba(230, 59, 46, 0.18)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.quadraticCurveTo(0, -11, 18, 0);
        ctx.quadraticCurveTo(0, 11, -18, 0);
        ctx.fill();
        ctx.stroke();
        // Quill shaft
        ctx.beginPath();
        ctx.moveTo(-21, 1);
        ctx.lineTo(18, 0);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = "#E63B2E";
        ctx.font = "600 10px 'JetBrains Mono', monospace";
        ctx.fillText(
          featherLandTime ? "t = " + featherLandTime.toFixed(2) + "s" : "LÔNG VŨ",
          feather.position.x - 24,
          feather.position.y - 20
        );
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    var onResize = function () {
      var s = setup.resize();
      w = s.w;
      h = s.h;
      groundY = h - 38;
      Matter.Body.setPosition(ground, { x: w / 2, y: groundY + 25 });
      spawnBodies();
    };
    window.addEventListener("resize", onResize);

    return function destroyPisa() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (btnAir) btnAir.removeEventListener("click", onAir);
      if (btnVac) btnVac.removeEventListener("click", onVac);
      if (btnDrop) btnDrop.removeEventListener("click", onDrop);
      canvas.removeEventListener("click", onDrop);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }

  /* ------------------------------------------------------------------------
     2. CẢNH 09 — ĐĨA FARADAY & CẢM ỨNG ĐIỆN TỪ (1831–1832)
     ------------------------------------------------------------------------ */
  function mountFaraday(sceneRoot) {
    var host = sceneRoot.querySelector(".lab-canvas-host");
    var telemetryEl = sceneRoot.querySelector(".telemetry-readout");
    var btnToggle = sceneRoot.querySelector('[data-ctrl="faraday-toggle"]');
    var btnBoost = sceneRoot.querySelector('[data-ctrl="faraday-boost"]');
    var btnFlip = sceneRoot.querySelector('[data-ctrl="faraday-flip"]');
    if (!host) return function () {};

    var setup = createHiDPICanvas(host);
    var canvas = setup.canvas;
    var ctx = setup.ctx;
    var w = setup.size.w;
    var h = setup.size.h;

    var spinning = true;
    var boosted = false;
    var polarity = 1; // +1: B into page (N->S), -1: B out of page (S->N)
    var angle = 0;
    var omega = 0.032;
    var targetOmega = 0.032;
    var chargePhase = 0;

    function updateControls() {
      targetOmega = !spinning ? 0 : (boosted ? 0.078 : 0.032);
      if (btnToggle) btnToggle.classList.toggle("is-active", spinning);
      if (btnBoost) btnBoost.classList.toggle("is-active", boosted && spinning);
    }

    var onToggle = function () {
      spinning = !spinning;
      updateControls();
    };
    var onBoost = function () {
      spinning = true;
      boosted = !boosted;
      updateControls();
    };
    var onFlip = function () {
      polarity *= -1;
    };

    var onMouseMove = function (e) {
      if (!spinning) return;
      var rect = canvas.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      targetOmega = 0.015 + relX * 0.085;
    };

    if (btnToggle) btnToggle.addEventListener("click", onToggle);
    if (btnBoost) btnBoost.addEventListener("click", onBoost);
    if (btnFlip) btnFlip.addEventListener("click", onFlip);
    canvas.addEventListener("mousemove", onMouseMove);

    var rafId = null;

    function tick() {
      omega += (targetOmega - omega) * 0.08;
      angle += omega;
      var emf = omega * 28 * polarity; // normalized EMF (-2.4 .. +2.4 V)
      chargePhase = (chargePhase + emf * 1.9) % 40;

      if (telemetryEl) {
        var rpm = Math.round(omega * 2400);
        var polStr = polarity > 0 ? "B: N → S" : "B: S → N";
        telemetryEl.textContent = "ω = " + rpm + " RPM • " + polStr + " • e = " + (emf >= 0 ? "+" : "") + emf.toFixed(2) + " mV";
      }

      ctx.clearRect(0, 0, w, h);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(18, 18, 18, 0.07)";
      ctx.lineWidth = 1;
      for (var x = 0; x < w; x += 36) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (var y = 0; y < h; y += 36) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      var diskX = w * 0.37;
      var diskY = h * 0.52;
      var radius = Math.min(w * 0.24, h * 0.34);

      // Copper Disk (Faraday Disk 1831)
      ctx.save();
      ctx.translate(diskX, diskY);
      ctx.rotate(angle);

      ctx.fillStyle = "rgba(210, 128, 72, 0.22)";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Concentric machining rings
      ctx.strokeStyle = "rgba(18, 18, 18, 0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.65, 0, Math.PI * 2);
      ctx.stroke();

      // Radial reference spokes
      for (var s = 0; s < 12; s++) {
        var sa = (s * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sa) * 14, Math.sin(sa) * 14);
        ctx.lineTo(Math.cos(sa) * radius, Math.sin(sa) * radius);
        ctx.stroke();
      }
      ctx.restore();

      // Central brass axle
      ctx.fillStyle = "#121212";
      ctx.beginPath();
      ctx.arc(diskX, diskY, 11, 0, Math.PI * 2);
      ctx.fill();

      // Horseshoe Magnet Pole Zone overlapping right side of disk
      var magX = diskX + radius * 0.56;
      var magY = diskY;
      var magW = radius * 0.72;
      var magH = radius * 0.76;

      ctx.save();
      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230, 59, 46, 0.10)";
      ctx.lineWidth = 1.6;
      ctx.fillRect(magX - magW / 2, magY - magH / 2, magW, magH);
      ctx.strokeRect(magX - magW / 2, magY - magH / 2, magW, magH);

      // Pole badge
      ctx.fillStyle = polarity > 0 ? "#E63B2E" : "#121212";
      ctx.fillRect(magX - magW / 2, magY - magH / 2 - 20, 58, 20);
      ctx.fillStyle = "#F2EFE9";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.fillText(polarity > 0 ? "CỰC N (⊗)" : "CỰC S (⊙)", magX - magW / 2 + 6, magY - magH / 2 - 6);

      // Magnetic flux field vectors (× or •)
      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "#E63B2E";
      for (var fx = -1; fx <= 1; fx++) {
        for (var fy = -1; fy <= 1; fy++) {
          var px = magX + fx * (magW * 0.28);
          var py = magY + fy * (magH * 0.28);
          if (polarity > 0) {
            ctx.beginPath();
            ctx.moveTo(px - 4, py - 4); ctx.lineTo(px + 4, py + 4);
            ctx.moveTo(px + 4, py - 4); ctx.lineTo(px - 4, py + 4);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(px, py, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(px, py, 6, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Circuit Loop from Axle Brush -> Galvanometer -> Rim Brush
      var galvX = w * 0.80;
      var galvY = h * 0.52;
      var galvR = Math.min(54, w * 0.1);
      var rimX = diskX + radius;
      var rimY = diskY;

      var wireTopY = diskY - radius - 26;
      var wireBotY = diskY + radius + 26;

      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      // Axle to top wire to galvanometer
      ctx.moveTo(diskX, diskY);
      ctx.lineTo(diskX, wireTopY);
      ctx.lineTo(galvX, wireTopY);
      ctx.lineTo(galvX, galvY - galvR);
      // Galvanometer bottom to rim brush
      ctx.moveTo(galvX, galvY + galvR);
      ctx.lineTo(galvX, wireBotY);
      ctx.lineTo(rimX + 18, wireBotY);
      ctx.lineTo(rimX + 18, rimY);
      ctx.lineTo(rimX, rimY);
      // Radial current path inside disk
      ctx.moveTo(diskX, diskY);
      ctx.lineTo(rimX, rimY);
      ctx.stroke();

      // Sliding brushes
      ctx.fillStyle = "#E63B2E";
      ctx.fillRect(rimX - 4, rimY - 8, 10, 16);
      ctx.fillRect(diskX - 5, diskY - 16, 10, 8);

      // Animated induced current dots when EMF != 0
      if (Math.abs(emf) > 0.03) {
        var pathPts = [
          { x: diskX, y: diskY },
          { x: rimX, y: rimY },
          { x: rimX + 18, y: rimY },
          { x: rimX + 18, y: wireBotY },
          { x: galvX, y: wireBotY },
          { x: galvX, y: wireTopY },
          { x: diskX, y: wireTopY },
          { x: diskX, y: diskY }
        ];
        ctx.fillStyle = "#E63B2E";
        for (var seg = 0; seg < pathPts.length - 1; seg++) {
          var aPt = pathPts[seg];
          var bPt = pathPts[seg + 1];
          var dx = bPt.x - aPt.x;
          var dy = bPt.y - aPt.y;
          var len = Math.hypot(dx, dy);
          var offset = ((chargePhase % 28) + 28) % 28;
          for (var d = offset; d < len; d += 28) {
            var t = d / len;
            ctx.beginPath();
            ctx.arc(aPt.x + dx * t, aPt.y + dy * t, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Swiss Analog Galvanometer Dial
      ctx.save();
      ctx.translate(galvX, galvY);
      ctx.fillStyle = "#F2EFE9";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, galvR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Scale ticks
      for (var tk = -5; tk <= 5; tk++) {
        var ta = -Math.PI / 2 + tk * 0.18;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ta) * (galvR - 10), Math.sin(ta) * (galvR - 10));
        ctx.lineTo(Math.cos(ta) * (galvR - 3), Math.sin(ta) * (galvR - 3));
        ctx.stroke();
      }

      ctx.fillStyle = "#121212";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText("G", 0, 18);
      ctx.font = "500 9px 'JetBrains Mono', monospace";
      ctx.fillText("ĐIỆN KẾ", 0, 31);

      // Deflecting needle
      var needleAngle = Math.max(-0.95, Math.min(0.95, emf * 0.42));
      ctx.rotate(needleAngle);
      ctx.strokeStyle = "#E63B2E";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.lineTo(0, -galvR + 11);
      ctx.stroke();
      ctx.fillStyle = "#121212";
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Labels
      ctx.fillStyle = "#121212";
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("ĐĨA ĐỒNG QUAY (FARADAY 1831)", diskX - radius, h - 14);
      ctx.fillText("DÒNG ĐIỆN CẢM ỨNG I", galvX - 58, h - 14);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    var onResize = function () {
      var s = setup.resize();
      w = s.w;
      h = s.h;
    };
    window.addEventListener("resize", onResize);

    return function destroyFaraday() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (btnToggle) btnToggle.removeEventListener("click", onToggle);
      if (btnBoost) btnBoost.removeEventListener("click", onBoost);
      if (btnFlip) btnFlip.removeEventListener("click", onFlip);
      canvas.removeEventListener("mousemove", onMouseMove);
    };
  }

  /* ------------------------------------------------------------------------
     3. CẢNH 13 — QUẢ TÁO NEWTON (MATTER.JS + MAGNETIC REPELLING TYPOGRAPHY)
     ------------------------------------------------------------------------ */
  function mountNewton(sceneRoot) {
    var host = sceneRoot.querySelector(".lab-canvas-host");
    var telemetryEl = sceneRoot.querySelector(".telemetry-readout");
    var titleEl = sceneRoot.querySelector(".magnetic-title");
    var btnShake = sceneRoot.querySelector('[data-ctrl="newton-shake"]');
    var btnZeroG = sceneRoot.querySelector('[data-ctrl="newton-zero-g"]');
    var btnReset = sceneRoot.querySelector('[data-ctrl="newton-reset"]');
    if (!host || !window.Matter) return function () {};

    // A. Magnetic Repelling Letters on Title
    var magChars = [];
    var onDocMove = null;
    if (titleEl) {
      var rawText = titleEl.textContent.trim();
      titleEl.innerHTML = "";
      for (var c = 0; c < rawText.length; c++) {
        var sp = document.createElement("span");
        sp.className = "mag-char";
        sp.innerHTML = rawText[c] === " " ? "&nbsp;" : rawText[c];
        titleEl.appendChild(sp);
        magChars.push(sp);
      }

      onDocMove = function (e) {
        for (var i = 0; i < magChars.length; i++) {
          var ch = magChars[i];
          var r = ch.getBoundingClientRect();
          var cx = r.left + r.width / 2;
          var cy = r.top + r.height / 2;
          var dx = cx - e.clientX;
          var dy = cy - e.clientY;
          var dist = Math.hypot(dx, dy);
          var maxR = 120;
          if (dist < maxR && dist > 0.1) {
            var force = (1 - dist / maxR) * 28;
            var tx = (dx / dist) * force;
            var ty = (dy / dist) * force;
            ch.style.transform = "translate(" + tx.toFixed(1) + "px, " + ty.toFixed(1) + "px)";
            ch.style.color = "#E63B2E";
          } else {
            ch.style.transform = "translate(0px, 0px)";
            ch.style.color = "";
          }
        }
      };
      window.addEventListener("mousemove", onDocMove);
    }

    // B. Matter.js Apple Tree Stage
    var Matter = window.Matter;
    var setup = createHiDPICanvas(host);
    var canvas = setup.canvas;
    var ctx = setup.ctx;
    var w = setup.size.w;
    var h = setup.size.h;

    var engine = Matter.Engine.create();
    engine.gravity.y = 0.95;
    var gravityOn = true;

    var groundY = h - 34;
    var ground = Matter.Bodies.rectangle(w / 2, groundY + 25, w * 2, 50, { isStatic: true });
    var wallL = Matter.Bodies.rectangle(-20, h / 2, 40, h * 2, { isStatic: true });
    var wallR = Matter.Bodies.rectangle(w + 20, h / 2, 40, h * 2, { isStatic: true });
    Matter.Composite.add(engine.world, [ground, wallL, wallR]);

    var apples = [];
    var treeShakeOffset = 0;

    function dropApple(x, y) {
      if (apples.length > 26) {
        var oldest = apples.shift();
        Matter.Composite.remove(engine.world, oldest);
      }
      var rad = 13 + Math.random() * 4;
      var body = Matter.Bodies.circle(x, y, rad, {
        restitution: 0.46,
        friction: 0.4,
        frictionAir: 0.008
      });
      body.appleRadius = rad;
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.15);
      apples.push(body);
      Matter.Composite.add(engine.world, body);
    }

    function shakeTree(count) {
      treeShakeOffset = 10;
      var n = count || 5;
      for (var i = 0; i < n; i++) {
        var ax = w * 0.24 + Math.random() * (w * 0.52);
        var ay = 48 + Math.random() * (h * 0.25);
        dropApple(ax, ay);
      }
      if (telemetryEl) {
        telemetryEl.textContent = gravityOn
          ? "ĐÃ THẢ " + apples.length + " QUẢ TÁO • g = 9.81 m/s²"
          : "KHÔNG TRỌNG LỰC (g = 0) • QUẢ TÁO LƠ LỬNG";
      }
    }

    // Initial 3 apples falling gently on scene enter
    shakeTree(3);

    var onShake = function () { shakeTree(5); };
    var onZeroG = function () {
      gravityOn = !gravityOn;
      engine.gravity.y = gravityOn ? 0.95 : -0.05;
      if (btnZeroG) btnZeroG.classList.toggle("is-active", !gravityOn);
      for (var i = 0; i < apples.length; i++) {
        Matter.Body.applyForce(apples[i], apples[i].position, {
          x: (Math.random() - 0.5) * 0.004,
          y: gravityOn ? 0.002 : -0.008
        });
      }
      if (telemetryEl) {
        telemetryEl.textContent = gravityOn
          ? "TRỌNG TRƯỜNG TRÁI ĐẤT: g = 9.81 m/s²"
          : "MÔ PHỎNG KHÔNG TRỌNG LỰC: g = 0.00 m/s²";
      }
    };
    var onReset = function () {
      for (var i = 0; i < apples.length; i++) {
        Matter.Composite.remove(engine.world, apples[i]);
      }
      apples = [];
      shakeTree(2);
    };
    var onCanvasClick = function (e) {
      var rect = canvas.getBoundingClientRect();
      dropApple(e.clientX - rect.left, e.clientY - rect.top);
    };

    if (btnShake) btnShake.addEventListener("click", onShake);
    if (btnZeroG) btnZeroG.addEventListener("click", onZeroG);
    if (btnReset) btnReset.addEventListener("click", onReset);
    canvas.addEventListener("click", onCanvasClick);

    var rafId = null;
    var lastTs = performance.now();

    function tick(now) {
      var dt = Math.min(now - lastTs, 32);
      lastTs = now;
      Matter.Engine.update(engine, dt);

      treeShakeOffset *= 0.88;
      var sx = Math.sin(now * 0.05) * treeShakeOffset;

      ctx.clearRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "rgba(18, 18, 18, 0.07)";
      ctx.lineWidth = 1;
      for (var gx = 0; gx < w; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }

      // Architectural Woolsthorpe Apple Tree Silhouette
      var trunkX = w * 0.5 + sx * 0.25;
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(trunkX - 18, groundY);
      ctx.lineTo(trunkX - 10, h * 0.42);
      ctx.moveTo(trunkX + 18, groundY);
      ctx.lineTo(trunkX + 10, h * 0.42);
      // Branches
      ctx.moveTo(trunkX, h * 0.48);
      ctx.lineTo(trunkX - 65 + sx, h * 0.28);
      ctx.moveTo(trunkX, h * 0.46);
      ctx.lineTo(trunkX + 72 + sx, h * 0.27);
      ctx.stroke();

      // Geometric Swiss Canopy Circles
      var canopies = [
        { x: w * 0.5 + sx, y: h * 0.24, r: Math.min(82, h * 0.21) },
        { x: w * 0.36 + sx, y: h * 0.30, r: Math.min(62, h * 0.16) },
        { x: w * 0.64 + sx, y: h * 0.30, r: Math.min(62, h * 0.16) }
      ];
      for (var c = 0; c < canopies.length; c++) {
        ctx.fillStyle = "rgba(18, 18, 18, 0.045)";
        ctx.strokeStyle = "rgba(18, 18, 18, 0.32)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(canopies[c].x, canopies[c].y, canopies[c].r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Ground
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(14, groundY);
      ctx.lineTo(w - 14, groundY);
      ctx.stroke();

      // Draw Falling / Bouncing Swiss Red Apples
      for (var i = 0; i < apples.length; i++) {
        var ap = apples[i];
        var r = ap.appleRadius || 14;
        ctx.save();
        ctx.translate(ap.position.x, ap.position.y);
        ctx.rotate(ap.angle);
        ctx.fillStyle = "#E63B2E";
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();

        // Stem & geometric leaf
        ctx.strokeStyle = "#121212";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -r + 2);
        ctx.lineTo(2, -r - 6);
        ctx.stroke();

        ctx.fillStyle = "#121212";
        ctx.beginPath();
        ctx.moveTo(2, -r - 4);
        ctx.lineTo(9, -r - 7);
        ctx.lineTo(5, -r - 1);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.fillStyle = "rgba(18, 18, 18, 0.55)";
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillText("WOOLSTHORPE MANOR • LỰC HẤP DẪN VẠN VẬT", 18, h - 12);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    var onResize = function () {
      var s = setup.resize();
      w = s.w;
      h = s.h;
      groundY = h - 34;
      Matter.Body.setPosition(ground, { x: w / 2, y: groundY + 25 });
      Matter.Body.setPosition(wallR, { x: w + 20, y: h / 2 });
    };
    window.addEventListener("resize", onResize);

    return function destroyNewton() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      if (onDocMove) window.removeEventListener("mousemove", onDocMove);
      if (btnShake) btnShake.removeEventListener("click", onShake);
      if (btnZeroG) btnZeroG.removeEventListener("click", onZeroG);
      if (btnReset) btnReset.removeEventListener("click", onReset);
      canvas.removeEventListener("click", onCanvasClick);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }

  /* ------------------------------------------------------------------------
     4. CẢNH 17 — LƯỚI KHÔNG-THỜI GIAN EINSTEIN (2D CANVAS)
     ------------------------------------------------------------------------ */
  function mountEinstein(sceneRoot) {
    var host = sceneRoot.querySelector(".lab-canvas-host");
    var telemetryEl = sceneRoot.querySelector(".telemetry-readout");
    var btnPhoton = sceneRoot.querySelector('[data-ctrl="einstein-photon"]');
    var btnMass = sceneRoot.querySelector('[data-ctrl="einstein-mass"]');
    var btnReset = sceneRoot.querySelector('[data-ctrl="einstein-reset"]');
    if (!host) return function () {};

    var setup = createHiDPICanvas(host);
    var canvas = setup.canvas;
    var ctx = setup.ctx;
    var w = setup.size.w;
    var h = setup.size.h;

    var massLevel = 1; // 1, 2, 3
    var massX = w * 0.52;
    var massY = h * 0.50;
    var targetX = massX;
    var targetY = massY;
    var photons = [];

    function spawnPhotons() {
      for (var i = -2; i <= 2; i++) {
        if (i === 0) continue;
        photons.push({
          x: 12,
          y: massY + i * 36,
          vx: 4.8,
          vy: 0,
          trail: []
        });
      }
    }

    spawnPhotons();

    var onMove = function (e) {
      var rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };
    var onLeave = function () {
      targetX = w * 0.52;
      targetY = h * 0.50;
    };
    var onPhoton = function () {
      spawnPhotons();
    };
    var onMass = function () {
      massLevel = (massLevel % 3) + 1;
      if (btnMass) btnMass.classList.toggle("is-active", massLevel > 1);
      if (telemetryEl) {
        telemetryEl.textContent = "KHỐI LƯỢNG HẤP DẪN M = " + (massLevel * 1.5).toFixed(1) + " M☉ • E = mc²";
      }
      spawnPhotons();
    };
    var onReset = function () {
      massLevel = 1;
      targetX = w * 0.52;
      targetY = h * 0.50;
      photons = [];
      if (btnMass) btnMass.classList.remove("is-active");
      spawnPhotons();
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onPhoton);
    if (btnPhoton) btnPhoton.addEventListener("click", onPhoton);
    if (btnMass) btnMass.addEventListener("click", onMass);
    if (btnReset) btnReset.addEventListener("click", onReset);

    function warpPoint(gx, gy, strength) {
      var dx = massX - gx;
      var dy = massY - gy;
      var distSq = dx * dx + dy * dy + 2200;
      var dist = Math.sqrt(distSq);
      var pull = Math.min(dist * 0.72, strength / dist);
      return {
        x: gx + (dx / dist) * pull,
        y: gy + (dy / dist) * pull
      };
    }

    var rafId = null;

    function tick() {
      massX += (targetX - massX) * 0.12;
      massY += (targetY - massY) * 0.12;
      var strength = 3600 * (0.75 + massLevel * 0.45);

      ctx.fillStyle = "#0B0B0B";
      ctx.fillRect(0, 0, w, h);

      // Draw Warped Spacetime Fabric Mesh
      var cols = 24;
      var rows = 15;
      var stepX = w / cols;
      var stepY = h / rows;

      ctx.lineWidth = 1;

      // Horizontal geodesic lines
      for (var r = 0; r <= rows; r++) {
        ctx.beginPath();
        for (var c = 0; c <= cols; c++) {
          var p = warpPoint(c * stepX, r * stepY, strength);
          if (c === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = r === Math.round(rows / 2)
          ? "rgba(255, 77, 0, 0.36)"
          : "rgba(242, 239, 233, 0.16)";
        ctx.stroke();
      }

      // Vertical geodesic lines
      for (var c2 = 0; c2 <= cols; c2++) {
        ctx.beginPath();
        for (var r2 = 0; r2 <= rows; r2++) {
          var p2 = warpPoint(c2 * stepX, r2 * stepY, strength);
          if (r2 === 0) ctx.moveTo(p2.x, p2.y);
          else ctx.lineTo(p2.x, p2.y);
        }
        ctx.strokeStyle = c2 === Math.round(cols / 2)
          ? "rgba(255, 77, 0, 0.36)"
          : "rgba(242, 239, 233, 0.16)";
        ctx.stroke();
      }

      // Event Horizon & Accretion Ring around Mass
      var horizonR = 14 + massLevel * 6;
      var grad = ctx.createRadialGradient(massX, massY, horizonR * 0.6, massX, massY, horizonR * 3.2);
      grad.addColorStop(0, "rgba(255, 77, 0, 0.55)");
      grad.addColorStop(1, "rgba(255, 77, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(massX, massY, horizonR * 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#050505";
      ctx.strokeStyle = "#FF4D00";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(massX, massY, horizonR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Update & Draw Relativistic Photons (Gravitational Lensing)
      for (var i = photons.length - 1; i >= 0; i--) {
        var ph = photons[i];
        var dx = massX - ph.x;
        var dy = massY - ph.y;
        var d2 = dx * dx + dy * dy + 600;
        var d = Math.sqrt(d2);

        // Deflect velocity direction while preserving speed c
        var gm = 180 * massLevel;
        ph.vx += (dx / d) * (gm / d2);
        ph.vy += (dy / d) * (gm / d2);
        var spd = Math.hypot(ph.vx, ph.vy) || 1;
        ph.vx = (ph.vx / spd) * 5.0;
        ph.vy = (ph.vy / spd) * 5.0;

        ph.x += ph.vx;
        ph.y += ph.vy;
        ph.trail.push({ x: ph.x, y: ph.y });
        if (ph.trail.length > 36) ph.trail.shift();

        // Draw trail
        ctx.strokeStyle = "#FF4D00";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (var t = 0; t < ph.trail.length; t++) {
          if (t === 0) ctx.moveTo(ph.trail[t].x, ph.trail[t].y);
          else ctx.lineTo(ph.trail[t].x, ph.trail[t].y);
        }
        ctx.stroke();

        // Photon head
        ctx.fillStyle = "#F2EFE9";
        ctx.beginPath();
        ctx.arc(ph.x, ph.y, 2.8, 0, Math.PI * 2);
        ctx.fill();

        if (d < horizonR || ph.x > w + 40 || ph.x < -40 || ph.y < -40 || ph.y > h + 40) {
          photons.splice(i, 1);
        }
      }

      ctx.fillStyle = "rgba(242, 239, 233, 0.7)";
      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillText("G_μν = (8πG / c⁴) T_μν   •   E = mc²", 16, h - 14);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    var onResize = function () {
      var s = setup.resize();
      w = s.w;
      h = s.h;
      targetX = w * 0.52;
      targetY = h * 0.50;
    };
    window.addEventListener("resize", onResize);

    return function destroyEinstein() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onPhoton);
      if (btnPhoton) btnPhoton.removeEventListener("click", onPhoton);
      if (btnMass) btnMass.removeEventListener("click", onMass);
      if (btnReset) btnReset.removeEventListener("click", onReset);
    };
  }

  /* ------------------------------------------------------------------------
     5. CẢNH 22 — MATTER.JS FORMULA SANDBOX (KHÉP VÒNG KẾT THÚC)
     ------------------------------------------------------------------------ */
  function mountSandbox(sceneRoot) {
    var host = sceneRoot.querySelector(".finale-sandbox-host");
    var btnRain = sceneRoot.querySelector('[data-ctrl="sandbox-rain"]');
    var btnClear = sceneRoot.querySelector('[data-ctrl="sandbox-clear"]');
    if (!host || !window.Matter) return function () {};

    var Matter = window.Matter;
    var setup = createHiDPICanvas(host);
    var canvas = setup.canvas;
    var ctx = setup.ctx;
    var w = setup.size.w;
    var h = setup.size.h;

    var engine = Matter.Engine.create();
    engine.gravity.y = 0.85;

    var floorY = h - 62;
    var ground = Matter.Bodies.rectangle(w / 2, floorY + 25, w * 2, 50, { isStatic: true });
    var wallL = Matter.Bodies.rectangle(-25, h / 2, 50, h * 2, { isStatic: true });
    var wallR = Matter.Bodies.rectangle(w + 25, h / 2, 50, h * 2, { isStatic: true });
    Matter.Composite.add(engine.world, [ground, wallL, wallR]);

    var FORMULAS = [
      "E = mc²",
      "F = ma",
      "λ = h / p",
      "ΔΦ / Δt",
      "E = hν",
      "∇ × E = −∂B/∂t",
      "F = G·m₁m₂/r²",
      "p = mv",
      "Δx·Δp ≥ ℏ/2"
    ];
    var formulaIdx = 0;
    var blocks = [];

    function spawnBlock(x, y) {
      if (blocks.length > 34) {
        var old = blocks.shift();
        Matter.Composite.remove(engine.world, old);
      }
      var label = FORMULAS[formulaIdx % FORMULAS.length];
      formulaIdx++;
      var bw = Math.max(88, label.length * 11 + 26);
      var bh = 38;
      var isAccent = formulaIdx % 3 === 0;
      var body = Matter.Bodies.rectangle(x, y, bw, bh, {
        restitution: 0.35,
        friction: 0.45
      });
      body.blockW = bw;
      body.blockH = bh;
      body.formulaText = label;
      body.isAccent = isAccent;
      Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.14);
      blocks.push(body);
      Matter.Composite.add(engine.world, body);
    }

    function dropCascade(count) {
      for (var i = 0; i < count; i++) {
        spawnBlock(w * 0.18 + Math.random() * (w * 0.68), 30 + Math.random() * 80);
      }
    }

    dropCascade(7);

    var onCanvasClick = function (e) {
      var rect = canvas.getBoundingClientRect();
      spawnBlock(e.clientX - rect.left, e.clientY - rect.top);
    };
    var onRain = function () { dropCascade(8); };
    var onClear = function () {
      for (var i = 0; i < blocks.length; i++) {
        Matter.Composite.remove(engine.world, blocks[i]);
      }
      blocks = [];
      dropCascade(3);
    };

    canvas.addEventListener("click", onCanvasClick);
    if (btnRain) btnRain.addEventListener("click", onRain);
    if (btnClear) btnClear.addEventListener("click", onClear);

    var rafId = null;
    var lastTs = performance.now();

    function tick(now) {
      var dt = Math.min(now - lastTs, 32);
      lastTs = now;
      Matter.Engine.update(engine, dt);

      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        ctx.save();
        ctx.translate(b.position.x, b.position.y);
        ctx.rotate(b.angle);

        ctx.fillStyle = b.isAccent ? "#FF4D00" : "#181818";
        ctx.strokeStyle = b.isAccent ? "#FF4D00" : "rgba(242, 239, 233, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.fillRect(-b.blockW / 2, -b.blockH / 2, b.blockW, b.blockH);
        ctx.strokeRect(-b.blockW / 2, -b.blockH / 2, b.blockW, b.blockH);

        ctx.fillStyle = b.isAccent ? "#0E0E0E" : "#F2EFE9";
        ctx.font = "700 13px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(b.formulaText, 0, 1);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);

    var onResize = function () {
      var s = setup.resize();
      w = s.w;
      h = s.h;
      floorY = h - 62;
      Matter.Body.setPosition(ground, { x: w / 2, y: floorY + 25 });
      Matter.Body.setPosition(wallR, { x: w + 25, y: h / 2 });
    };
    window.addEventListener("resize", onResize);

    return function destroySandbox() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("click", onCanvasClick);
      if (btnRain) btnRain.removeEventListener("click", onRain);
      if (btnClear) btnClear.removeEventListener("click", onClear);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }

  /* ------------------------------------------------------------------------
     QUIZ PARTICLE BURST (CẢNH 19–21)
     ------------------------------------------------------------------------ */
  function triggerQuizParticles(canvas, originX, originY, isCorrect) {
    if (!canvas) return;
    if (activeQuizRaf) {
      cancelAnimationFrame(activeQuizRaf);
      activeQuizRaf = null;
    }
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = isCorrect ? 52 : 18;
    var palette = isCorrect
      ? ["#2F9E44", "#FF4D00", "#F2EFE9"]
      : ["#FF4D00", "#888888"];

    var particles = [];
    for (var i = 0; i < count; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = (isCorrect ? 3.5 : 2) + Math.random() * (isCorrect ? 8 : 3.5);
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (isCorrect ? 3.2 : 1),
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        color: palette[i % palette.length],
        alpha: 1
      });
    }

    function step() {
      ctx.clearRect(0, 0, rect.width, rect.height);
      var alive = 0;
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.vy += 0.26;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        p.alpha -= 0.018;
        if (p.alpha > 0) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }
      if (alive > 0) {
        activeQuizRaf = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        activeQuizRaf = null;
      }
    }

    activeQuizRaf = requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     PUBLIC API: MOUNT & DESTROY
     ------------------------------------------------------------------------ */
  window.PhysicsDemos = {
    mount: function (demoId, sceneRoot) {
      this.destroy();
      if (!demoId || !sceneRoot) return;
      if (demoId === "pisa") activeCleanup = mountPisa(sceneRoot);
      else if (demoId === "faraday") activeCleanup = mountFaraday(sceneRoot);
      else if (demoId === "newton") activeCleanup = mountNewton(sceneRoot);
      else if (demoId === "einstein") activeCleanup = mountEinstein(sceneRoot);
      else if (demoId === "sandbox") activeCleanup = mountSandbox(sceneRoot);
    },
    destroy: function () {
      if (typeof activeCleanup === "function") {
        try { activeCleanup(); } catch (err) { console.error(err); }
      }
      activeCleanup = null;
      if (activeQuizRaf) {
        cancelAnimationFrame(activeQuizRaf);
        activeQuizRaf = null;
      }
    },
    triggerQuizParticles: triggerQuizParticles
  };
})();
