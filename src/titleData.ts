// Mỗi công thức tiêu đề tương ứng với một nhóm tiêu đề mẫu
export interface TitleEntry {
  id: string;
  formula: string;          // Tên công thức
  formulaPattern: string;   // Pattern cú pháp công thức
  titles: string[];         // Danh sách tiêu đề theo công thức đó
  checkedIndices: number[]; // Danh sách index tiêu đề đã được check
}

export interface ChannelTitles {
  channelId: string;        // Khớp với id trong CHANNEL_ECOSYSTEM
  channelName: string;
  channelNameVi: string;
  entries: TitleEntry[];
}

export const TITLE_DATABASE: ChannelTitles[] = [
  // ─── HERO 1 ───────────────────────────────────────────────────────────────
  {
    channelId: 'hero-1',
    channelName: 'Expat Home Truths',
    channelNameVi: 'Sự thật hồi hương',
    entries: [
      {
        id: 'hero1-f1',
        formula: 'Công thức A — Cảnh báo bi kịch',
        formulaPattern: '[Cảm xúc cảnh báo] - [VIỆT KIỀU] + [Hành động hồi hương] + [Kết cục tệ]',
        checkedIndices: [],
        titles: [
          'ĐAU LÒNG - VIỆT KIỀU HỒI HƯƠNG VỀ VIỆT NAM "THÁO CHẠY GẤP VỀ MỸ" KHI THẤY CẢNH NÀY',
          'BI KỊCH - ÔNG VIỆT KIỀU HỒI HƯƠNG HẾT ĐƯỜNG TRỞ LẠI MỸ CŨNG VÌ THỬ LÀM ĐIỀU NÀY',
          'CHẤN ĐỘNG - VIỆT KIỀU THÀ ĂN XIN Ở MỸ QUYẾT KHÔNG VỀ VIỆT NAM VÌ LÝ DO NÀY',
          'SỐC NẶNG - VIỆT KIỀU VỀ VIỆT NAM LẦN CUỐI RỒI "KHÓC NGẤT" KHI THẤY CẢNH GIA ĐÌNH',
          'CẢNH BÁO - ĐỪNG VỀ VIỆT NAM NẾU BẠN CHƯA ĐỌC CÂU CHUYỆN CỦA VIỆT KIỀU NÀY',
          'ĐAU XÓT - VIỆT KIỀU BÁN NHÀ Ở MỸ VỀ VIỆT NAM DƯỠNG GIÀ BỊ CON CÁI ĐUỔI RA ĐƯỜNG',
        ],
      },
      {
        id: 'hero1-f2',
        formula: 'Công thức B — Phản bội gia đình',
        formulaPattern: '[Việt kiều] + [Hy sinh tài sản lớn] + [Bị phản bội] + [Hậu quả]',
        checkedIndices: [],
        titles: [
          'VIỆT KIỀU DỒN HẾT TIẾT KIỆM GỬI VỀ VN NUÔI CON 10 NĂM — KẾT CỤC KHÔNG AI NGỜ',
          'MẸ VIỆT KIỀU XÂY NHÀ CHO CON Ở VN RỒI BỊ ĐỔI KHÓA KHÔNG CHO VÀO - SỰ THẬT ĐẮNG CAYS',
          'VIỆT KIỀU GỬI 2 TỶ VỀ VN CHO ANH EM GIỮ HỘ — NGÀY TRỞ VỀ NHẬN ĐƯỢC GÌ?',
        ],
      },
    ],
  },

  // ─── HERO 2 ───────────────────────────────────────────────────────────────
  {
    channelId: 'hero-2',
    channelName: 'US Life Unfiltered',
    channelNameVi: 'Đời sống Mỹ không bộ lọc',
    entries: [
      {
        id: 'hero2-f1',
        formula: 'Công thức A — Sự thật trần trụi',
        formulaPattern: '[Đối tượng] + [Cảnh ngộ cực khổ] + [Lý do bí ẩn/Sự thật không ngờ]',
        checkedIndices: [],
        titles: [
          'NGƯỜI VIỆT LÀM 3 CA Ở MỸ VẪN KHÔNG ĐỦ TIỀN THUÊ NHÀ — SỰ THẬT KHÔNG AI NÓI',
          'THỢ NAIL NGƯỜI VIỆT Ở MỸ KIẾM 100K$/NĂM MÀ VẪN NGHÈO — VÌ LÝ DO NÀY',
          'VIỆT KIỀU CÀY NHƯ TRÂU Ở MỸ 20 NĂM — VỀ HƯU VẪN KHÔNG CÓ NHÀ RIÊNG',
          'SỰ THẬT ĐAU LÒNG - DÂN NHẬP CƯ VIỆT Ở MỸ BỊ TRỤC XUẤT VÌ MỘT LỖI NHỎ NÀY',
        ],
      },
      {
        id: 'hero2-f2',
        formula: 'Công thức B — Góc khuất nghề',
        formulaPattern: 'Phía sau [Hào nhoáng/Bề ngoài] + là [Sự thật kinh hoàng] mà bạn chưa biết',
        checkedIndices: [],
        titles: [
          'PHÍA SAU ÁNH ĐÈN TIỆM NAIL Ở MỸ LÀ GÌ? — NGƯỜI TRONG NGHỀ MỚI DÁM NÓI',
          'GÓC KHUẤT NGHỀ NAIL MỸ: LÀM 12 TIẾNG/NGÀY VẪN KHÔNG DỦ NUÔI CON ĐI HỌC',
          'TẠI SAO TIỆM NAIL VIỆT Ở MỸ ĐỀU CÓ CAMERA? — SỰ THẬT SAU 15 NĂM TRONG NGHỀ',
        ],
      },
    ],
  },

  // ─── HERO 3 ───────────────────────────────────────────────────────────────
  {
    channelId: 'hero-3',
    channelName: 'Kieu Asset Guard',
    channelNameVi: 'Bảo vệ tài sản Việt kiều',
    entries: [
      {
        id: 'hero3-f1',
        formula: 'Công thức A — Con số thiệt hại',
        formulaPattern: '[Đối tượng] + [Con số thiệt hại cụ thể] + [Hành động dẫn đến mất mát] + [Cảnh báo]',
        checkedIndices: [],
        titles: [
          'VIỆT KIỀU MẤT 10 TỶ VÌ GỬI TIỀN VỀ VN CHO EM TRAI GIỮ HỘ — CẢNH BÁO',
          'GIA ĐÌNH VIỆT KIỀU MUA ĐẤT VN MẤT TRẮNG 3 TỶ — LỖ HỔNG PHÁP LÝ KHÔNG AI THẤY',
          'VIỆT KIỀU ĐẦU TƯ 5 TỶ VÀO VN BỊ LỪA ĐẢO — ĐÂY LÀ CÁCH HỌ LẤY TIỀN CỦA BẠN',
          'CHẤN ĐỘNG - VIỆT KIỀU XÂY NHÀ 2 TỶ Ở VN XONG KHÔNG ĐƯỢC VÀO Ở VÌ LUẬT NÀY',
        ],
      },
      {
        id: 'hero3-f2',
        formula: 'Công thức B — Bẫy pháp lý',
        formulaPattern: '[Thủ đoạn/Bẫy] + Khiến Việt kiều [Mất tiền/Mất nhà] + [Cách nhận biết]',
        checkedIndices: [],
        titles: [
          'CHIÊU LỪA ĐẢO ĐẤT ĐAI TẠI VN MÀ NGAY CẢ LUẬT SƯ CŨNG KHÔNG NHẬN RA',
          'TẠI SAO ĐẦU TƯ VÀO VN KHÔNG AN TOÀN DÙ BẠN CÓ HỢP ĐỒNG — SỰ THẬT ĐÁNG SỢ',
          'VIỆT KIỀU MẤT TRẮNG NHÀ VÌ 1 CHỮ KÝ — LUẬT SƯ PHƠI BÀY CHIÊU TRÒ',
        ],
      },
    ],
  },

  // ─── NEW 1 ────────────────────────────────────────────────────────────────
  {
    channelId: 'new-1',
    channelName: 'Migrant Law Files',
    channelNameVi: 'Hồ sơ luật di trú',
    entries: [
      {
        id: 'new1-f1',
        formula: 'Công thức A — Lỗ hổng pháp lý',
        formulaPattern: '[Lỗ hổng/Quy định ẩn] + Khiến Việt kiều [Hậu quả nặng nề] + [Sự thật từ luật sư]',
        checkedIndices: [],
        titles: [
          'LỖ HỔNG VISA MÀ 90% NGƯỜI VIỆT Ở MỸ KHÔNG BIẾT — CÓ THỂ BỊ TRỤC XUẤT BẤT CỨ LÚC NÀO',
          'LUẬT SƯ TIẾT LỘ: TẠI SAO ĐỔI VIỆC LÀM CÓ THỂ HỦY THẺ XANH CỦA BẠN',
          'QUY ĐỊNH ẨN VỀ GREEN CARD MÀ CỤC DI TRÚ KHÔNG BAO GIỜ THÔNG BÁO — PHẢI BIẾT',
          'VỢ/CHỒNG LY HÔN CÓ THỂ MẤT LUÔN VISA — LUẬT SƯ GIẢI THÍCH RÕ',
        ],
      },
      {
        id: 'new1-f2',
        formula: 'Công thức B — Câu chuyện thực tế',
        formulaPattern: '[Tình huống phổ biến] + Dẫn đến [Kết cục bi thảm] + [Cách tránh]',
        checkedIndices: [],
        titles: [
          'CHỈ VÌ 1 CHUYẾN VỀ VN DÀI NGÀY — NGƯỜI ĐÀN ÔNG NÀY MẤT THẺ XANH MỸ',
          'VI PHẠM NHỎ NÀY KHIẾN GIA ĐÌNH VIỆT KIỀU BỊ TÁCH RỜI VĨNH VIỄN — SỰ THẬT PHÁP LÝ',
          'CÔNG DÂN MỸ GỐC VIỆT BỊ TỪ CHỐI NHẬP CẢNH — LUẬT SƯ GIẢI THÍCH TẠI SAO',
        ],
      },
    ],
  },

  // ─── NEW 2 ────────────────────────────────────────────────────────────────
  {
    channelId: 'new-2',
    channelName: 'Elite Kieu Minds',
    channelNameVi: 'Tư duy Việt kiều tinh anh',
    entries: [
      {
        id: 'new2-f1',
        formula: 'Công thức A — Hành trình thành công',
        formulaPattern: '[Từ xuất phát điểm thấp] + Đến [Thành tựu lớn] + Cách tôi [Vượt qua thử thách]',
        checkedIndices: [],
        titles: [
          'TỪ 0 ĐỒNG ĐẾN TRIỆU ĐÔ: VIỆT KIỀU KỂ CÂU CHUYỆN THẬT VỀ 15 NĂM Ở MỸ',
          'NGƯỜI VIỆT ĐẾN MỸ KHÔNG TIẾNG ANH — CÁCH TÔI XÂY DỰNG CÔNG TY 10 TRIỆU ĐÔ',
          'TỪ THỢ NAIL ĐẾN CHỦ CHUỖI TIỆM — BÍ QUYẾT TƯ DUY MÀ NGƯỜI GIÀU KHÔNG CHIA SẺ',
          'VỀ VN TAY TRẮNG RỒI QUAY LẠI MỸ VỚI 2 TRIỆU ĐÔ — ĐÂY LÀ ĐIỀU TÔI LÀM KHÁC',
        ],
      },
    ],
  },

  // ─── NEW 3 ────────────────────────────────────────────────────────────────
  {
    channelId: 'new-3',
    channelName: 'Western Culture Shock',
    channelNameVi: 'Cú sốc văn hóa phương Tây',
    entries: [
      {
        id: 'new3-f1',
        formula: 'Công thức A — So sánh thất bại văn hóa',
        formulaPattern: 'Tại sao [Thói quen/Tư duy người Việt] lại [Thất bại/Gây sốc] tại Mỹ? + [Bài học]',
        checkedIndices: [],
        titles: [
          'TẠI SAO NGƯỜI VIỆT HAY GỬI TIỀN VỀ CHO ĐẠI GIA ĐÌNH LẠI THẤT BẠI Ở MỸ?',
          'THÓI QUEN NÀY CỦA NGƯỜI VIỆT KHIẾN CON CÁI MẤT KẾT NỐI VĂN HÓA — BÀI HỌC ĐẮT GIÁ',
          'TẠI SAO CON VIỆT KIỀU SINH RA Ở MỸ LẠI KHÔNG THÈM NÓI TIẾNG VIỆT? — SỰ THẬT',
          'VĂN HÓA MỸ SỐC NGƯỜI VIỆT HỒI HƯƠNG NHẤT Ở ĐIỀU NÀY — KHÔNG AI CHUẨN BỊ SẴN',
        ],
      },
    ],
  },

  // ─── NEW 4 ────────────────────────────────────────────────────────────────
  {
    channelId: 'new-4',
    channelName: 'Legacy Secrets',
    channelNameVi: 'Bí mật thừa kế',
    entries: [
      {
        id: 'new4-f1',
        formula: 'Công thức A — Gia sản tan vỡ',
        formulaPattern: '[Tài sản lớn] + [Phá vỡ tình thân] + [Sự thật sau bản di chúc]',
        checkedIndices: [],
        titles: [
          'GIA SẢN 50 TỶ PHÁ TAN TÌNH THÂN — SỰ THẬT SAU BẢN DI CHÚC VIỆT KIỀU',
          'CHA MẸ MẤT ĐỂ LẠI NHÀ 3 TỶ: ANH EM VIỆT KIỀU KIỆN NHAU 5 NĂM KHÔNG AI THẮNG',
          'KHÔNG CÓ DI CHÚC — CÁCH TÀI SẢN VIỆT KIỀU BỊ CHIA CHO NGƯỜI KHÔNG NGỜ TỚI',
          'DI CHÚC VIẾT TAY CÓ GIÁ TRỊ KHÔNG? — LUẬT SƯ TIẾT LỘ SỰ THẬT KHIẾN NHIỀU NGƯỜI GIẬT MÌNH',
        ],
      },
    ],
  },

  // ─── NEW 5 ────────────────────────────────────────────────────────────────
  {
    channelId: 'new-5',
    channelName: 'The Nail Insider',
    channelNameVi: 'Người trong nghề Nail',
    entries: [
      {
        id: 'new5-f1',
        formula: 'Công thức A — Bí mật trong nghề',
        formulaPattern: 'Phía sau [Vẻ hào nhoáng] là [Sự thật đen tối] mà bạn chưa biết',
        checkedIndices: [],
        titles: [
          'BÍ MẬT TIỆM NAIL VIỆT Ở MỸ: CHỦ TIỆM DÙNG CHIÊU GÌ ĐỂ GIỮ KHÁCH TRUNG THÀNH?',
          'THỢ NAIL TIẾT LỘ: TẠI SAO BẠN NÊN SỢ TIỆM NAIL RẺ NHẤT KHU PHỐ',
          'PHÍA SAU TIỆM NAIL ÁNH ĐÈN MÀU: 3 BÍ MẬT MÀ CHỦ TIỆM KHÔNG BAO GIỜ KỂ',
          'TIỆM NAIL KIẾM TIỀN THẬT NHƯ THẾ NÀO? — SỰ THẬT NGÀNH NAIL Ở MỸ NĂM 2024',
        ],
      },
    ],
  },

  // ─── COMBO 1 ──────────────────────────────────────────────────────────────
  {
    channelId: 'combo-1',
    channelName: 'Legal Justice Kieu',
    channelNameVi: 'Công lý cho Việt kiều',
    entries: [
      {
        id: 'combo1-f1',
        formula: 'Công thức A — Đòi lại công lý',
        formulaPattern: '[Số tiền mất] + Cách tôi dùng [Công cụ pháp lý] + Khiến kẻ xấu [Trả giá]',
        checkedIndices: [],
        titles: [
          'MẤT 4 TỶ VÌ BỊ LỪA ĐẢO ĐẤT ĐAI — CÁCH TÔI DÙNG LUẬT KHIẾN HỌ PHẢI TRẢ LẠI',
          'VIỆT KIỀU ĐÒI LẠI 2 TỶ SAU 3 NĂM KIỆN TỤNG — ĐÂY LÀ BẰNG CHỨNG QUYẾT ĐỊNH',
          'BỊ LỪA 1,5 TỶ — TÔI ĐÃ DÙNG LUẬT NÀO ĐỂ THẮNG KIỆN Ở VN?',
          'TIỀN MẤT NHƯNG KHÔNG MẤT LUẬT — CÁCH VIỆT KIỀU NÀY ĐÒI LẠI NHÀ SAU 5 NĂM',
        ],
      },
    ],
  },

  // ─── COMBO 2 ──────────────────────────────────────────────────────────────
  {
    channelId: 'combo-2',
    channelName: 'Nail Business Pro',
    channelNameVi: 'Chuyên gia nghề Nail',
    entries: [
      {
        id: 'combo2-f1',
        formula: 'Công thức A — Cạm bẫy kinh doanh',
        formulaPattern: 'Sự thật [Cạm bẫy] trong [Ngành/Lĩnh vực] + Giúp bạn [Kiếm tiền/Tránh họa]',
        checkedIndices: [],
        titles: [
          'SỰ THẬT CẠM BẪY KHI MỞ TIỆM NAIL Ở MỸ — ĐÂY LÀ LÝ DO 70% TIỆM PHÁ SẢN NĂM 1',
          'THUÊ MẶT BẰNG TIỆM NAIL: ĐIỀU KHOẢN HỢP ĐỒNG NÀO SẼ PHÁ HOẠI DOANH NGHIỆP BẠN?',
          'BÍ QUYẾT TĂNG DOANH THU TIỆM NAIL TỪ 15K LÊN 40K$/THÁNG — KHÔNG CẦN MỞ RỘNG',
          'TẠI SAO THỢ NAIL GIỎI NHẤT LUÔN BỎ TIỆM BẠN? — CÁCH GIỮ NHÂN VIÊN HIỆU QUẢ',
        ],
      },
    ],
  },

  // ─── COMBO 3 ──────────────────────────────────────────────────────────────
  {
    channelId: 'combo-3',
    channelName: 'Will & Trust Stories',
    channelNameVi: 'Chuyện di chúc và niềm tin',
    entries: [
      {
        id: 'combo3-f1',
        formula: 'Công thức A — Bài học thừa kế',
        formulaPattern: '[Tình thân] sụp đổ vì [Di chúc/Đất đai] + Bài học cho người [Đang có tài sản]',
        checkedIndices: [],
        titles: [
          'TÌNH ANH EM SỤP ĐỔ VÌ MẢNH ĐẤT 500M2 — BÀI HỌC CHO VIỆT KIỀU ĐANG CÓ TÀI SẢN Ở VN',
          'CON CÁI KIỆN CHA MẸ VÌ DI CHÚC — CÂU CHUYỆN THẬT ĐẰNG SAU GIA ĐÌNH VIỆT KIỀU',
          'TẠI SAO CẦN LẬP TRUST Ở MỸ THAY VÌ DI CHÚC? — LUẬT SƯ GIẢI THÍCH KHÁC BIỆT',
          'DI CHÚC MỸ CÓ HIỆU LỰC Ở VIỆT NAM KHÔNG? — CÂU HỎI VIỆT KIỀU ĐẶT NHIỀU NHẤT',
        ],
      },
    ],
  },

  // ─── COMBO 4 ──────────────────────────────────────────────────────────────
  {
    channelId: 'combo-4',
    channelName: 'Repatriant Wealth',
    channelNameVi: 'Thịnh vượng khi hồi hương',
    entries: [
      {
        id: 'combo4-f1',
        formula: 'Công thức A — Đầu tư thông minh',
        formulaPattern: 'Đừng về VN để [Điều sai] + Hãy về để [Điều đúng] + Cách tôi kiếm [Con số]',
        checkedIndices: [],
        titles: [
          'ĐỪNG VỀ VN ĐỂ HƯỞNG THỤ — HÃY VỀ ĐỂ KINH DOANH VÀ ĐÂY LÀ CÁCH TÔI KIẾM 5 TỶ',
          'VIỆT KIỀU VỀ VN MỞ DOANH NGHIỆP: CƠ HỘI NÀO ĐANG ĐƯỢC BỎ NGỎ NĂM 2024?',
          'TÔI ĐÃ ĐẦU TƯ 10 TỶ VÀO VN VÀ ĐÂY LÀ ĐIỀU TÔI ƯỚC ĐÃ BIẾT TRƯỚC',
          'BẤT ĐỘNG SẢN VN NĂM 2024: VIỆT KIỀU NÊN MUA HAY KHÔNG? — PHÂN TÍCH THỰC TẾ',
        ],
      },
    ],
  },

  // ─── COMBO 5 ──────────────────────────────────────────────────────────────
  {
    channelId: 'combo-5',
    channelName: 'The Real Dream',
    channelNameVi: 'Giấc mơ thực tế',
    entries: [
      {
        id: 'combo5-f1',
        formula: 'Công thức A — Mặt trái giấc mơ',
        formulaPattern: 'Tại sao [Nỗ lực chăm chỉ] vẫn [Kết quả đau lòng]? + Sự thật về [Điều ẩn giấu]',
        checkedIndices: [],
        titles: [
          'TẠI SAO LÀM VIỆC CHĂM CHỈ 20 NĂM Ở MỸ VẪN KHÔNG CÓ NHÀ? — SỰ THẬT KHÔNG AI NÓI',
          'GIẤ MƠ MỸ ĐÃ CHẾT — TẠI SAO THẾ HỆ VIỆT KIỀU THỨ 2 ĐANG QUAY VỀ VN?',
          'LÀM VIỆC 60H/TUẦN Ở MỸ MÀ VẪN CÔ ĐƠN — CÁI GIÁ THẬT SỰ CỦA GIẤC MƠ NHẬP CƯ',
          'CON CÁI VIỆT KIỀU LỚN LÊN Ở MỸ: THÀNH CÔNG HAY ĐỔ VỠ CĂN TÍNH VIỆT NAM?',
        ],
      },
    ],
  },
];
