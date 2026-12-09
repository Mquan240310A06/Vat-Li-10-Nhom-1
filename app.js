/* ==========================================================================
   APP.JS — BỘ MÁY TRÌNH DIỄN SWISS EDITORIAL & CHUYỂN CẢNH GSAP (OBYS STYLE)
   Điều khiển bàn phím: Enter/Space/→ (Tiếp), ←/Backspace (Lùi), G (Grid), N (Notes), F (Fullscreen)
   ========================================================================== */

(function () {
  "use strict";

  var slides = window.SLIDES_DATA || [];
  var totalSlides = slides.length;
  var currentIndex = 0;
  var isAnimating = false;
  var activeLayerKey = "a";
  var notesOpen = false;
  var overviewOpen = false;

  // DOM References
  var layerA = document.getElementById("scene-layer-a");
  var layerB = document.getElementById("scene-layer-b");
  var circularWipe = document.getElementById("circular-wipe");

  var hudSectionTag = document.getElementById("hud-section-tag");
  var hudIndex = document.getElementById("hud-index");
  var hudTotal = document.getElementById("hud-total");
  var hudSpeaker = document.getElementById("hud-speaker");
  var hudEraLabel = document.getElementById("hud-era-label");
  var hudProgressFill = document.getElementById("hud-progress-fill");

  var btnPrev = document.getElementById("btn-prev");
  var btnNext = document.getElementById("btn-next");
  var btnOverview = document.getElementById("btn-overview");
  var btnCloseOverview = document.getElementById("btn-close-overview");
  var btnNotes = document.getElementById("btn-notes");
  var btnCloseNotes = document.getElementById("btn-close-notes");
  var btnFullscreen = document.getElementById("btn-fullscreen");

  var notesPanel = document.getElementById("presenter-notes");
  var notesSpeaker = document.getElementById("notes-speaker");
  var notesSceneTitle = document.getElementById("notes-scene-title");
  var notesBody = document.getElementById("notes-body");
  var notesCue = document.getElementById("notes-cue");
  var notesIndex = document.getElementById("notes-index");

  var overviewOverlay = document.getElementById("overview-overlay");
  var overviewGrid = document.getElementById("overview-grid");

  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* ------------------------------------------------------------------------
     SVG DIAGRAM FOR SCENE 15: ULTRAVIOLET CATASTROPHE (TAI BIẾN CỰC TÍM)
     ------------------------------------------------------------------------ */
  function buildUVCatastropheHTML() {
    return (
      '<div class="editorial-frame" style="padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; background:#131313;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid rgba(242,239,233,0.16); padding-bottom:8px;">' +
          '<span class="mono-label accent-text">FIG. 15 — BỨC XẠ VẬT ĐEN TUYỆT ĐỐI (T = 5000 K)</span>' +
          '<span class="mono-label">RAYLEIGH–JEANS vs THỰC NGHIỆM</span>' +
        '</div>' +
        '<svg viewBox="0 0 520 310" style="width:100%; height:100%; max-height:48vh; overflow:visible;" aria-label="Đồ thị tai biến cực tím">' +
          '<!-- UV Danger Zone -->' +
          '<rect x="54" y="20" width="118" height="242" fill="rgba(255,77,0,0.11)" />' +
          '<line x1="172" y1="20" x2="172" y2="262" stroke="rgba(255,77,0,0.45)" stroke-dasharray="4 4" />' +
          '<!-- Grid lines -->' +
          '<line x1="54" y1="80" x2="495" y2="80" stroke="rgba(242,239,233,0.09)" />' +
          '<line x1="54" y1="140" x2="495" y2="140" stroke="rgba(242,239,233,0.09)" />' +
          '<line x1="54" y1="200" x2="495" y2="200" stroke="rgba(242,239,233,0.09)" />' +
          '<!-- Axes -->' +
          '<line x1="54" y1="20" x2="54" y2="262" stroke="#F2EFE9" stroke-width="1.5" />' +
          '<line x1="54" y1="262" x2="498" y2="262" stroke="#F2EFE9" stroke-width="1.5" />' +
          '<!-- Classical Rayleigh-Jeans Curve diverging to infinity -->' +
          '<path d="M 136 22 Q 175 150 265 212 T 488 250" fill="none" stroke="#FF4D00" stroke-width="2.8" stroke-dasharray="7 5" />' +
          '<!-- Experimental / Planck Blackbody Curve -->' +
          '<path d="M 64 261 C 102 260, 140 225, 178 118 C 204 54, 232 58, 272 135 C 325 215, 398 246, 488 255" fill="none" stroke="#F2EFE9" stroke-width="3" />' +
          '<!-- Peak Marker -->' +
          '<circle cx="204" cy="72" r="4.5" fill="#FF4D00" />' +
          '<!-- Labels -->' +
          '<text x="64" y="42" fill="#FF4D00" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">VÙNG TỬ NGOẠI (UV)</text>' +
          '<text x="64" y="58" fill="#FF4D00" font-family="JetBrains Mono, monospace" font-size="10">TAI BIẾN CỰC TÍM → ∞</text>' +
          '<text x="150" y="34" fill="#FF4D00" font-family="JetBrains Mono, monospace" font-size="10">LÍ THUYẾT CỔ ĐIỂN (MAXWELL)</text>' +
          '<text x="220" y="76" fill="#F2EFE9" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">ĐƯỜNG CONG THỰC NGHIỆM (PLANCK 1900)</text>' +
          '<text x="184" y="284" fill="rgba(242,239,233,0.7)" font-family="JetBrains Mono, monospace" font-size="10">ÁNH SÁNG NHÌN THẤY</text>' +
          '<text x="372" y="284" fill="rgba(242,239,233,0.7)" font-family="JetBrains Mono, monospace" font-size="10">HỒNG NGOẠI (λ DÀI)</text>' +
          '<text x="16" y="150" fill="rgba(242,239,233,0.7)" font-family="JetBrains Mono, monospace" font-size="10" transform="rotate(-90 22 150)">MẬT ĐỘ NĂNG LƯỢNG</text>' +
        '</svg>' +
        '<div style="display:flex; justify-content:space-between; border-top:1px solid rgba(242,239,233,0.16); padding-top:8px;">' +
          '<span class="mono-label" style="color:#FF4D00;">--- DỰ ĐOÁN CỔ ĐIỂN: PHÂN KÌ VÔ CỰC</span>' +
          '<span class="mono-label">─── THỰC NGHIỆM VẬT ĐEN: HỮU HẠN</span>' +
        '</div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     SCENE HTML RENDERERS (10 ARCHITECTURAL TEMPLATES FOR 22 SCENES)
     ------------------------------------------------------------------------ */
  function renderFrame(src, caption, extraClass) {
    return (
      '<div class="editorial-frame ' + (extraClass || "") + ' k-media">' +
        '<img src="' + escapeHTML(src) + '" alt="' + escapeHTML(caption) + '" loading="eager" />' +
        (caption
          ? '<div class="frame-caption"><span class="mono-label">' + escapeHTML(caption) + '</span><span class="mono-label">+</span></div>'
          : '') +
      '</div>'
    );
  }

  function buildSceneHTML(slide) {
    var html = '<div class="scene-wrap" data-scene-id="' + slide.id + '">';

    if (slide.watermark) {
      html += '<div class="bg-watermark k-watermark">' + escapeHTML(slide.watermark) + '</div>';
    }

    /* 1. COVER */
    if (slide.layout === "cover") {
      var linesHTML = slide.titleLines.map(function (ln) {
        return '<span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(ln) + '</span></span>';
      }).join("");

      var metaHTML = slide.metaItems.map(function (m) {
        return '<span class="mono-label">' + escapeHTML(m) + '</span>';
      }).join("");

      html +=
        '<div class="layout-cover">' +
          '<div class="cover-left">' +
            '<div class="cover-kicker k-fade">' +
              '<span class="kicker-pill mono-label">' + escapeHTML(slide.kicker) + '</span>' +
              '<span class="mono-label">' + escapeHTML(slide.editionMeta) + '</span>' +
            '</div>' +
            '<h1 class="cover-display">' +
              linesHTML +
              '<span class="line-mask"><span class="highlight-serif k-line">' + escapeHTML(slide.titleAccent) + '</span></span>' +
            '</h1>' +
            '<div class="cover-sub-block k-fade">' +
              '<p class="cover-subtitle">' + escapeHTML(slide.subtitle) + '</p>' +
              '<div class="cover-meta-list">' + metaHTML + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="cover-right">' +
            '<div class="cover-triptych">' +
              renderFrame(slide.images[0].src, slide.images[0].caption, "poly-frame-a") +
              '<div class="cover-triptych-bottom">' +
                renderFrame(slide.images[1].src, slide.images[1].caption) +
                renderFrame(slide.images[2].src, slide.images[2].caption) +
              '</div>' +
            '</div>' +
            '<div class="cover-index-stamp k-fade">' +
              '<span class="mono-label">TRIỂN LÃM TƯƠNG TÁC • SWISS EDITORIAL</span>' +
              '<span class="cover-big-num">01<span class="accent-text">/22</span></span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    /* 2. TEAM ROSTER */
    else if (slide.layout === "team") {
      var cardsHTML = slide.members.map(function (m) {
        return (
          '<article class="member-card k-card ' + (m.isLeader ? "is-leader" : "") + '">' +
            '<div style="display:flex; justify-content:space-between; align-items:flex-start;">' +
              '<span class="member-num">' + escapeHTML(m.num) + '</span>' +
              '<span class="mono-label">NHÓM 01</span>' +
            '</div>' +
            '<div class="member-info">' +
              '<span class="member-role mono-label">' + escapeHTML(m.role) + '</span>' +
              '<h3 class="member-name">' + escapeHTML(m.name) + '</h3>' +
              '<span class="member-presenter-tag mono-label">' + escapeHTML(m.tag) + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      html +=
        '<div class="layout-team">' +
          '<div class="team-hero">' +
            '<div>' +
              '<span class="mono-label accent-text k-fade">LỜI CHÀO MỞ ĐẦU // NHÓM 01</span>' +
              '<h2 class="team-greeting"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.greeting) + '</span></span></h2>' +
            '</div>' +
            '<div class="team-speakers-box k-fade">' +
              '<span class="mono-label">ĐẠI DIỆN THUYẾT TRÌNH TRÊN SÂN KHẤU</span>' +
              '<div class="team-speakers-names">' + escapeHTML(slide.representatives) + '</div>' +
              '<span class="mono-label" style="color:var(--fg-muted);">PHỐI HỢP TRÌNH BÀY 22 CẢNH &amp; DEMO VẬT LÍ</span>' +
            '</div>' +
          '</div>' +
          '<div class="team-roster-grid">' + cardsHTML + '</div>' +
        '</div>';
    }

    /* 3. MONUMENTAL CHAPTER DIVIDER (SCENES 3 & 14) */
    else if (slide.layout === "chapter") {
      html +=
        '<div class="layout-chapter">' +
          '<div class="chapter-main">' +
            '<div class="k-fade">' +
              '<div class="chapter-roman">' + escapeHTML(slide.roman) + '</div>' +
              '<div class="k-rule" style="margin-top:1.4vh;"></div>' +
            '</div>' +
            '<h2 class="chapter-title">' +
              '<span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.title) + '</span></span>' +
            '</h2>' +
            '<p class="chapter-subtitle k-fade">' + escapeHTML(slide.subtitle) + '</p>' +
          '</div>' +
          '<div class="chapter-visual">' +
            renderFrame(slide.image.src, slide.image.caption, "poly-frame-b") +
            '<div class="mono-label k-fade" style="padding-top:1vh; border-top:1px solid var(--grid-line); color:var(--fg-muted);">' +
              escapeHTML(slide.metaNote) +
            '</div>' +
          '</div>' +
        '</div>';
    }

    /* 4. THREE COLUMNS (SCENES 4, 7, 18) */
    else if (slide.layout === "columns-3") {
      var colsHTML = slide.columns.map(function (col, idx) {
        var polyClass = idx % 2 === 0 ? "poly-frame-a" : "poly-frame-b";
        return (
          '<article class="col-card k-card">' +
            '<div class="col-card-top">' +
              '<span class="col-era-badge mono-label">' + escapeHTML(col.era) + '</span>' +
              '<span class="col-index mono-label">' + escapeHTML(col.index) + '</span>' +
            '</div>' +
            '<div class="col-card-media">' +
              renderFrame(col.image, col.imgCaption, polyClass) +
            '</div>' +
            '<div>' +
              '<h3 class="col-card-title">' + escapeHTML(col.title) + '</h3>' +
              '<div class="col-card-sub">' + escapeHTML(col.sub) + '</div>' +
            '</div>' +
            '<p class="col-card-desc">' + escapeHTML(col.desc) + '</p>' +
            '<div class="col-card-foot mono-label">' + escapeHTML(col.foot) + '</div>' +
          '</article>'
        );
      }).join("");

      html +=
        '<div class="layout-columns-3">' +
          '<div class="section-head">' +
            '<div class="section-head-left">' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
              '<h2 class="section-title"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.title) + '</span></span></h2>' +
            '</div>' +
            '<p class="section-lead k-fade">' + escapeHTML(slide.lead) + '</p>' +
          '</div>' +
          '<div class="cols-3-matrix">' + colsHTML + '</div>' +
        '</div>';
    }

    /* 5. SPLIT FEATURE (SCENES 5, 8, 15) */
    else if (slide.layout === "split-feature") {
      var ptsHTML = slide.points.map(function (pt) {
        return (
          '<div class="editorial-point k-card ' + (pt.accent ? "is-accent" : "") + '">' +
            '<span class="point-label mono-label">' + escapeHTML(pt.label) + '</span>' +
            '<p class="point-text">' + escapeHTML(pt.text) + '</p>' +
          '</div>'
        );
      }).join("");

      var rightVisualHTML = "";
      if (slide.uvChart) {
        rightVisualHTML = buildUVCatastropheHTML();
      } else if (slide.images && slide.images.length === 2) {
        rightVisualHTML =
          '<div class="split-dual-images">' +
            renderFrame(slide.images[0].src, slide.images[0].caption, "poly-frame-a") +
            renderFrame(slide.images[1].src, slide.images[1].caption, "poly-frame-b") +
          '</div>';
      }

      html +=
        '<div class="layout-split-feature">' +
          '<div class="split-left">' +
            '<div>' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
              '<h2 class="split-headline"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.headline) + '</span></span></h2>' +
              '<div class="split-years k-fade">' + escapeHTML(slide.years) + '</div>' +
            '</div>' +
            '<div class="contrast-blocks">' + ptsHTML + '</div>' +
            '<blockquote class="split-quote k-fade">' + escapeHTML(slide.quote) + '</blockquote>' +
          '</div>' +
          '<div class="split-right">' +
            rightVisualHTML +
            '<div class="split-meta-bar mono-label k-fade">' +
              '<span>' + escapeHTML(slide.metaLeft) + '</span>' +
              '<span>' + escapeHTML(slide.metaRight) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    /* 6. INTERACTIVE LAB STAGE (SCENES 6, 9, 13, 17) */
    else if (slide.layout === "lab") {
      var parasHTML = slide.paragraphs.map(function (p) {
        return '<p>' + escapeHTML(p) + '</p>';
      }).join("");

      var ctrlsHTML = slide.controls.map(function (c) {
        var cls = "swiss-action-btn";
        if (c.active) cls += " is-active";
        if (c.secondary) cls += " is-secondary";
        return '<button type="button" class="' + cls + '" data-ctrl="' + escapeHTML(c.id) + '">' + escapeHTML(c.label) + '</button>';
      }).join("");

      html +=
        '<div class="layout-lab">' +
          '<div class="lab-info">' +
            '<div>' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
              '<h2 class="lab-title ' + (slide.magneticTitle ? "magnetic-title" : "") + '">' +
                escapeHTML(slide.title) +
              '</h2>' +
            '</div>' +
            '<div class="lab-body-copy k-fade">' + parasHTML + '</div>' +
            '<div class="lab-quote-box k-fade">' + escapeHTML(slide.quote) + '</div>' +
            (slide.thumb
              ? '<div class="lab-mini-media k-fade">' +
                  '<div class="lab-thumb">' + renderFrame(slide.thumb.src, "") + '</div>' +
                  '<span class="mono-label" style="color:var(--fg-muted); white-space:normal; line-height:1.4;">' + escapeHTML(slide.thumb.label) + '</span>' +
                '</div>'
              : '') +
            '<div class="lab-controls k-fade">' + ctrlsHTML + '</div>' +
          '</div>' +
          '<div class="lab-stage-wrap">' +
            '<div class="lab-telemetry mono-label k-fade">' +
              '<span>' + escapeHTML(slide.telemetryLabel) + '</span>' +
              '<span class="telemetry-readout">' + escapeHTML(slide.telemetryDefault) + '</span>' +
            '</div>' +
            '<div class="lab-canvas-host k-media"></div>' +
            '<div class="lab-stage-caption mono-label k-fade">' +
              '<span>' + escapeHTML(slide.captionLeft) + '</span>' +
              '<span>' + escapeHTML(slide.captionRight) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    /* 7. SCIENTISTS SHOWCASE / DIAL CARDS (SCENES 10, 11, 16) */
    else if (slide.layout === "showcase") {
      var gridClass = slide.columnsCount === 3 ? "showcase-grid-3" : "showcase-grid-2";
      var cards = slide.scientists.map(function (sc) {
        var portraitHTML = "";
        if (sc.images.length === 2) {
          portraitHTML =
            '<div class="scientist-portrait-dual">' +
              renderFrame(sc.images[0], "") +
              renderFrame(sc.images[1], "") +
            '</div>';
        } else {
          portraitHTML =
            '<div class="scientist-portrait-wrap">' +
              renderFrame(sc.images[0], "") +
            '</div>';
        }

        var descP = sc.desc.map(function (d) {
          return '<p>' + escapeHTML(d) + '</p>';
        }).join("");

        return (
          '<article class="scientist-card k-card">' +
            '<div class="scientist-year-bg k-dial-year">' + escapeHTML(sc.yearBg) + '</div>' +
            '<div class="scientist-head">' +
              '<span class="scientist-meta mono-label">' + escapeHTML(sc.meta) + '</span>' +
              '<h3 class="scientist-name">' + escapeHTML(sc.name) + '</h3>' +
              '<span class="scientist-lifespan">' + escapeHTML(sc.lifespan) + '</span>' +
            '</div>' +
            '<div class="scientist-body-split">' +
              portraitHTML +
              '<div class="scientist-desc">' + descP + '</div>' +
            '</div>' +
            '<div class="scientist-foot mono-label">' +
              '<span>' + escapeHTML(sc.footLeft) + '</span>' +
              '<span>' + escapeHTML(sc.footRight) + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      html +=
        '<div class="layout-showcase">' +
          '<div class="section-head">' +
            '<div class="section-head-left">' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
              '<h2 class="section-title"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.title) + '</span></span></h2>' +
            '</div>' +
            '<p class="section-lead k-fade">' + escapeHTML(slide.lead) + '</p>' +
          '</div>' +
          '<div class="' + gridClass + '">' + cards + '</div>' +
        '</div>';
    }

    /* 8. CLASSICAL PHYSICS SYSTEM MATRIX (SCENE 12) */
    else if (slide.layout === "system") {
      var rolesHTML = slide.newtonRoles.map(function (r, idx) {
        return '<li><span class="mono-label accent-text">0' + (idx + 1) + '</span><span>' + escapeHTML(r) + '</span></li>';
      }).join("");

      var branchHTML = slide.branches.map(function (b) {
        return (
          '<div class="branch-cell k-card">' +
            '<div style="display:flex; justify-content:space-between; align-items:center;">' +
              '<span class="mono-label accent-text">' + escapeHTML(b.code) + '</span>' +
              '<span class="mono-label">v ≪ c</span>' +
            '</div>' +
            '<h3 class="branch-title">' + escapeHTML(b.title) + '</h3>' +
            '<p class="branch-desc">' + escapeHTML(b.desc) + '</p>' +
          '</div>'
        );
      }).join("");

      html +=
        '<div class="layout-system">' +
          '<div class="section-head">' +
            '<div class="section-head-left">' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
              '<h2 class="section-title"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.title) + '</span></span></h2>' +
            '</div>' +
            '<p class="section-lead k-fade">' + escapeHTML(slide.lead) + '</p>' +
          '</div>' +
          '<div class="system-content">' +
            '<div class="system-newton-role k-card">' +
              '<div>' +
                '<span class="mono-label accent-text">TRỤ CỘT NỀN TẢNG</span>' +
                '<h3 style="font-size:clamp(1.25rem, 1.7vw, 1.75rem); font-weight:800; margin-top:6px;">' + escapeHTML(slide.newtonRoleTitle) + '</h3>' +
              '</div>' +
              '<ul class="role-list">' + rolesHTML + '</ul>' +
              '<div class="mono-label" style="color:var(--fg-muted); padding-top:1vh; border-top:1px solid var(--grid-line);">' +
                'TỪ QUỸ ĐẠO HÀNH TINH ĐẾN TÀU THỦY, Ô TÔ, MÁY BAY' +
              '</div>' +
            '</div>' +
            '<div class="branch-matrix-2x2">' + branchHTML + '</div>' +
          '</div>' +
        '</div>';
    }

    /* 9A. QUIZ TEXT (SCENES 19 & 20) */
    else if (slide.layout === "quiz-text") {
      var optsHTML = slide.options.map(function (opt, idx) {
        return (
          '<button type="button" class="quiz-option-btn k-card" data-opt-idx="' + idx + '" data-correct="' + (opt.correct ? "1" : "0") + '">' +
            '<div class="quiz-opt-left">' +
              '<span class="quiz-letter">' + escapeHTML(opt.letter) + '.</span>' +
              '<span class="quiz-label">' + escapeHTML(opt.text) + '</span>' +
            '</div>' +
            '<span class="quiz-state-tag mono-label">' + (opt.correct ? "[CHÍNH XÁC]" : "[CHƯA ĐÚNG]") + '</span>' +
          '</button>'
        );
      }).join("");

      html +=
        '<div class="layout-quiz" data-explanation="' + escapeHTML(slide.explanation) + '">' +
          '<canvas class="quiz-fx-canvas"></canvas>' +
          '<div class="quiz-question-block">' +
            '<div>' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.quizNumber) + ' // CLICK ĐÁP ÁN TRỰC TIẾP</span>' +
              '<h2 class="quiz-prompt"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.question) + '</span></span></h2>' +
            '</div>' +
            '<span class="mono-label k-fade" style="color:var(--fg-muted);">CHỌN 1 TRONG 4 ĐÁP ÁN</span>' +
          '</div>' +
          '<div class="quiz-options-text">' + optsHTML + '</div>' +
          '<div class="quiz-feedback-bar">' +
            '<span class="quiz-feedback-msg" style="color:var(--fg-muted);">Hãy click vào phương án A, B, C hoặc D để kiểm tra đáp án.</span>' +
            '<span class="mono-label accent-text">QUIZ TIME • NHÓM 01</span>' +
          '</div>' +
        '</div>';
    }

    /* 9B. QUIZ PORTRAITS (SCENE 21) */
    else if (slide.layout === "quiz-portrait") {
      var pOptsHTML = slide.options.map(function (opt, idx) {
        return (
          '<button type="button" class="quiz-portrait-card k-card" data-opt-idx="' + idx + '" data-correct="' + (opt.correct ? "1" : "0") + '" data-name="' + escapeHTML(opt.name) + '">' +
            '<div class="quiz-portrait-top">' +
              '<span class="quiz-letter" style="font-size:1.35rem;">' + escapeHTML(opt.letter) + '</span>' +
              '<span class="mono-label quiz-badge-status">CHÂN DUNG ' + escapeHTML(opt.letter) + '</span>' +
            '</div>' +
            renderFrame(opt.image, "") +
            '<div class="quiz-portrait-reveal">Click để chọn đáp án ' + escapeHTML(opt.letter) + '</div>' +
          '</button>'
        );
      }).join("");

      html +=
        '<div class="layout-quiz" data-explanation="' + escapeHTML(slide.explanation) + '">' +
          '<canvas class="quiz-fx-canvas"></canvas>' +
          '<div class="quiz-question-block">' +
            '<div>' +
              '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.quizNumber) + ' // THỬ THÁCH NHẬN DIỆN CHÂN DUNG</span>' +
              '<h2 class="quiz-prompt"><span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.question) + '</span></span></h2>' +
            '</div>' +
            '<span class="mono-label k-fade" style="color:var(--fg-muted);">04 NHÀ VẬT LÍ VĨ ĐẠI</span>' +
          '</div>' +
          '<div class="quiz-options-portraits">' + pOptsHTML + '</div>' +
          '<div class="quiz-feedback-bar">' +
            '<span class="quiz-feedback-msg" style="color:var(--fg-muted);">Click vào bức chân dung của Michael Faraday trong 4 thẻ A, B, C, D.</span>' +
            '<span class="mono-label accent-text">QUIZ TIME • NHÓM 01</span>' +
          '</div>' +
        '</div>';
    }

    /* 10. FINALE + SANDBOX (SCENE 22) */
    else if (slide.layout === "finale") {
      var srcHTML = slide.sources.map(function (s, i) {
        return '<span class="' + (i === 0 ? "mono-label accent-text" : "mono-label") + '">' + escapeHTML(s) + '</span>';
      }).join("");

      html +=
        '<div class="layout-finale">' +
          '<div class="finale-sandbox-host"></div>' +
          '<div class="finale-overlay-top">' +
            '<span class="section-eyebrow mono-label k-fade">' + escapeHTML(slide.eyebrow) + '</span>' +
            '<h2 class="finale-thankyou">' +
              '<span class="line-mask"><span class="k-line" style="display:block;">' + escapeHTML(slide.thankyou) + '</span></span>' +
            '</h2>' +
            '<p class="finale-invite k-fade">' + escapeHTML(slide.invite) + '</p>' +
          '</div>' +
          '<div class="finale-overlay-bottom k-fade">' +
            '<div class="finale-sources">' + srcHTML + '</div>' +
            '<div class="finale-actions">' +
              '<button type="button" class="swiss-action-btn is-active" data-ctrl="sandbox-rain">[THẢ MƯA CÔNG THỨC]</button>' +
              '<button type="button" class="swiss-action-btn is-secondary" data-ctrl="sandbox-clear">[DỌN SÂN KHẤU]</button>' +
              '<button type="button" class="swiss-action-btn is-secondary" data-action="restart-deck">[VỀ CẢNH 01]</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    html += "</div>";
    return html;
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE QUIZ WIRING (SCENES 19–21)
     ------------------------------------------------------------------------ */
  function bindSceneInteractions(layerEl, slide) {
    // Restart button on Finale
    var restartBtn = layerEl.querySelector('[data-action="restart-deck"]');
    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        goToScene(0);
      });
    }

    if (slide.layout !== "quiz-text" && slide.layout !== "quiz-portrait") return;

    var quizWrap = layerEl.querySelector(".layout-quiz");
    var fxCanvas = layerEl.querySelector(".quiz-fx-canvas");
    var msgEl = layerEl.querySelector(".quiz-feedback-msg");
    var explanation = quizWrap ? quizWrap.getAttribute("data-explanation") : "";
    var buttons = layerEl.querySelectorAll("[data-opt-idx]");

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        var isCorrect = btn.getAttribute("data-correct") === "1";
        var wrapRect = quizWrap.getBoundingClientRect();
        var btnRect = btn.getBoundingClientRect();
        var ox = (e.clientX || (btnRect.left + btnRect.width / 2)) - wrapRect.left;
        var oy = (e.clientY || (btnRect.top + btnRect.height / 2)) - wrapRect.top;

        if (isCorrect) {
          btn.classList.remove("is-wrong");
          btn.classList.add("is-correct");
          if (msgEl) {
            msgEl.textContent = explanation;
            msgEl.style.color = "#F2EFE9";
          }
          // Reveal all portrait names on Scene 21 once solved
          if (slide.layout === "quiz-portrait") {
            buttons.forEach(function (b) {
              var rev = b.querySelector(".quiz-portrait-reveal");
              var badge = b.querySelector(".quiz-badge-status");
              if (rev) rev.textContent = b.getAttribute("data-name");
              if (badge && b.getAttribute("data-correct") === "1") {
                badge.textContent = "ĐÁP ÁN ĐÚNG";
                badge.style.color = "#51CF66";
              }
            });
          }
          if (window.PhysicsDemos) {
            window.PhysicsDemos.triggerQuizParticles(fxCanvas, ox, oy, true);
          }
        } else {
          btn.classList.add("is-wrong");
          if (slide.layout === "quiz-portrait") {
            var revWrong = btn.querySelector(".quiz-portrait-reveal");
            if (revWrong) revWrong.textContent = "Chưa đúng — Đây là " + btn.getAttribute("data-name");
          }
          if (msgEl) {
            msgEl.textContent = "Chưa chính xác! Hãy thử chọn lại một phương án khác.";
            msgEl.style.color = "#FF4D00";
          }
          if (window.gsap) {
            window.gsap.fromTo(btn, { x: -8 }, { x: 0, duration: 0.4, ease: "elastic.out(1.2, 0.3)" });
          }
          if (window.PhysicsDemos) {
            window.PhysicsDemos.triggerQuizParticles(fxCanvas, ox, oy, false);
          }
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     HUD, PRESENTER NOTES & OVERVIEW GRID SYNC
     ------------------------------------------------------------------------ */
  function syncHUD(index) {
    var slide = slides[index];
    if (!slide) return;

    hudIndex.textContent = pad2(index + 1);
    hudTotal.textContent = pad2(totalSlides);
    hudSectionTag.textContent = slide.sectionTag;
    hudSpeaker.textContent = slide.speaker;
    hudEraLabel.textContent = slide.eraLabel;
    hudProgressFill.style.width = (((index + 1) / totalSlides) * 100).toFixed(2) + "%";

    // Sync Presenter Notes
    if (slide.notes) {
      notesSpeaker.textContent = slide.notes.speaker;
      notesSceneTitle.textContent = "Cảnh " + pad2(index + 1) + " — " + slide.shortTitle;
      notesBody.textContent = slide.notes.text;
      notesCue.textContent = slide.notes.cue;
      notesIndex.textContent = pad2(index + 1) + " / " + pad2(totalSlides);
    }

    // Highlight active tile in Overview Grid
    var tiles = overviewGrid.querySelectorAll(".overview-tile");
    tiles.forEach(function (t, i) {
      t.classList.toggle("is-current", i === index);
    });
  }

  function buildOverviewGrid() {
    var html = slides.map(function (s, idx) {
      var pol = s.theme === "dark" ? "DARK • II" : "LIGHT • I";
      return (
        '<button type="button" class="overview-tile ' + (idx === 0 ? "is-current" : "") + '" data-jump="' + idx + '">' +
          '<div class="overview-tile-top">' +
            '<span class="overview-num">' + pad2(idx + 1) + '</span>' +
            '<span class="overview-polarity">' + pol + '</span>' +
          '</div>' +
          '<div class="overview-tile-title">' + escapeHTML(s.shortTitle) + '</div>' +
          '<div class="overview-tile-cat">' + escapeHTML(s.speaker) + '</div>' +
        '</button>'
      );
    }).join("");

    overviewGrid.innerHTML = html;
    overviewGrid.querySelectorAll(".overview-tile").forEach(function (tile) {
      tile.addEventListener("click", function () {
        var target = parseInt(tile.getAttribute("data-jump"), 10);
        toggleOverview(false);
        goToScene(target);
      });
    });
  }

  function toggleNotes(force) {
    notesOpen = typeof force === "boolean" ? force : !notesOpen;
    notesPanel.classList.toggle("is-open", notesOpen);
    notesPanel.setAttribute("aria-hidden", notesOpen ? "false" : "true");
    btnNotes.classList.toggle("is-active", notesOpen);
  }

  function toggleOverview(force) {
    overviewOpen = typeof force === "boolean" ? force : !overviewOpen;
    overviewOverlay.classList.toggle("is-open", overviewOpen);
    overviewOverlay.setAttribute("aria-hidden", overviewOpen ? "false" : "true");
    btnOverview.classList.toggle("is-active", overviewOpen);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  /* ------------------------------------------------------------------------
     244+ FPS CANVAS 2D CURTAIN BRIDGE (ZERO DOM THRASHING DURING FLIGHT)
     - Curtain renders 100% on pre-allocated 1920x1080 #fx-curtain Canvas 2D
     - DOM swap & theme switch happen instantaneously at p = 0.50 behind opaque curtain
     - CSS GPU @keyframes uiRiseIn staggers incoming cards as Phase 2 opens
     ------------------------------------------------------------------------ */
  function preloadAllImages() {
    var seen = {};
    function add(src) {
      if (!src || seen[src]) return;
      seen[src] = true;
      var img = new Image();
      img.decoding = "async";
      img.src = src;
    }
    slides.forEach(function (s) {
      if (s.image && s.image.src) add(s.image.src);
      if (s.thumb && s.thumb.src) add(s.thumb.src);
      if (s.images) s.images.forEach(function (i) { add(typeof i === "string" ? i : i.src); });
      if (s.columns) s.columns.forEach(function (c) { add(c.image); });
      if (s.scientists) s.scientists.forEach(function (sc) {
        if (sc.images) sc.images.forEach(add);
      });
      if (s.options) s.options.forEach(function (o) { add(o.image); });
    });
  }

  function animateInnerElements() {
    // Handled purely via GPU CSS @keyframes (.is-entering) for zero JS overhead!
  }

  function goToScene(targetIndex) {
    if (isAnimating) return;
    if (targetIndex < 0 || targetIndex >= totalSlides) return;
    if (targetIndex === currentIndex) return;

    isAnimating = true;
    var prevIndex = currentIndex;
    var prevSlide = slides[prevIndex];
    var nextSlide = slides[targetIndex];
    var dir = targetIndex > prevIndex ? 1 : -1;

    if (window.PhysicsDemos) window.PhysicsDemos.destroy();

    var outLayer = activeLayerKey === "a" ? layerA : layerB;
    var inLayer = activeLayerKey === "a" ? layerB : layerA;
    activeLayerKey = activeLayerKey === "a" ? "b" : "a";
    currentIndex = targetIndex;

    // Pick unique transition: forward uses target slide's unique key; backward uses outgoing slide's unique key
    var transKey = prevSlide.theme !== nextSlide.theme
      ? "t13_singularity"
      : (dir > 0 ? nextSlide.transition : prevSlide.transition);

    // Pre-build incoming HTML while still hidden so midpoint swap takes < 0.2ms
    inLayer.classList.remove("is-active", "is-entering");
    inLayer.innerHTML = buildSceneHTML(nextSlide);
    bindSceneInteractions(inLayer, nextSlide);

    if (window.FXCurtain && window.FXCurtain.play) {
      window.FXCurtain.play({
        type: transKey,
        targetIndex: targetIndex,
        onMidpoint: function () {
          // 100% occluded by #fx-curtain at p = 0.50 -> swap instantaneously!
          document.documentElement.setAttribute("data-theme", nextSlide.theme);
          syncHUD(targetIndex);

          outLayer.classList.remove("is-active", "is-entering");
          outLayer.innerHTML = "";

          inLayer.classList.add("is-active", "is-entering");
        },
        onComplete: function () {
          inLayer.classList.remove("is-entering");
          if (nextSlide.demoId && window.PhysicsDemos) {
            window.PhysicsDemos.mount(nextSlide.demoId, inLayer);
          }
          isAnimating = false;
        }
      });
    } else {
      document.documentElement.setAttribute("data-theme", nextSlide.theme);
      syncHUD(targetIndex);
      outLayer.classList.remove("is-active");
      outLayer.innerHTML = "";
      inLayer.classList.add("is-active");
      if (nextSlide.demoId && window.PhysicsDemos) {
        window.PhysicsDemos.mount(nextSlide.demoId, inLayer);
      }
      isAnimating = false;
    }
  }

  /* ------------------------------------------------------------------------
     PRELOADER — silky ink curtain lift + Cover settle
     ------------------------------------------------------------------------ */
  function runPreloader() {
    preloadAllImages();

    var preloader = document.getElementById("preloader");
    var chars = document.querySelectorAll("#preloader-word .char");
    var sub = document.getElementById("preloader-sub");
    var bar = document.getElementById("preloader-bar");
    var countEl = document.getElementById("preloader-count");
    var curtainMain = preloader.querySelector(".curtain-main");
    var curtainTop = preloader.querySelector(".curtain-top");
    var preloaderInner = preloader.querySelector(".preloader-inner");

    var firstSlide = slides[0];
    document.documentElement.setAttribute("data-theme", firstSlide.theme);
    layerA.innerHTML = buildSceneHTML(firstSlide);
    layerA.classList.add("is-active");
    bindSceneInteractions(layerA, firstSlide);
    syncHUD(0);

    if (!window.gsap) {
      preloader.style.display = "none";
      return;
    }

    var gsap = window.gsap;
    var counterObj = { val: 0 };
    var wrapA = layerA.querySelector(".scene-wrap");

    gsap.set(chars, { yPercent: 115, force3D: true });
    gsap.set(sub, { yPercent: 120, opacity: 0, force3D: true });
    gsap.set(wrapA, { scale: 1.06, force3D: true });
    animateInnerElements(layerA, 1.85);

    var tl = gsap.timeline({
      onComplete: function () {
        preloader.style.display = "none";
        preloader.setAttribute("aria-hidden", "true");
      }
    });

    tl.to(chars, { yPercent: 0, duration: 0.85, stagger: 0.07, ease: "expo.out", force3D: true }, 0.08)
      .to(sub, { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", force3D: true }, 0.45)
      .to(bar, { scaleX: 1, duration: 1.15, ease: "expo.inOut", force3D: true }, 0.08)
      .to(counterObj, {
        val: 100, duration: 1.15, ease: "expo.inOut",
        onUpdate: function () {
          var v = Math.round(counterObj.val);
          countEl.textContent = v < 10 ? "00" + v : (v < 100 ? "0" + v : "100");
        }
      }, 0.08)
      .to(chars, { yPercent: -115, duration: 0.48, stagger: 0.03, ease: "power3.in", force3D: true }, 1.32)
      .to(preloaderInner, { opacity: 0, duration: 0.35, ease: "power2.in" }, 1.50)
      .to(curtainMain, { scaleY: 0, duration: 0.82, ease: "expo.inOut", force3D: true }, 1.60)
      .to(curtainTop, { scaleY: 0, duration: 0.82, ease: "expo.inOut", force3D: true }, 1.68)
      .to(wrapA, { scale: 1, duration: 1.05, ease: "expo.out", force3D: true, clearProps: "transform" }, 1.72);
  }

  /* ------------------------------------------------------------------------
     KEYBOARD & HUD CONTROLS (STRICT NO-SCROLL STAGE)
     ------------------------------------------------------------------------ */
  function bindGlobalControls() {
    btnPrev.addEventListener("click", function () { goToScene(currentIndex - 1); });
    btnNext.addEventListener("click", function () { goToScene(currentIndex + 1); });
    btnOverview.addEventListener("click", function () { toggleOverview(); });
    btnCloseOverview.addEventListener("click", function () { toggleOverview(false); });
    btnNotes.addEventListener("click", function () { toggleNotes(); });
    btnCloseNotes.addEventListener("click", function () { toggleNotes(false); });
    btnFullscreen.addEventListener("click", toggleFullscreen);

    // Block mouse wheel scrolling on the presentation stage
    window.addEventListener("wheel", function (e) {
      if (e.target && e.target.closest && e.target.closest(".notes-body")) return;
      e.preventDefault();
    }, { passive: false });

    window.addEventListener("keydown", function (e) {
      var key = e.key;

      if (key === "Escape") {
        if (overviewOpen) { toggleOverview(false); return; }
        if (notesOpen) { toggleNotes(false); return; }
      }

      if (key === "g" || key === "G") {
        e.preventDefault();
        toggleOverview();
        return;
      }

      if (key === "n" || key === "N") {
        e.preventDefault();
        toggleNotes();
        return;
      }

      if (key === "f" || key === "F") {
        e.preventDefault();
        toggleFullscreen();
        return;
      }

      if (overviewOpen) return;

      if (key === "Enter" || key === " " || key === "ArrowRight" || key === "PageDown") {
        e.preventDefault();
        if (document.activeElement && document.activeElement.tagName === "BUTTON") {
          document.activeElement.blur();
        }
        goToScene(currentIndex + 1);
      } else if (key === "ArrowLeft" || key === "Backspace" || key === "PageUp") {
        e.preventDefault();
        goToScene(currentIndex - 1);
      } else if (key === "Home") {
        e.preventDefault();
        goToScene(0);
      } else if (key === "End") {
        e.preventDefault();
        goToScene(totalSlides - 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  function init() {
    if (window.gsap && window.gsap.ticker) {
      window.gsap.ticker.lagSmoothing(0);
    }
    buildOverviewGrid();
    bindGlobalControls();
    runPreloader();
  }

  // Expose minimal controller hook for testing & keyboard automation
  window.PresentationApp = {
    goToScene: goToScene,
    getCurrentIndex: function () { return currentIndex; },
    toggleOverview: toggleOverview,
    toggleNotes: toggleNotes
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
