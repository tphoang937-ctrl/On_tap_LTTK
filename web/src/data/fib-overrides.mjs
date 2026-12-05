// Ghi đè phương án sai cho bài điền chỗ trống khi phương án tự sinh chưa hợp lý.
// Khoá: "<slug trang>/c<số câu>/<số ô>". Giá trị: 1–3 phương án sai.
// Viết công thức trong dấu $...$, ví dụ "$\\mu \\le 40$".

const D1 = 'de-thi/de-01-bai-hoc-dien-cho-trong';
const D2 = 'de-thi/de-02-bai-hoc-dien-cho-trong';

const XU_HUONG_SAI = [
  'Mức độ hút thuốc càng tăng thì tỉ lệ cao huyết áp càng giảm.',
  'Tỉ lệ cao huyết áp gần như nhau ở mọi mức độ hút thuốc.',
  'Hút thuốc chỉ làm tăng tỉ lệ huyết áp thấp, không ảnh hưởng đến cao huyết áp.',
];

export const FIB_OVERRIDES = {
  // Đề 01
  [`${D1}/c1/12`]: ['lớn hơn 0,7 (lớn hơn 70%)', 'bằng 0,7 (bằng 70%)', 'khác 0,7 (khác 70%)'],
  [`${D1}/c4/21`]: ['1 (11,1%)', '2 (22,2%)', '9 (100%)'],
  [`${D1}/c4/38`]: ['Tổng hàng chứa ô đang xét (115)', 'Số ô của bảng chéo (9)', 'Expected Count nhỏ nhất (5,54)'],
  [`${D1}/c4/42`]: [
    'Việc hút thuốc lá và tình trạng huyết áp có mối liên hệ (hút thuốc có ảnh hưởng đến huyết áp).',
    'Hút thuốc lá làm tăng tỉ lệ cao huyết áp.',
    'Tỉ lệ cao huyết áp ở người hút thuốc lớn hơn người không hút thuốc.',
  ],
  [`${D1}/c4/43`]: [
    'Việc hút thuốc lá và tình trạng huyết áp độc lập nhau (hút thuốc không ảnh hưởng đến huyết áp).',
    'Hút thuốc lá làm giảm tỉ lệ cao huyết áp.',
    'Tỉ lệ hút thuốc ở mọi nhóm huyết áp đều bằng nhau.',
  ],
  [`${D1}/c4/64`]: XU_HUONG_SAI,

  // Đề 02
  [`${D2}/c1/12`]: [
    'kiểm định phân phối chuẩn của năng suất hai giống',
    'so sánh năng suất trung bình của hai giống lúa',
    'kiểm định tính độc lập giữa giống lúa và năng suất',
  ],
  [`${D2}/c3/12`]: [
    'Mean và Std. Deviation của từng thời điểm',
    'F và Sig. của kiểm định Levene',
    'Pearson Chi-Square và bậc tự do',
  ],
  [`${D2}/c4/18`]: [
    'Thói quen hút thuốc lá và tình trạng huyết áp có mối liên hệ.',
    'Hút thuốc lá làm tăng tỉ lệ cao huyết áp.',
    'Tỉ lệ cao huyết áp ở người hút thuốc lớn hơn người không hút thuốc.',
  ],
  [`${D2}/c4/19`]: [
    'Thói quen hút thuốc lá và tình trạng huyết áp độc lập nhau.',
    'Hút thuốc lá làm giảm tỉ lệ cao huyết áp.',
    'Tỉ lệ hút thuốc ở mọi nhóm huyết áp đều bằng nhau.',
  ],
  [`${D2}/c4/31`]: XU_HUONG_SAI,
};
