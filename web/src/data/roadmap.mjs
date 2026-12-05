// Lộ trình học: mỗi mục trỏ tới tệp nguồn (đường dẫn từ gốc repo).
// scripts/sync-content.mjs sẽ cảnh báo nếu một mục không còn tồn tại.
// kind: 'doc' = đọc lý thuyết, 'index' = tra cứu chỉ số, 'practice' = thực hành SPSS, 'exam' = luyện đề

const TQ = (f) => `Tổng quan/${f}.md`;
const DB = (f) => `Dạng bài/${f}.md`;
const CS = (f) => `Chỉ số/${f}.md`;
const TH = (f) => `Bài thực hành/${f}/README.md`;
const DT = (f) => `Đề thi/${f}.md`;

export const ROADMAP = [
  {
    id: 'g0',
    title: 'Định hướng',
    duration: '1 buổi',
    goal: 'Hiểu đề thi hỏi gì và mỗi câu chấm theo khung ý a, b, c ra sao.',
    checkpoint: 'Nói được ý a, ý b, ý c khác nhau thế nào và nên chia 90 phút ra sao.',
    items: [
      { src: TQ('01 - Cấu trúc đề thi'), kind: 'doc' },
      { src: TQ('02 - Ba dạng yêu cầu cốt lõi'), kind: 'doc' },
      { src: TQ('05 - Phân bổ thời gian và mẹo làm bài'), kind: 'doc' },
    ],
  },
  {
    id: 'g1',
    title: 'Nền tảng',
    duration: '1–2 buổi',
    goal: 'Nắm quy trình kiểm định 4 bước và các chỉ số xuất hiện ở mọi bảng SPSS.',
    checkpoint: 'Nhìn một giá trị Sig. bất kỳ, kết luận được bác bỏ hay chưa đủ cơ sở bác bỏ H₀ và giải thích được khoảng tin cậy.',
    items: [
      { src: TQ('03 - Quy trình kiểm định 4 bước'), kind: 'doc' },
      { src: CS('01 - N - Cỡ mẫu'), kind: 'index' },
      { src: CS('02 - Mean - Trung bình mẫu'), kind: 'index' },
      { src: CS('03 - Std Deviation - Độ lệch chuẩn mẫu'), kind: 'index' },
      { src: CS('04 - Std Error Mean - Sai số chuẩn trung bình'), kind: 'index' },
      { src: CS('09 - Sig - P-value'), kind: 'index' },
      { src: CS('10 - Khoảng tin cậy 95 phần trăm'), kind: 'index' },
      { src: DB('Dạng 01 - Thống kê mô tả Descriptives'), kind: 'doc' },
      { src: TH('Bài 01 - Ước lượng trung bình'), kind: 'practice' },
    ],
  },
  {
    id: 'g2',
    title: 'Kiểm định một mẫu ★★★',
    duration: '1–2 buổi',
    goal: 'Thành thạo One-Sample T Test, cả kiểm định hai phía và một phía.',
    checkpoint: 'Tự tính lại SE, t, df và khoảng tin cậy từ bảng One-Sample; biết khi nào chia đôi Sig.',
    items: [
      { src: DB('Dạng 02 - Kiểm định trung bình một mẫu One-Sample T Test'), kind: 'doc' },
      { src: CS('07 - t - Giá trị thống kê kiểm định'), kind: 'index' },
      { src: CS('08 - df - Bậc tự do'), kind: 'index' },
      { src: TH('Bài 02 - Kiểm định chuẩn và trung bình'), kind: 'practice' },
      { src: TH('Bài 03 - Kiểm định một phía vòng đệm'), kind: 'practice' },
      { src: TH('Bài 04 - Kiểm định một phía thời gian ngủ'), kind: 'practice' },
    ],
  },
  {
    id: 'g3',
    title: 'So sánh hai trung bình ★★★',
    duration: '2 buổi',
    goal: 'Phân biệt mẫu độc lập và mẫu theo cặp; dùng Levene để chọn đúng hàng số liệu.',
    checkpoint: 'Với bảng Independent Samples Test, chọn đúng hàng theo Levene và kết luận nhóm nào cao hơn.',
    items: [
      { src: DB('Dạng 04 - Kiểm định đồng nhất phương sai Levene'), kind: 'doc' },
      { src: CS('11 - Levene Test - F và Sig'), kind: 'index' },
      { src: DB('Dạng 05 - So sánh hai trung bình độc lập Independent-Samples T Test'), kind: 'doc' },
      { src: CS('05 - Mean Difference - Chênh lệch trung bình'), kind: 'index' },
      { src: CS('06 - Std Error Difference - Sai số chuẩn chênh lệch'), kind: 'index' },
      { src: TH('Bài 05 - So sánh hai trung bình độc lập'), kind: 'practice' },
      { src: DB('Dạng 06 - So sánh hai trung bình theo cặp Paired-Samples T Test'), kind: 'doc' },
      { src: TH('Bài 07 - So sánh trung bình theo cặp'), kind: 'practice' },
    ],
  },
  {
    id: 'g4',
    title: 'Biến định tính ★★★',
    duration: '2 buổi',
    goal: 'Kiểm định tỉ lệ bằng Binomial và kiểm định tính độc lập bằng Chi-Square.',
    checkpoint: 'Tính Expected Count của một ô bất kỳ, đọc chú thích (a) của bảng Binomial, mô tả xu hướng Count so với Expected.',
    items: [
      { src: DB('Dạng 10 - Kiểm định tỉ lệ Binomial Test'), kind: 'doc' },
      { src: CS('14 - Binomial - Observed và Test Prop'), kind: 'index' },
      { src: TH('Bài 10 - Kiểm định tỉ lệ sinh viên'), kind: 'practice' },
      { src: TH('Bài 11 - Kiểm định tỉ lệ chờ đáng kể'), kind: 'practice' },
      { src: TH('Bài 12 - So sánh hai tỉ lệ'), kind: 'practice' },
      { src: DB('Dạng 09 - Kiểm định độc lập Crosstabs và Chi-Square'), kind: 'doc' },
      { src: CS('12 - Count và Expected Count'), kind: 'index' },
      { src: CS('13 - Bảng Chi-Square Tests'), kind: 'index' },
      { src: TH('Bài 13 - Kiểm định độc lập hút thuốc'), kind: 'practice' },
      { src: TH('Bài 14 - Kiểm định độc lập bình gốm'), kind: 'practice' },
    ],
  },
  {
    id: 'g5',
    title: 'Mở rộng ★★ / ★',
    duration: '1 buổi',
    goal: 'Biết khi nào cần kiểm tra phân phối chuẩn, khi nào dùng ANOVA và phi tham số.',
    checkpoint: 'Với một bộ dữ liệu mới, chọn được đúng phép kiểm định theo sơ đồ pipeline.',
    items: [
      { src: DB('Dạng 03 - Kiểm định phân phối chuẩn Shapiro-Wilk'), kind: 'doc' },
      { src: DB('Dạng 08 - ANOVA một nhân tố và Post Hoc Tukey'), kind: 'doc' },
      { src: TH('Bài 08 - ANOVA ba ca làm việc'), kind: 'practice' },
      { src: TH('Bài 09 - ANOVA ba giống lúa'), kind: 'practice' },
      { src: DB('Dạng 07 - Kiểm định phi tham số về trung vị'), kind: 'doc' },
      { src: TH('Bài 06 - So sánh trung vị độc lập'), kind: 'practice' },
    ],
  },
  {
    id: 'g6',
    title: 'Luyện đề',
    duration: '2 buổi',
    goal: 'Làm trọn vẹn một đề 4 câu trong 90 phút, trình bày đủ ý a, b, c.',
    checkpoint: 'Tự làm Đề 02 trong 90 phút không xem tài liệu, sau đó chấm theo lời giải chi tiết.',
    items: [
      { src: TQ('04 - Bảng công thức cho ý b'), kind: 'doc' },
      { src: TQ('06 - Sơ đồ Pipeline xử lý dữ liệu'), kind: 'doc' },
      { src: DT('Đề 01 - Bài học điền chỗ trống'), kind: 'exam' },
      { src: DT('Đề 01 - Giải chi tiết'), kind: 'exam' },
      { src: DT('Đề 02 - Bài học điền chỗ trống'), kind: 'exam' },
      { src: DT('Đề 02 - Giải chi tiết'), kind: 'exam' },
    ],
  },
];

export const KIND_LABELS = {
  doc: 'Lý thuyết',
  index: 'Chỉ số',
  practice: 'Thực hành',
  exam: 'Luyện đề',
};
