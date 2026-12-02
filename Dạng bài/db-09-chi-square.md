---
title: "Dạng 9 – Kiểm định độc lập bằng bảng chéo (Crosstabs / Chi-Square)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh, chi-square]
aliases: ["Chi-Square", "Crosstabs"]
---

# Dạng 9 – Kiểm định độc lập bằng bảng chéo (Crosstabs / Chi-Square)

**Ưu tiên:** ★★★. Đã ra ở cả [Đề 01](../Đề%20thi/de-thi-01.md) và [Đề 02](../Đề%20thi/de-thi-02.md).

- **Khi nào dùng:** xét mối liên hệ giữa **hai biến định tính**.
- **Giả thuyết:** $H_0$: hai biến độc lập; $H_1$: hai biến có liên hệ (ảnh hưởng lẫn nhau).
- **Bảng SPSS:** Case Processing Summary, Crosstabulation (Count, Expected Count) và [Chi-Square Tests](../Chỉ%20số/cs-bang-chi-square-tests.md).
- **Công thức cho ý b:**
  - $E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$
  - $\mathrm{df} = (r - 1)(c - 1)$
  - $\chi^2 = \sum \frac{(O - E)^2}{E}$
- **Điều kiện áp dụng:** không quá 20% số ô có $E < 5$. Xem chú thích (a) dưới bảng.
- **Kết luận:**
  - Đọc Sig. ở dòng **Pearson Chi-Square**.
  - Nếu có liên hệ, **phải** phân tích [Count so với Expected](../Chỉ%20số/cs-count-expected-count.md) ở từng ô để chỉ ra xu hướng.

Related: [Count và Expected](../Chỉ%20số/cs-count-expected-count.md) · [Chi-Square Tests](../Chỉ%20số/cs-bang-chi-square-tests.md)
