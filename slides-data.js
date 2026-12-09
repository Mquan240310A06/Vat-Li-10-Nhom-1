/* ==========================================================================
   SLIDES DATA — 22 CẢNH THUYẾT TRÌNH VẬT LÍ HỌC (NHÓM 1)
   100% Nội dung gốc từ 33 slide • Lời dẫn Minh Quân & Tuấn Minh • Quiz Data
   ========================================================================== */

window.SLIDES_DATA = [
  /* ------------------------------------------------------------------------
     CẢNH 01 — BÌA THUYẾT TRÌNH
     ------------------------------------------------------------------------ */
  {
    id: 1,
    theme: "light",
    transition: "t21_monoliths3d",
    layout: "cover",
    sectionTag: "MỞ ĐẦU — TRIỂN LÃM LỊCH SỬ VẬT LÍ",
    eraLabel: "585 TCN — THẾ KỈ XXI",
    speaker: "MINH QUÂN & TUẤN MINH",
    shortTitle: "Bìa: Sơ lược sự phát triển Vật lí học",
    kicker: "CHUYÊN ĐỀ VẬT LÍ 10 • NHÓM 01",
    editionMeta: "BIÊN TẬP TỪ 33 SLIDE GỐC • 22 CẢNH TƯƠNG TÁC",
    titleLines: [
      "SƠ LƯỢC VỀ SỰ",
      "PHÁT TRIỂN CỦA",
      "VẬT LÍ HỌC"
    ],
    titleAccent: "Hành trình từ tư duy triết học đến khám phá vũ trụ",
    subtitle: "Từ những suy tư tự nhiên cổ đại bên bờ Địa Trung Hải, qua cuộc cách mạng thực nghiệm tại Tháp nghiêng Pisa, đến thuyết tương đối và thế giới lượng tử.",
    metaItems: [
      "ĐƠN VỊ: NHÓM 1 — LỚP 10",
      "ĐẠI DIỆN: MINH QUÂN & TUẤN MINH",
      "CẤU TRÚC: 02 PHẦN • 05 MÔ PHỎNG • 03 QUIZ"
    ],
    images: [
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-1280px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg", caption: "FIG. 01 — GALILEO GALILEI" },
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg", caption: "FIG. 02 — ISAAC NEWTON" },
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg", caption: "FIG. 03 — ALBERT EINSTEIN" }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "MỞ MÀN Đĩnh ĐẠC • DỪNG 2 GIÂY SAU KHI PRELOADER MỞ",
      text: "Xin kính chào cô giáo và toàn thể các bạn! Hôm nay, Nhóm 1 xin mời cô và các bạn bước vào một không gian triển lãm tương tác đặc biệt mang tên: 'Sơ lược về sự phát triển của Vật lí học — Hành trình từ tư duy triết học đến khám phá vũ trụ'."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 02 — GIỚI THIỆU NHÓM 1
     ------------------------------------------------------------------------ */
  {
    id: 2,
    theme: "light",
    transition: "t01_ribbons",
    layout: "team",
    sectionTag: "GIỚI THIỆU — ĐỘI NGŨ THỰC HIỆN NHÓM 1",
    eraLabel: "NHÓM 1 • 04 THÀNH VIÊN",
    speaker: "MINH QUÂN",
    shortTitle: "Giới thiệu thành viên Nhóm 1",
    greeting: "“Chào các bạn và cô giáo! Sau đây là bài thuyết trình của nhóm mình.”",
    representatives: "Minh Quân & Tuấn Minh",
    members: [
      {
        num: "01",
        name: "Nguyễn Trần Đăng Quang",
        role: "Editor + Team leader",
        isLeader: true,
        tag: "ĐỊNH HƯỚNG & BIÊN TẬP NỘI DUNG"
      },
      {
        num: "02",
        name: "Phan Nguyễn Minh Quân",
        role: "Data collector",
        isLeader: false,
        tag: "ĐẠI DIỆN THUYẾT TRÌNH (PHẦN I)"
      },
      {
        num: "03",
        name: "Nguyễn Phú Quang",
        role: "Data collector",
        isLeader: false,
        tag: "THU THẬP TƯ LIỆU LỊCH SỬ"
      },
      {
        num: "04",
        name: "Vũ Nguyễn Tuấn Minh",
        role: "Data collector",
        isLeader: false,
        tag: "ĐẠI DIỆN THUYẾT TRÌNH (PHẦN II & QUIZ)"
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "GIỚI THIỆU RÕ RÀNG TỪNG THÀNH VIÊN",
      text: "Chào các bạn và cô giáo! Sau đây là bài thuyết trình của nhóm mình. Đại diện thuyết trình hôm nay là mình — Minh Quân — cùng bạn Tuấn Minh. Nhóm 1 gồm 4 thành viên: bạn Nguyễn Trần Đăng Quang đảm nhiệm vai trò Editor kiêm Team leader; cùng 3 Data collector là mình (Phan Nguyễn Minh Quân), bạn Nguyễn Phú Quang và bạn Vũ Nguyễn Tuấn Minh."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 03 — CHƯƠNG I: VẬT LÍ THỰC NGHIỆM & CỔ ĐIỂN
     ------------------------------------------------------------------------ */
  {
    id: 3,
    theme: "light",
    transition: "t02_iris",
    layout: "chapter",
    sectionTag: "PHẦN I — VẬT LÍ THỰC NGHIỆM & CỔ ĐIỂN",
    eraLabel: "585 TCN — CUỐI THẾ KỈ XIX",
    speaker: "MINH QUÂN",
    shortTitle: "Phần I: Vật lí Thực nghiệm & Cổ điển",
    roman: "Phần I",
    watermark: "I",
    title: "VẬT LÍ THỰC NGHIỆM & CỔ ĐIỂN",
    subtitle: "Những nền móng đầu tiên của khoa học hiện đại.",
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/1280px-Italy_-_Pisa_-_Leaning_Tower.jpg",
      caption: "THÁP NGHIÊNG PISA — BIỂU TƯỢNG CỦA PHƯƠNG PHÁP THỰC NGHIỆM"
    },
    metaNote: "TỪ TRIẾT HỌC TỰ NHIÊN ĐẾN CƠ HỌC, NHIỆT HỌC & ĐIỆN TỪ HỌC",
    notes: {
      speaker: "MINH QUÂN",
      cue: "NHẤN MẠNH SỰ CHUYỂN MÌNH CỦA KHOA HỌC",
      text: "Chúng ta cùng mở đầu với Phần I: Vật lí Thực nghiệm và Cổ điển — nơi nhân loại đặt những viên gạch nền móng đầu tiên cho tòa lâu đài khoa học hiện đại."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 04 — CÁC GIAI ĐOẠN PHÁT TRIỂN CHÍNH
     ------------------------------------------------------------------------ */
  {
    id: 4,
    theme: "light",
    transition: "t03_truchet",
    layout: "columns-3",
    sectionTag: "PHẦN I — TIẾN TRÌNH LỊCH SỬ",
    eraLabel: "03 GIAI ĐOẠN PHÁT TRIỂN CHÍNH",
    speaker: "MINH QUÂN",
    shortTitle: "3 giai đoạn phát triển chính của Vật lí",
    eyebrow: "BẢN ĐỒ TIẾN TRÌNH // LỊCH SỬ VẬT LÍ",
    title: "CÁC GIAI ĐOẠN PHÁT TRIỂN CHÍNH",
    lead: "Ba bước ngoặt phương pháp luận định hình cách con người nhận thức tự nhiên.",
    columns: [
      {
        index: "GIAI ĐOẠN 01",
        era: "585 TCN – Thế kỉ XVI",
        title: "Quan sát & Suy luận",
        sub: "Triết học tự nhiên cổ đại",
        desc: "Các nhà triết học tự nhiên dựa trên quan sát trực quan và suy luận chủ quan để giải thích thế giới, tiêu biểu là Aristotle và Pythagoras.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/1280px-Aristotle_Altemps_Inv8575.jpg",
        imgCaption: "ARISTOTLE & PYTHAGORAS",
        foot: "THIẾU KIỂM CHỨNG THỰC NGHIỆM"
      },
      {
        index: "GIAI ĐOẠN 02",
        era: "Thế kỉ XVII – Thế kỉ XIX",
        title: "Vật lí Thực nghiệm",
        sub: "Kỉ nguyên Vật lí Cổ điển",
        desc: "Dùng phương pháp thực nghiệm có kiểm soát để kiểm chứng lí thuyết khoa học — cuộc cách mạng tư duy được mở đầu bởi Galileo Galilei.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-1280px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg",
        imgCaption: "GALILEO GALILEI (1564–1642)",
        foot: "THỰC NGHIỆM KIỂM CHỨNG LÍ THUYẾT"
      },
      {
        index: "GIAI ĐOẠN 03",
        era: "Cuối Thế kỉ XIX – Nay",
        title: "Lí thuyết & Thực nghiệm",
        sub: "Kỉ nguyên Vật lí Hiện đại",
        desc: "Vật lí hiện đại kết hợp chặt chẽ giữa mô hình toán học sâu sắc và các thiết bị thực nghiệm tối tân để khám phá thế giới vi mô lẫn vũ trụ vĩ mô.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
        imgCaption: "CHÂN TRỜI SỰ KIỆN & HẠT CƠ BẢN",
        foot: "TOÁN HỌC + THỰC NGHIỆM TỐI TÂN"
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "ĐI QUA 3 CỘT TỪ TRÁI SANG PHẢI",
      text: "Lịch sử vật lí chia làm 3 giai đoạn lớn: Từ năm 585 TCN đến thế kỉ XVI là thời kì Tiền vật lí — các triết gia như Aristotle, Pythagoras chủ yếu quan sát và suy luận chủ quan. Từ thế kỉ XVII đến XIX là giai đoạn Vật lí thực nghiệm do Galilei mở đường. Và từ cuối thế kỉ XIX đến nay là Vật lí hiện đại, kết hợp chặt chẽ mô hình toán học với thực nghiệm tối tân."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 05 — BÌNH MINH PHƯƠNG PHÁP THỰC NGHIỆM (GALILEI)
     ------------------------------------------------------------------------ */
  {
    id: 5,
    theme: "light",
    transition: "t04_voxels3d",
    layout: "split-feature",
    sectionTag: "PHẦN I — CÁCH MẠNG PHƯƠNG PHÁP LUẬN",
    eraLabel: "GALILEO GALILEI • 1564–1642",
    speaker: "MINH QUÂN",
    shortTitle: "Bình minh phương pháp thực nghiệm — Galilei",
    watermark: "1564",
    eyebrow: "BƯỚC NGOẶT THẾ KỈ XVII",
    headline: "BÌNH MINH PHƯƠNG PHÁP THỰC NGHIỆM",
    years: "Galileo Galilei (1564–1642) — Cha đẻ phương pháp thực nghiệm",
    points: [
      {
        label: "QUAN NIỆM CŨ TRƯỚC THẾ KỈ XVII (ARISTOTLE)",
        text: "Suốt gần hai thiên niên kỉ, quan niệm của Aristotle thống trị tư duy châu Âu: “Vật nặng rơi nhanh hơn vật nhẹ”.",
        accent: false
      },
      {
        label: "THÍ NGHIỆM THÁP NGHIÊNG PISA CỦA GALILEI",
        text: "Galileo Galilei tiến hành kiểm chứng thực tế tại Tháp nghiêng Pisa, chứng minh rằng nếu loại bỏ sức cản không khí, mọi vật đều rơi với cùng một gia tốc bất kể khối lượng.",
        accent: true
      }
    ],
    quote: "“Thực nghiệm — chứ không phải uy quyền chủ quan — mới là phán quyết tối cao của chân lí khoa học.”",
    images: [
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff/lossy-page1-1280px-Galileo_Galilei_%281564-1642%29_RMG_BHC2700.tiff.jpg", caption: "GALILEO GALILEI (1564–1642)" },
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/1280px-Italy_-_Pisa_-_Leaning_Tower.jpg", caption: "THÁP NGHIÊNG PISA, Ý" }
    ],
    metaLeft: "PHƯƠNG PHÁP THỰC NGHIỆM",
    metaRight: "g ≈ 9.81 m/s²",
    notes: {
      speaker: "MINH QUÂN",
      cue: "TẠO SỰ ĐỐI LẬP GIỮA ARISTOTLE VÀ GALILEI",
      text: "Trước thế kỉ XVII, ai cũng tin lời Aristotle rằng vật nặng phải rơi nhanh hơn vật nhẹ. Nhưng Galileo Galilei — cha đẻ của phương pháp thực nghiệm — đã đặt câu hỏi ngược lại và dùng thí nghiệm tại Tháp nghiêng Pisa để chứng minh: nếu loại bỏ sức cản không khí, mọi vật rơi cùng một gia tốc bất kể nặng nhẹ. Ngay cảnh tiếp theo, chúng mình sẽ kiểm chứng trực tiếp!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 06 — MÔ PHỎNG MATTER.JS THÁP NGHIÊNG PISA
     ------------------------------------------------------------------------ */
  {
    id: 6,
    theme: "light",
    transition: "t05_slam",
    layout: "lab",
    demoId: "pisa",
    sectionTag: "PHẦN I — PHÒNG THÍ NGHIỆM TƯƠNG TÁC 01",
    eraLabel: "THÍ NGHIỆM RƠI TỰ DO • MATTER.JS",
    speaker: "MINH QUÂN",
    shortTitle: "Mô phỏng Matter.js: Thí nghiệm Tháp nghiêng Pisa",
    eyebrow: "MÔ PHỎNG VẬT LÍ THỜI GIAN THỰC // MATTER.JS",
    title: "THÍ NGHIỆM RƠI TỰ DO TẠI THÁP PISA",
    paragraphs: [
      "So sánh chuyển động rơi của Quả cầu sắt (10 kg) và Lông vũ (0.01 kg) từ đỉnh Tháp nghiêng Pisa.",
      "Trong môi trường có không khí, lực cản khí động học làm lông vũ rơi chậm. Khi rút hết không khí (chân không), cả hai chạm đất cùng một khoảnh khắc!"
    ],
    quote: "Gia tốc rơi tự do g không phụ thuộc vào khối lượng vật rơi khi không có sức cản môi trường.",
    thumb: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg/1280px-Italy_-_Pisa_-_Leaning_Tower.jpg", label: "ĐỊA ĐIỂM: PISA, ITALY • ĐỘ CAO MÔ PHỎNG: 56M" },
    controls: [
      { id: "pisa-air", label: "[CÓ KHÔNG KHÍ]", active: true },
      { id: "pisa-vacuum", label: "[CHÂN KHÔNG]", active: false },
      { id: "pisa-drop", label: "[THẢ LẠI]", secondary: true }
    ],
    telemetryLabel: "TRẠNG THÁI BUỒNG THỬ NGHIỆM",
    telemetryDefault: "MÔI TRƯỜNG: CÓ SỨC CẢN KHÔNG KHÍ",
    captionLeft: "QUẢ CẦU SẮT (10 KG) vs LÔNG VŨ (0.01 KG)",
    captionRight: "ENGINE: MATTER.JS RIGID BODY",
    notes: {
      speaker: "MINH QUÂN",
      cue: "BẤM NÚT [CÓ KHÔNG KHÍ] RỒI CHUYỂN SANG [CHÂN KHÔNG] TRÊN SÂN KHẤU",
      text: "(Thao tác trực tiếp trên màn hình) Cô và các bạn hãy quan sát: ở chế độ 'Có không khí', quả cầu sắt chạm đất trước còn lông vũ lơ lửng vì sức cản không khí. Bây giờ mình chuyển sang chế độ 'Chân không' và bấm 'Thả lại'... Cả quả cầu sắt lẫn lông vũ đều rơi song song và chạm đất cùng một lúc! Đây chính là chiến thắng lịch sử của phương pháp thực nghiệm."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 07 — NHỮNG THÀNH TỰU ĐỊNH HÌNH KỈ NGUYÊN
     ------------------------------------------------------------------------ */
  {
    id: 7,
    theme: "light",
    transition: "t06_escher",
    layout: "columns-3",
    sectionTag: "PHẦN I — BA TRỤ CỘT KỈ NGUYÊN CỔ ĐIỂN",
    eraLabel: "THẾ KỈ XVII — THẾ KỈ XIX",
    speaker: "MINH QUÂN",
    shortTitle: "Những thành tựu định hình kỉ nguyên cổ điển",
    eyebrow: "BA CUỘC CÁCH MẠNG KHOA HỌC — KĨ THUẬT",
    title: "NHỮNG THÀNH TỰU ĐỊNH HÌNH KỈ NGUYÊN",
    lead: "Từ quy luật vận hành vũ trụ đến động cơ hơi nước và kỉ nguyên điện năng.",
    columns: [
      {
        index: "TRỤ CỘT 01",
        era: "THẾ KỈ XVII",
        title: "Cơ học Newton",
        sub: "Nền tảng Vật lí Cổ điển",
        desc: "Định luật vạn vật hấp dẫn & 3 định luật chuyển động của Isaac Newton đặt nền móng vững chắc cho vật lí cổ điển, giải thích sự vận động của cả vũ trụ.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg",
        imgCaption: "SIR ISAAC NEWTON",
        foot: "F = ma • VẠN VẬT HẤP DẪN"
      },
      {
        index: "TRỤ CỘT 02",
        era: "NĂM 1765 — TK XVIII",
        title: "Nhiệt động lực học",
        sub: "Cách mạng Công nghiệp lần thứ nhất",
        desc: "Nghiên cứu về nhiệt lượng và công cơ học mở đường cho cuộc Cách mạng Công nghiệp — dấu mốc rực rỡ khi James Watt hoàn thiện máy hơi nước năm 1765.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Watt_James_von_Breda.jpg/1280px-Watt_James_von_Breda.jpg",
        imgCaption: "JAMES WATT (1765)",
        foot: "MÁY HƠI NƯỚC & CÔNG NGHIỆP CƠ KHÍ"
      },
      {
        index: "TRỤ CỘT 03",
        era: "THẾ KỈ XIX",
        title: "Điện từ học",
        sub: "Cách mạng Công nghiệp lần thứ hai",
        desc: "Thế kỉ XIX bùng nổ những khám phá về dòng điện và từ trường, trực tiếp dẫn tới sự ra đời của pin, động cơ điện và máy phát điện.",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Michael_Faraday_sitting_crop.jpg",
        imgCaption: "KỈ NGUYÊN ĐIỆN TỪ HỌC",
        foot: "PIN • ĐỘNG CƠ ĐIỆN • MÁY PHÁT ĐIỆN"
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "LIÊN HỆ VẬT LÍ VỚI CÁC CUỘC CÁCH MẠNG CÔNG NGHIỆP",
      text: "Nhờ phương pháp thực nghiệm, Vật lí cổ điển đạt 3 thành tựu rực rỡ: Một là Cơ học Newton với định luật vạn vật hấp dẫn và 3 định luật chuyển động giải thích cả vũ trụ. Hai là Nhiệt động lực học gắn liền với máy hơi nước James Watt năm 1765, mở ra Cách mạng công nghiệp. Và ba là Điện từ học thế kỉ XIX, khai sinh ra pin, động cơ điện và máy phát điện."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 08 — GƯƠNG SÁNG KHOA HỌC: MICHAEL FARADAY
     ------------------------------------------------------------------------ */
  {
    id: 8,
    theme: "light",
    transition: "t07_fourier",
    layout: "split-feature",
    sectionTag: "PHẦN I — GƯƠNG SÁNG KHOA HỌC",
    eraLabel: "MICHAEL FARADAY • 1791–1867",
    speaker: "MINH QUÂN",
    shortTitle: "Gương sáng khoa học: Michael Faraday (1791–1867)",
    watermark: "1831",
    eyebrow: "NGHỊ LỰC PHI THƯỜNG & TINH THẦN TỰ HỌC",
    headline: "MICHAEL FARADAY",
    years: "1791 – 1867 • Nhà hóa học, vật lí học người Anh lỗi lạc",
    points: [
      {
        label: "NGHỊ LỰC VƯỢT LÊN HOÀN CẢNH NGHÈO KHÓ",
        text: "Sinh ra trong gia đình nghèo khó, phải sớm nghỉ học để đi làm phụ giúp gia đình, nhưng với nghị lực phi thường và tinh thần tự học không ngừng nghỉ, ông đã vươn lên trở thành một nhà bác học vĩ đại.",
        accent: false
      },
      {
        label: "PHÁT MINH QUAN TRỌNG NHẤT: CẢM ỨNG ĐIỆN TỪ (1831)",
        text: "Năm 1831, Faraday khám phá ra hiện tượng cảm ứng điện từ — tạo cơ sở khoa học trực tiếp để chế tạo máy phát điện, mở đầu cho kỉ nguyên điện năng của văn minh nhân loại.",
        accent: true
      }
    ],
    quote: "Từ cậu bé đóng sách nghèo tự học ban đêm đến người thắp sáng cả thế giới hiện đại bằng dòng điện cảm ứng.",
    images: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Michael_Faraday_sitting_crop.jpg", caption: "CHÂN DUNG MICHAEL FARADAY" },
      { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg", caption: "BẢN KHẮC THÍ NGHIỆM ĐĨA FARADAY" }
    ],
    metaLeft: "HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ",
    metaRight: "LONDON • 1831",
    notes: {
      speaker: "MINH QUÂN",
      cue: "TRUYỀN CẢM HỨNG VỀ TINH THẦN TỰ HỌC CỦA FARADAY",
      text: "Nhắc đến Điện từ học, không thể không nhắc tới tấm gương sáng Michael Faraday (1791–1867) — nhà hóa học, vật lí học người Anh lỗi lạc. Xuất thân nghèo khó, phải nghỉ học sớm đi phụ việc hiệu sách, nhưng nhờ tinh thần tự học phi thường, ông đã tìm ra Hiện tượng cảm ứng điện từ năm 1831, đặt nền móng chế tạo máy phát điện và mở ra kỉ nguyên điện năng."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 09 — ĐĨA FARADAY (1831–1832) & MÔ PHỎNG TƯƠNG TÁC
     ------------------------------------------------------------------------ */
  {
    id: 9,
    theme: "light",
    transition: "t08_epicyclic",
    layout: "lab",
    demoId: "faraday",
    sectionTag: "PHẦN I — PHÒNG THÍ NGHIỆM TƯƠNG TÁC 02",
    eraLabel: "MÁY PHÁT ĐIỆN ĐẦU TIÊN • 1831–1832",
    speaker: "MINH QUÂN",
    shortTitle: "Đĩa Faraday (1831–1832) — Mô phỏng cảm ứng điện từ",
    eyebrow: "CỖ MÁY PHÁT ĐIỆN ĐẦU TIÊN TRONG LỊCH SỬ // 1831–1832",
    title: "ĐĨA FARADAY & CẢM ỨNG ĐIỆN TỪ",
    paragraphs: [
      "Máy phát điện đầu tiên trong lịch sử nhân loại được sáng chế vào năm 1831 chính là Đĩa Faraday (máy phát điện một cực).",
      "Nguyên lí (Định luật cảm ứng Faraday): Sức điện động được tạo ra trong cuộn dây dẫn (hoặc đĩa dẫn điện) bởi từ thông biến thiên bao quanh nó."
    ],
    quote: "e = − dΦ / dt  •  Khi đĩa đồng quay cắt qua các đường sức từ B, dòng điện cảm ứng xuất hiện làm lệch kim điện kế.",
    thumb: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Faraday_disk_generator.jpg/1280px-Faraday_disk_generator.jpg", label: " TƯ LIỆU GỐC: ĐĨA ĐỒNG QUAY GIỮA NAM CHÂM CHỮ U (1831)" },
    controls: [
      { id: "faraday-toggle", label: "[QUAY / DỪNG ĐĨA]", active: true },
      { id: "faraday-boost", label: "[TĂNG TỐC ĐỘ QUAY]", active: false },
      { id: "faraday-flip", label: "[ĐẢO CỰC NAM CHÂM N⇄S]", secondary: true }
    ],
    telemetryLabel: "ĐIỆN KẾ CẢM ỨNG",
    telemetryDefault: "ω = 120 RPM • SỨC ĐIỆN ĐỘNG e > 0",
    captionLeft: "ĐĨA ĐỒNG + NAM CHÂM CHỮ U + CHỔI QUÉT",
    captionRight: "RÊ CHUỘT HOẶC BẤM NÚT ĐỂ BIẾN THIÊN TỪ THÔNG",
    notes: {
      speaker: "MINH QUÂN",
      cue: "TƯƠNG TÁC TĂNG TỐC ĐỘ QUAY VÀ ĐẢO CỰC TỪ TRƯỜNG",
      text: "Và đây chính là Đĩa Faraday (1831–1832) — máy phát điện đầu tiên của nhân loại! Theo Định luật cảm ứng Faraday, sức điện động được sinh ra bởi từ thông biến thiên bao quanh vật dẫn. Khi mình tăng tốc độ quay đĩa đồng giữa hai cực nam châm, kim điện kế lệch mạnh hơn; khi đảo cực nam châm N-S, chiều dòng điện cảm ứng lập tức đổi chiều!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 10 — CÁC NHÀ KHOA HỌC TIÊU BIỂU (PHẦN 1)
     ------------------------------------------------------------------------ */
  {
    id: 10,
    theme: "light",
    transition: "t09_volta_arc",
    layout: "showcase",
    columnsCount: 3,
    sectionTag: "PHẦN I — NHỮNG NGƯỜI MỞ ĐƯỜNG ĐIỆN TỪ HỌC",
    eraLabel: "THẾ KỈ XVIII — ĐẦU THẾ KỈ XIX",
    speaker: "MINH QUÂN",
    shortTitle: "Các nhà khoa học tiêu biểu (Phần 1): Galvani, Davy, Volta, Ørsted, Ampère",
    eyebrow: "HỒ SƠ LƯU TRỮ // CÁC NHÀ KHOA HỌC TIÊU BIỂU (PHẦN 1)",
    title: "NHỮNG NGƯỜI ĐẶT NỀN MÓNG DÒNG ĐIỆN & ĐIỆN TỪ",
    lead: "Hành trình từ phát hiện dòng điện sinh học, cục pin đầu tiên đến định luật tương tác điện từ.",
    scientists: [
      {
        yearBg: "1780",
        meta: "Ý & ANH • TIÊN PHONG DÒNG ĐIỆN",
        name: "Luigi Galvani & Sir Humphry Davy",
        lifespan: "Galvani (1737–1798, Ý) • Davy (1778–1829, Anh)",
        images: ["https://upload.wikimedia.org/wikipedia/commons/5/51/Luigi_Galvani%2C_oil-painting.jpg", "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg/1280px-Sir_Humphry_Davy%2C_Bt_by_Thomas_Phillips.jpg"],
        desc: [
          "Là 2 nhà khoa học đầu tiên để ý và nghiên cứu sâu các hiện tượng về dòng điện.",
          "Những quan sát của Galvani và thực nghiệm điện hóa của Humphry Davy đã tạo nền tảng thiết yếu cho Volta chế tạo pin."
        ],
        footLeft: "TIỀN ĐỀ ĐIỆN HÓA HỌC",
        footRight: "ITALY / BRITAIN"
      },
      {
        yearBg: "1800",
        meta: "Ý • PHÁT MINH PIN VOLTA",
        name: "Alessandro Volta",
        lifespan: "1745 – 1825 • Nhà vật lí học người Ý",
        images: ["https://upload.wikimedia.org/wikipedia/commons/5/52/Alessandro_Volta.jpeg"],
        desc: [
          "Năm 1800, ông chế tạo thành công cục pin đầu tiên trên thế giới — Pin Volta.",
          "Cấu tạo gồm 1 tấm kẽm (Zn) và 1 tấm đồng (Cu) nhúng trong dung dịch acid sulfuric, cung cấp nguồn điện một chiều ổn định đầu tiên."
        ],
        footLeft: "KẼM + ĐỒNG + H₂SO₄",
        footRight: "PIN ĐẦU TIÊN (1800)"
      },
      {
        yearBg: "1820",
        meta: "ĐAN MẠCH & PHÁP • HIỆN TƯỢNG ĐIỆN TỪ",
        name: "H. C. Ørsted & André-Marie Ampère",
        lifespan: "Ørsted (1777–1851, Đan Mạch) • Ampère (1775–1836, Pháp)",
        images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg/960px-C.A._Jensen_-_Portrait_of_the_Physicist_Hans_Christian_%C3%98rsted_-_KMS8176_-_Statens_Museum_for_Kunst.jpg", "https://upload.wikimedia.org/wikipedia/commons/c/c0/Ampere_Andre_1825.jpg"],
        desc: [
          "Hai nhà bác học có công đầu tìm ra mối liên hệ mật thiết giữa điện và từ (hiện tượng điện từ).",
          "Ørsted phát hiện dòng điện làm lệch kim nam châm; Ampère xây dựng cơ sở toán học và phát biểu Định luật Ampere."
        ],
        footLeft: "ĐỊNH LUẬT AMPERE",
        footRight: "ĐIỆN — TỪ TƯƠNG TÁC"
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "ĐIỂM QUA 3 NHÓM NHÀ KHOA HỌC MẠCH LẠC",
      text: "Bên cạnh Faraday, lịch sử Điện từ học còn ghi danh những tên tuổi lớn: Luigi Galvani (Ý) và Sir Humphry Davy (Anh) là hai người đầu tiên để ý đến dòng điện, tạo nền tảng để năm 1800 Alessandro Volta chế tạo cục pin đầu tiên trên thế giới — pin Volta gồm tấm kẽm và tấm đồng nhúng trong dung dịch acid sulfuric. Tiếp đó, Ørsted (Đan Mạch) và Ampère (Pháp) có công đầu tìm ra hiện tượng điện từ, với Định luật Ampere nổi tiếng."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 11 — CÁC NHÀ KHOA HỌC TIÊU BIỂU (PHẦN 2)
     ------------------------------------------------------------------------ */
  {
    id: 11,
    theme: "light",
    transition: "t10_prism",
    layout: "showcase",
    columnsCount: 2,
    sectionTag: "PHẦN I — QUANG HỌC SÓNG & THỐNG NHẤT ĐIỆN TỪ",
    eraLabel: "1665 — 1879",
    speaker: "MINH QUÂN",
    shortTitle: "Các nhà khoa học tiêu biểu (Phần 2): Grimaldi & Maxwell",
    eyebrow: "HỒ SƠ LƯU TRỮ // CÁC NHÀ KHOA HỌC TIÊU BIỂU (PHẦN 2)",
    title: "BẢN CHẤT SÓNG ÁNH SÁNG & ĐẠI THỐNG NHẤT ĐIỆN TỪ",
    lead: "Từ quan sát nhiễu xạ ánh sáng đầu tiên đến hệ phương trình thống nhất điện, từ và quang học.",
    scientists: [
      {
        yearBg: "1665",
        meta: "Ý • NHÀ TOÁN HỌC, THIÊN VĂN HỌC, THẦY TU",
        name: "Francesco Maria Grimaldi",
        lifespan: "1618 – 1663 • Bologna, Ý",
        images: ["https://upload.wikimedia.org/wikipedia/commons/c/ca/Francesco_Maria_Grimaldi.jpg"],
        desc: [
          "Trong chuyên luận nổi tiếng “Physicomathesis de lumine, coloribus, et iride, aliisque annexis” (xuất bản năm 1665), ông lần đầu mô tả chính xác sự nhiễu xạ của ánh sáng trắng.",
          "Từ đó ông kết luận ánh sáng chuyển động dạng sóng — xác nhận khoa học sớm nhất rằng ánh sáng có bản chất sóng."
        ],
        footLeft: "NHIỄU XẠ ÁNH SÁNG TRẮNG",
        footRight: "ÁNH SÁNG DẠNG SÓNG (1665)"
      },
      {
        yearBg: "1865",
        meta: "SCOTLAND • THỐNG NHẤT ĐIỆN — TỪ — ÁNH SÁNG",
        name: "James Clerk Maxwell",
        lifespan: "1831 – 1879 • Nhà vật lí toán học Scotland",
        images: ["https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg"],
        desc: [
          "Thiết lập lí thuyết cổ điển hoàn chỉnh về bức xạ điện từ, nối liền ba lĩnh vực tưởng chừng tách biệt: điện học, từ học và ánh sáng.",
          "Hệ 4 phương trình Maxwell được tôn vinh là “lần thống nhất vĩ đại thứ hai trong vật lí” — chỉ đứng sau cuộc thống nhất đầu tiên của Isaac Newton."
        ],
        footLeft: "4 PHƯƠNG TRÌNH MAXWELL",
        footRight: "THỐNG NHẤT VĨ ĐẠI THỨ HAI"
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "NHẤN MẠNH SỰ KẾT NỐI GIỮA GRIMALDI VÀ MAXWELL",
      text: "Về bản chất ánh sáng, Francesco Maria Grimaldi — nhà toán học, thiên văn học và thầy tu người Ý — trong tác phẩm xuất bản năm 1665 đã mô tả sự nhiễu xạ ánh sáng trắng, đưa ra xác nhận sớm nhất rằng ánh sáng chuyển động dạng sóng. Hai thế kỉ sau, James Clerk Maxwell người Scotland đã thiết lập 4 phương trình bức xạ điện từ, nối liền điện học, từ học và ánh sáng — được mệnh danh là 'lần thống nhất vĩ đại thứ hai trong vật lí' sau Newton."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 12 — HỆ THỐNG VẬT LÍ CỔ ĐIỂN
     ------------------------------------------------------------------------ */
  {
    id: 12,
    theme: "light",
    transition: "t11_cylinder3d",
    layout: "system",
    sectionTag: "PHẦN I — TỔNG KẾT HỆ THỐNG VẬT LÍ CỔ ĐIỂN",
    eraLabel: "THẾ GIỚI VĨ MÔ • VẬN TỐC v ≪ c",
    speaker: "MINH QUÂN",
    shortTitle: "Hệ thống Vật lí Cổ điển & Vai trò Cơ học Newton",
    eyebrow: "CẤU TRÚC HỌC THUYẾT // VẬT THỂ VĨ MÔ (VẬN TỐC NHỎ HƠN ÁNH SÁNG)",
    title: "HỆ THỐNG VẬT LÍ CỔ ĐIỂN",
    lead: "Nghiên cứu các vật thể vĩ mô chuyển động với vận tốc nhỏ hơn nhiều so với vận tốc ánh sáng.",
    newtonRoleTitle: "VAI TRÒ TRUNG TÂM CỦA CƠ HỌC NEWTON",
    newtonRoles: [
      "Phát minh các định luật chuyển động cơ học được kiểm chứng bằng thực nghiệm.",
      "Đặt nền móng cốt lõi cho toàn bộ hệ thống cơ học cổ điển.",
      "Tính toán chính xác quỹ đạo chuyển động của các hành tinh trong vũ trụ.",
      "Cơ sở khoa học để thiết kế, chế tạo máy móc, tàu thủy, ô tô, máy bay..."
    ],
    branches: [
      {
        code: "NHÁNH 01",
        title: "Cơ học",
        desc: "Bao gồm Động học, Tĩnh học và Động lực học — nghiên cứu quy luật cân bằng và chuyển động của vật thể."
      },
      {
        code: "NHÁNH 02",
        title: "Âm học",
        desc: "Nghiên cứu nguồn âm, bản chất dao động sóng âm và sự truyền âm thanh trong các môi trường."
      },
      {
        code: "NHÁNH 03",
        title: "Quang học",
        desc: "Khảo sát sự phản xạ, khúc xạ, giao thoa, nhiễu xạ cùng tính chất hạt và sóng của ánh sáng."
      },
      {
        code: "NHÁNH 04",
        title: "Nhiệt động lực học & Điện từ học",
        desc: "Nghiên cứu sự truyền nhiệt, biến đổi năng lượng, cùng các quy luật của dòng điện và trường điện từ."
      }
    ],
    notes: {
      speaker: "MINH QUÂN",
      cue: "TỔNG KẾT CHẶT CHẼ TRƯỚC KHI CHUYỂN MIC CHO TUẤN MINH Ở CẢNH 13",
      text: "Tổng kết lại, Hệ thống Vật lí Cổ điển khảo sát các vật thể vĩ mô có vận tốc nhỏ hơn nhiều so với ánh sáng, gồm các nhánh chính: Cơ học (động học, tĩnh học, động lực học), Âm học, Quang học, Nhiệt động lực học và Điện từ học. Trong đó Cơ học Newton giữ vai trò trụ cột: từ tính toán quỹ đạo hành tinh đến chế tạo máy móc, tàu thủy, ô tô, máy bay. Tiếp theo, xin mời bạn Tuấn Minh tiếp nối câu chuyện về Isaac Newton và bước ngoặt sang Vật lí Hiện đại!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 13 — ISAAC NEWTON & CÂU CHUYỆN QUẢ TÁO (MATTER.JS + MAGNETIC TYPE)
     ------------------------------------------------------------------------ */
  {
    id: 13,
    theme: "light",
    transition: "t12_phyllotaxis",
    layout: "lab",
    demoId: "newton",
    magneticTitle: true,
    sectionTag: "PHẦN I — PHÒNG THÍ NGHIỆM TƯƠNG TÁC 03",
    eraLabel: "SIR ISAAC NEWTON • 1643–1727",
    speaker: "TUẤN MINH",
    shortTitle: "Isaac Newton (1643–1727) & Câu chuyện quả táo",
    eyebrow: "NHÀ TRIẾT HỌC TỰ NHIÊN VĨ ĐẠI // RÊ CHUỘT LÊN TIÊU ĐỀ & RUNG CÂY TÁO",
    title: "ISAAC NEWTON",
    paragraphs: [
      "Nhà toán học, vật lí, thiên văn học, thần học — “nhà triết học tự nhiên” người Anh có ảnh hưởng bậc nhất mọi thời đại. Trong giáo trình THPT Việt Nam: nổi bật với 3 định luật Newton (Vật lí) và Nhị thức Newton (Toán học).",
      "Câu chuyện quả táo truyền vào đại chúng qua cháu gái ông là Catherine Barton kể lại cho Voltaire, được Voltaire ghi trong cuốn Essay on Epic Poetry (1727):"
    ],
    quote: "“Sir Isaac Newton đang đi dạo trong khu vườn của mình, đã có ý nghĩ đầu tiên về hệ thống hấp dẫn của mình, khi thấy 1 quả táo rơi từ trên cây xuống...” — Voltaire (1727)",
    thumb: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg", label: "SIR ISAAC NEWTON (1643–1727) • WOOLSTHORPE MANOR" },
    controls: [
      { id: "newton-shake", label: "[RUNG CÂY TÁO]", active: true },
      { id: "newton-zero-g", label: "[BẬT / TẮT TRỌNG LỰC]", active: false },
      { id: "newton-reset", label: "[DỌN VƯỜN TÁO]", secondary: true }
    ],
    telemetryLabel: "TRƯỜNG HẤP DẪN NEWTON",
    telemetryDefault: "F = G·(m₁m₂)/r² • g = 9.81 m/s²",
    captionLeft: "RÊ CHUỘT VÀO CHỮ 'ISAAC NEWTON' ĐỂ THẤY LỰC ĐẨY TỪ TRƯỜNG",
    captionRight: "CLICK VÀO TÁN CÂY HOẶC BẤM [RUNG CÂY TÁO]",
    notes: {
      speaker: "TUẤN MINH",
      cue: "RÊ CHUỘT QUA CHỮ ISAAC NEWTON VÀ BẤM [RUNG CÂY TÁO]",
      text: "Cảm ơn Minh Quân! Xin chào cô và các bạn, mình là Tuấn Minh. Trước khi khép lại Phần I, chúng ta cùng dừng chân bên khu vườn của Sir Isaac Newton (1643–1727) — tác giả của 3 định luật Newton trong môn Vật lí và Nhị thức Newton trong môn Toán THPT. Câu chuyện quả táo nổi tiếng được cháu gái ông là Catherine Barton kể cho học giả Pháp Voltaire và ghi lại trong cuốn Essay on Epic Poetry năm 1727. Khi mình bấm 'Rung cây táo', những quả táo rơi xuống theo đúng gia tốc trọng trường — gợi mở câu hỏi vĩ đại: phải chăng lực kéo quả táo rơi cũng chính là lực giữ Mặt Trăng quay quanh Trái Đất?"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 14 — CHƯƠNG II: SỰ RA ĐỜI CỦA VẬT LÍ HIỆN ĐẠI (CIRCULAR BURST WIPE)
     ------------------------------------------------------------------------ */
  {
    id: 14,
    theme: "dark",
    transition: "t13_singularity",
    layout: "chapter",
    sectionTag: "PHẦN II — SỰ RA ĐỜI CỦA VẬT LÍ HIỆN ĐẠI",
    eraLabel: "CUỐI THẾ KỈ XIX — THẾ KỈ XXI",
    speaker: "TUẤN MINH",
    shortTitle: "Phần II: Sự ra đời của Vật lí Hiện đại",
    roman: "Phần II",
    watermark: "II",
    title: "SỰ RA ĐỜI CỦA VẬT LÍ HIỆN ĐẠI",
    subtitle: "Vượt qua giới hạn, khám phá vĩ mô và vi mô.",
    image: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
      caption: "HỐ ĐEN M87 — CHÂN TRỜI SỰ KIỆN & THUYẾT TƯƠNG ĐỐI RỘNG"
    },
    metaNote: "CƠ HỌC LƯỢNG TỬ • THUYẾT TƯƠNG ĐỐI • VẬT LÍ HẠT & VŨ TRỤ HỌC",
    notes: {
      speaker: "TUẤN MINH",
      cue: "ĐỢI HIỆU ỨNG VÒNG TRÒN ĐEN QUÉT TOÀN MÀN HÌNH RỒI CẤT GIỌNG ẤN TƯỢNG",
      text: "Nhưng khi nhân loại tưởng rằng Vật lí cổ điển đã giải thích được mọi thứ, những đám mây đen cuối thế kỉ XIX đã kéo tới, mở màn cho Phần II: Sự ra đời của Vật lí Hiện đại — Vượt qua mọi giới hạn cũ để khám phá thế giới vi mô và vũ trụ vĩ mô!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 15 — KHỦNG HOẢNG VẬT LÍ CỔ ĐIỂN (CUỐI TK XIX)
     ------------------------------------------------------------------------ */
  {
    id: 15,
    theme: "dark",
    transition: "t14_spectrum",
    layout: "split-feature",
    uvChart: true,
    sectionTag: "PHẦN II — BƯỚC NGOẶT LỊCH SỬ CUỐI THẾ KỈ XIX",
    eraLabel: "CUỐI THẾ KỈ XIX • TAI BIẾN CỰC TÍM",
    speaker: "TUẤN MINH",
    shortTitle: "Khủng hoảng Vật lí Cổ điển — Tai biến cực tím",
    watermark: "1899",
    eyebrow: "GIỚI HẠN CỦA CƠ HỌC NEWTON & ĐIỆN TỪ MAXWELL",
    headline: "KHỦNG HOẢNG VẬT LÍ CỔ ĐIỂN",
    years: "Cuối Thế kỉ XIX — “Sự khủng hoảng ở vùng tử ngoại”",
    points: [
      {
        label: "SỰ BẤT LỰC Ở CẤP ĐỘ NGUYÊN TỬ & PHÂN TỬ",
        text: "Suốt thời gian dài, Cơ học Newton bị tuyệt đối hóa nhưng lại hoàn toàn bất lực khi đi sâu vào thế giới vi mô ở cấp độ nguyên tử và phân tử.",
        accent: false
      },
      {
        label: "ĐIỂN HÌNH: TAI BIẾN CỰC TÍM (BỨC XẠ VẬT ĐEN TUYỆT ĐỐI)",
        text: "Điển hình nhất là “sự khủng hoảng ở vùng tử ngoại” (tai biến cực tím): lí thuyết điện từ cổ điển của Maxwell dự đoán năng lượng tiến tới vô cực ở bước sóng ngắn, không giải thích được kết quả thực nghiệm về bức xạ nhiệt của vật đen tuyệt đối.",
        accent: true
      }
    ],
    quote: "Khoa học đứng trước ngã rẽ sinh tử: Vật lí học buộc phải tìm kiếm một hệ phương pháp và tư duy hoàn toàn mới.",
    metaLeft: "LÍ THUYẾT CỔ ĐIỂN → ∞ (SAI LỆCH)",
    metaRight: "THỰC NGHIỆM VẬT ĐEN TUYỆT ĐỐI",
    notes: {
      speaker: "TUẤN MINH",
      cue: "CHỈ VÀO ĐỒ THỊ PHÂN KÌ VÙNG TỬ NGOẠI BÊN PHẢI",
      text: "Vào cuối thế kỉ XIX, Cơ học Newton từng bị tuyệt đối hóa bỗng trở nên bất lực ở cấp độ nguyên tử, phân tử. Điển hình nhất là 'sự khủng hoảng ở vùng tử ngoại' — hay còn gọi là tai biến cực tím. Trên đồ thị bên phải, công thức cổ điển dự đoán năng lượng bức xạ vọt lên vô cực ở vùng tử ngoại, trái ngược hoàn toàn với đường cong thực nghiệm của vật đen tuyệt đối. Khoa học cấp thiết cần một hệ phương pháp mới!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 16 — NHỮNG NỀN TẢNG CỦA VẬT LÍ HIỆN ĐẠI
     ------------------------------------------------------------------------ */
  {
    id: 16,
    theme: "dark",
    transition: "t15_quadtree",
    layout: "showcase",
    columnsCount: 2,
    sectionTag: "PHẦN II — HAI TRỤ CỘT CỦA VẬT LÍ HIỆN ĐẠI",
    eraLabel: "1900 • 1905 • 1916",
    speaker: "TUẤN MINH",
    shortTitle: "Những nền tảng Vật lí Hiện đại: Max Planck & Albert Einstein",
    eyebrow: "HAI CUỘC CÁCH MẠNG TƯ DUY ĐẦU THẾ KỈ XX",
    title: "NHỮNG NỀN TẢNG CỦA VẬT LÍ HIỆN ĐẠI",
    lead: "Thuyết lượng tử năng lượng và Thuyết tương đối mở ra kỉ nguyên nhận thức mới của nhân loại.",
    scientists: [
      {
        yearBg: "1900",
        meta: "KHAI SINH CƠ HỌC LƯỢNG TỬ • E = hν",
        name: "Max Planck",
        lifespan: "1858 – 1947 • Nhà vật lí lí thuyết người Đức",
        images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Max_Planck_%281858-1947%29.jpg/1280px-Max_Planck_%281858-1947%29.jpg"],
        desc: [
          "Năm 1900, Max Planck phát minh thuyết lượng tử năng lượng: năng lượng bức xạ không liên tục mà phát ra theo từng lượng gián đoạn (lượng tử).",
          "Phát minh này giải thích thành công mỹ mãn bức xạ vật đen tuyệt đối, chấm dứt cuộc khủng hoảng vùng tử ngoại và khai sinh ngành Cơ học lượng tử."
        ],
        footLeft: "HẰNG SỐ PLANCK h",
        footRight: "NĂM 1900 • LƯỢNG TỬ"
      },
      {
        yearBg: "1905",
        meta: "CÁCH MẠNG KHÔNG - THỜI GIAN • E = mc²",
        name: "Albert Einstein",
        lifespan: "1879 – 1955 • Nhà vật lí lí thuyết thiên tài",
        images: ["https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg"],
        desc: [
          "Công bố Thuyết tương đối hẹp (1905) và Thuyết tương đối rộng (1916), làm thay đổi hoàn toàn quan niệm cổ điển về không gian, thời gian và bản chất lực hấp dẫn.",
          "Hệ thức tương đương năng lượng – khối lượng E = mc² trở thành biểu tượng vĩ đại của khoa học và mở đường cho kỉ nguyên năng lượng hạt nhân."
        ],
        footLeft: "TƯƠNG ĐỐI HẸP & RỘNG",
        footRight: "1905 / 1916 • E = mc²"
      }
    ],
    notes: {
      speaker: "TUẤN MINH",
      cue: "NHẤN MẠNH MỐC NĂM 1900 CỦA PLANCK VÀ 1905–1916 CỦA EINSTEIN",
      text: "Lời giải đã xuất hiện từ hai bộ óc vĩ đại: Năm 1900, Max Planck (1858–1947) đề xuất thuyết lượng tử năng lượng, giải thích trọn vẹn bức xạ vật đen tuyệt đối và khai sinh Cơ học lượng tử. Ngay sau đó, Albert Einstein (1879–1955) công bố Thuyết tương đối hẹp năm 1905 và Thuyết tương đối rộng năm 1916, thay đổi tận gốc quan niệm về không gian, thời gian, hấp dẫn, cùng hệ thức biểu tượng E = mc²."
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 17 — ALBERT EINSTEIN & LƯỚI KHÔNG-THỜI GIAN CANVAS
     ------------------------------------------------------------------------ */
  {
    id: 17,
    theme: "dark",
    transition: "t16_wormhole3d",
    layout: "lab",
    demoId: "einstein",
    sectionTag: "PHẦN II — PHÒNG THÍ NGHIỆM TƯƠNG TÁC 04",
    eraLabel: "ALBERT EINSTEIN • 1879–1955",
    speaker: "TUẤN MINH",
    shortTitle: "Albert Einstein (1879–1955) & Lưới không-thời gian E = mc²",
    eyebrow: "LƯỚI KHÔNG - THỜI GIAN TƯƠNG TÁC // RÊ CHUỘT ĐỂ BẺ CONG HẤP DẪN",
    title: "ALBERT EINSTEIN & E = mc²",
    paragraphs: [
      "Sơ lược: Nhà vật lí lí thuyết người Đức vĩ đại. Thuyết tương đối (được công bố kiểm chứng chấn động năm 1919) và Sự tương đương khối lượng – năng lượng (E = mc²) là 2 phát minh để đời của ông.",
      "Bạn có biết? (1) Bất chấp sự truy đuổi ráo riết của Đảng Quốc xã Đức, ông vẫn kiên cường tiếp tục nghiên cứu và hoàn thành Thuyết tương đối. (2) Dù là cha đẻ công thức E = mc² và nguyên lí bom nguyên tử, nhưng khi biết Đế quốc Mỹ định dùng bom nguyên tử cho mục đích chiến tranh, ông đã kịch liệt phản đối."
    ],
    quote: "“Vật chất cho không-thời gian biết cách uốn cong; không-thời gian cho vật chất biết cách chuyển động.”",
    thumb: { src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg", label: "ALBERT EINSTEIN (1879–1955) • NHÀ KHOA HỌC VÌ HÒA BÌNH" },
    controls: [
      { id: "einstein-photon", label: "[PHÓNG TIA SÁNG QUANH HỐ ĐEN]", active: true },
      { id: "einstein-mass", label: "[TĂNG KHỐI LƯỢNG M]", active: false },
      { id: "einstein-reset", label: "[ĐẶT LẠI KHÔNG-THỜI GIAN]", secondary: true }
    ],
    telemetryLabel: "ĐỘ CONG KHÔNG-THỜI GIAN G_μν",
    telemetryDefault: "E = mc² • THẤU KÍNH HẤP DẪN 1919",
    captionLeft: "DI CHUYỂN CHUỘT TRÊN LƯỚI ĐỂ UỐN CONG KHÔNG - THỜI GIAN",
    captionRight: "CẢM HỨNG KIỂM CHỨNG NHẬT THỰC 1919",
    notes: {
      speaker: "TUẤN MINH",
      cue: "RÊ CHUỘT BẺ CONG LƯỚI KHÔNG-THỜI GIAN VÀ BẤM [PHÓNG TIA SÁNG]",
      text: "Tìm hiểu sâu hơn về Albert Einstein: Thuyết tương đối (công bố kiểm chứng năm 1919) và E = mc² là hai phát minh để đời của ông. Có hai sự thật rất đáng suy ngẫm: Một là bất chấp sự truy đuổi ráo riết của Đảng Quốc xã Đức, ông vẫn kiên trì nghiên cứu hoàn thiện học thuyết của mình. Hai là dù đặt nền móng cho công thức E = mc², khi biết Mỹ định dùng bom nguyên tử cho chiến tranh, ông đã kịch liệt phản đối. Trên màn hình, khi mình rê chuột và phóng tia sáng, lưới không-thời gian uốn cong làm lệch cả đường truyền của ánh sáng!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 18 — CÁC LĨNH VỰC NGHIÊN CỨU HIỆN ĐẠI
     ------------------------------------------------------------------------ */
  {
    id: 18,
    theme: "dark",
    transition: "t17_sonar",
    layout: "columns-3",
    sectionTag: "PHẦN II — BẢN ĐỒ VẬT LÍ ĐƯƠNG ĐẠI",
    eraLabel: "VI MÔ • CÔNG NGHỆ CAO • VĨ MÔ",
    speaker: "TUẤN MINH",
    shortTitle: "Các lĩnh vực nghiên cứu của Vật lí Hiện đại",
    eyebrow: "BA KHÔNG GIAN KHÁM PHÁ CỦA THẾ KỈ XXI",
    title: "CÁC LĨNH VỰC NGHIÊN CỨU HIỆN ĐẠI",
    lead: "Từ hạt hạ nguyên tử nhỏ nhất đến cấu trúc đại quy mô của toàn vũ trụ.",
    columns: [
      {
        index: "KHÔNG GIAN 01",
        era: "10⁻¹⁸ m → 10⁻⁹ m",
        title: "Thế giới vi mô",
        sub: "Cấu trúc sâu thẳm của vật chất",
        desc: "Đi sâu nghiên cứu cấu trúc nguyên tử, hạt nhân và các hạt cơ bản thông qua Vật lí hạt, Vật lí năng lượng cao và Vật lí nano...",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Max_Planck_%281858-1947%29.jpg/1280px-Max_Planck_%281858-1947%29.jpg",
        imgCaption: "LƯỢNG TỬ, HẠT CƠ BẢN & NANO",
        foot: "VẬT LÍ HẠT • NĂNG LƯỢNG CAO • NANO"
      },
      {
        index: "KHÔNG GIAN 02",
        era: "ĐỘNG LỰC CÔNG NGHỆ",
        title: "Ứng dụng công nghệ cao",
        sub: "Nền tảng văn minh số & y sinh",
        desc: "Đưa các nguyên lí hiện đại vào đời sống và công nghiệp mũi nhọn: Vật lí plasma, Vật lí laser, Vật liệu bán dẫn và Quang học lượng tử.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Albert_Einstein_Head_cleaned.jpg/1280px-Albert_Einstein_Head_cleaned.jpg",
        imgCaption: "LASER, BÁN DẪN & QUANG LƯỢNG TỬ",
        foot: "PLASMA • LASER • BÁN DẪN"
      },
      {
        index: "KHÔNG GIAN 03",
        era: "10⁹ m → 10²⁶ m",
        title: "Thế giới vĩ mô",
        sub: "Vật lí thiên văn & Vũ trụ học",
        desc: "Khám phá các hành tinh, hệ Mặt Trời, các thiên hà xa xôi, cũng như nguồn gốc và sự hình thành, tiến hóa của toàn vũ trụ.",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg",
        imgCaption: "VẬT LÍ THIÊN VĂN & NGUỒN GỐC VŨ TRỤ",
        foot: "THIÊN HÀ • HỐ ĐEN • VŨ TRỤ HỌC"
      }
    ],
    notes: {
      speaker: "TUẤN MINH",
      cue: "KẾT NỐI TỪ HẠT NANO, CHIP BÁN DẪN ĐẾN VŨ TRỤ HỌC",
      text: "Ngày nay, Vật lí hiện đại tỏa rộng trên 3 mặt trận lớn: Một là Thế giới vi mô với cấu trúc nguyên tử, hạt nhân, hạt cơ bản, vật lí năng lượng cao và vật lí nano. Hai là Ứng dụng công nghệ cao như vật lí plasma, laser, vật liệu bán dẫn trong từng chiếc điện thoại, và quang học lượng tử. Ba là Thế giới vĩ mô — vật lí thiên văn nghiên cứu hành tinh, hệ Mặt Trời, thiên hà và nguồn gốc vũ trụ. Và ngay bây giờ, xin mời cả lớp đến với phần QUIZ TIME!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 19 — QUIZ TIME: CÂU HỎI 01
     ------------------------------------------------------------------------ */
  {
    id: 19,
    theme: "dark",
    transition: "t18_origami",
    layout: "quiz-text",
    sectionTag: "PHẦN III — QUIZ TIME // CÂU HỎI 01 / 03",
    eraLabel: "THỬ THÁCH KIẾN THỨC VẬT LÍ",
    speaker: "TUẤN MINH",
    shortTitle: "Quiz Câu 1: Định luật bảo toàn động lượng",
    quizNumber: "CÂU HỎI 01 / 03",
    question: "Ai là người đã tìm ra định luật bảo toàn động lượng?",
    options: [
      { letter: "A", text: "Stefan", correct: false },
      { letter: "B", text: "Huygens", correct: true },
      { letter: "C", text: "Planck", correct: false },
      { letter: "D", text: "Dalton", correct: false }
    ],
    explanation: "Chính xác! Nhà vật lí, toán học và thiên văn học người Hà Lan Christiaan Huygens (1629–1695) đã nghiên cứu va chạm đàn hồi và thiết lập định luật bảo toàn động lượng.",
    notes: {
      speaker: "TUẤN MINH",
      cue: "MỜI CÁC BẠN TRONG LỚP GIƠ TAY TRƯỚC KHI CLICK ĐÁP ÁN B",
      text: "Câu hỏi đầu tiên dành cho cả lớp: 'Ai là người đã tìm ra định luật bảo toàn động lượng?' A. Stefan, B. Huygens, C. Planck, hay D. Dalton? Xin mời một bạn trả lời!... Đáp án chính xác của chúng ta là B — Huygens!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 20 — QUIZ TIME: CÂU HỎI 02
     ------------------------------------------------------------------------ */
  {
    id: 20,
    theme: "dark",
    transition: "t19_huygens",
    layout: "quiz-text",
    sectionTag: "PHẦN III — QUIZ TIME // CÂU HỎI 02 / 03",
    eraLabel: "THỬ THÁCH KIẾN THỨC VẬT LÍ",
    speaker: "TUẤN MINH",
    shortTitle: "Quiz Câu 2: Phương pháp truyền sóng vô tuyến",
    quizNumber: "CÂU HỎI 02 / 03",
    question: "Vào cuối thế kỉ XIX, ai là người đã phát minh ra phương pháp truyền sóng vô tuyến?",
    options: [
      { letter: "A", text: "Drake", correct: false },
      { letter: "B", text: "Gagarin", correct: false },
      { letter: "C", text: "Wade", correct: false },
      { letter: "D", text: "Popov", correct: true }
    ],
    explanation: "Xuất sắc! Nhà vật lí người Nga Aleksandr Stepanovich Popov (1859–1906) đã chế tạo máy thu sóng điện từ và trình diễn truyền tín hiệu vô tuyến vào năm 1895–1896.",
    notes: {
      speaker: "TUẤN MINH",
      cue: "KHUẤY ĐỘNG KHÔNG KHÍ LỚP HỌC, SAU ĐÓ CLICK ĐÁP ÁN D",
      text: "Chúng ta sang Câu hỏi số 2: 'Vào cuối thế kỉ XIX, ai là người đã phát minh ra phương pháp truyền sóng vô tuyến?' A. Drake, B. Gagarin, C. Wade, hay D. Popov?... Xin chúc mừng bạn chọn đáp án D — nhà vật lí người Nga Aleksandr Popov!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 21 — QUIZ TIME: CÂU HỎI 03 (4 CHÂN DUNG)
     ------------------------------------------------------------------------ */
  {
    id: 21,
    theme: "dark",
    transition: "t20_pinwheel",
    layout: "quiz-portrait",
    sectionTag: "PHẦN III — QUIZ TIME // CÂU HỎI 03 / 03",
    eraLabel: "NHẬN DIỆN GƯƠNG MẶT NHÀ BÁC HỌC",
    speaker: "TUẤN MINH",
    shortTitle: "Quiz Câu 3: Nhận diện chân dung Michael Faraday",
    quizNumber: "CÂU HỎI 03 / 03",
    question: "Trong các nhà khoa học sau ai là Faraday?",
    options: [
      {
        letter: "A",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg/1280px-Portrait_of_Sir_Isaac_Newton%2C_1689_%28brightened%29.jpg",
        name: "Sir Isaac Newton (1643–1727)",
        correct: false
      },
      {
        letter: "B",
        image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Tesla_circa_1890.jpeg",
        name: "Nikola Tesla (1856–1943)",
        correct: false
      },
      {
        letter: "C",
        image: "https://upload.wikimedia.org/wikipedia/commons/8/88/M_Faraday_Th_Phillips_oil_1842.jpg",
        name: "Michael Faraday (1791–1867)",
        correct: true
      },
      {
        letter: "D",
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/James-Clerk-Maxwell-1831-1879.jpg",
        name: "James Clerk Maxwell (1831–1879)",
        correct: false
      }
    ],
    explanation: "Chính xác! Chân dung C là bức sơn dầu nổi tiếng vẽ Michael Faraday năm 1842 của họa sĩ Thomas Phillips (A là Isaac Newton, B là Nikola Tesla, D là James Clerk Maxwell).",
    notes: {
      speaker: "TUẤN MINH",
      cue: "ĐỐ CẢ LỚP NHÌN KĨ 4 BỨC CHÂN DUNG A, B, C, D",
      text: "Câu hỏi cuối cùng là một thử thách thị giác: 'Trong 4 bức chân dung A, B, C, D trên màn hình, ai là nhà bác học Michael Faraday?' Các bạn chú ý đừng nhầm với Newton, Tesla hay Maxwell nhé!... Và đáp án đúng chính là bức chân dung C — Michael Faraday!"
    }
  },

  /* ------------------------------------------------------------------------
     CẢNH 22 — KẾT THÚC & MATTER.JS FORMULA SANDBOX
     ------------------------------------------------------------------------ */
  {
    id: 22,
    theme: "dark",
    transition: "t21_monoliths3d",
    layout: "finale",
    demoId: "sandbox",
    sectionTag: "KẾT THÚC — LỜI CẢM ƠN & SANDBOX CÔNG THỨC",
    eraLabel: "NHÓM 01 • TRIỂN LÃM KHÉP VÒNG",
    speaker: "MINH QUÂN & TUẤN MINH",
    shortTitle: "Kết thúc, Cảm ơn & Sandbox thả công thức Matter.js",
    eyebrow: "KHÉP VÒNG HÀNH TRÌNH // CLICK BẤT KÌ ĐÂU ĐỂ THẢ KHỐI CÔNG THỨC VẬT LÍ",
    thankyou: "Cảm ơn cô và các bạn đã lắng nghe bài thuyết trình của nhóm mình!",
    invite: "“Nếu có ý kiến đóng góp gì, xin mọi người chia sẻ ạ!”",
    sources: [
      "NGUỒN TƯ LIỆU & THAM KHẢO:",
      "01. Wikipedia • Tư liệu lịch sử Vật lí học & Wikimedia Commons",
      "02. Sách Vật Lí chuyên đề 10 • Sách Vật Lí 10"
    ],
    notes: {
      speaker: "MINH QUÂN & TUẤN MINH",
      cue: "HAI BẠN CÙNG CÚI CHÀO • CLICK THẢ CÁC KHỐI CÔNG THỨC TRÊN SÂN KHẤU",
      text: "Hành trình từ triết học cổ đại Hy Lạp đến thế giới lượng tử và vũ trụ bao la xin được khép lại tại đây. Cảm ơn cô và các bạn đã lắng nghe bài thuyết trình của nhóm mình! Nếu có ý kiến đóng góp gì, xin mọi người chia sẻ ạ! (Nguồn tham khảo: Wikipedia, Sách Vật Lí chuyên đề 10, Sách Vật Lí 10)."
    }
  }
];
