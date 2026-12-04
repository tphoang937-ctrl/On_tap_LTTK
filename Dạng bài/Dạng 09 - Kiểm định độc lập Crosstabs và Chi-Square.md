---
title: "Dạng 9 – Kiểm định độc lập bằng bảng chéo (Crosstabs / Chi-Square)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh, chi-square]
aliases: ["Chi-Square", "Crosstabs"]
---

# Dạng 9 – Kiểm định độc lập bằng bảng chéo (Crosstabs / Chi-Square)

**Ưu tiên:** ★★★. Đã ra ở cả [Đề 01](../Đề%20thi/Đề%2001%20-%20Giải%20chi%20tiết.md) và [Đề 02](../Đề%20thi/Đề%2002%20-%20Giải%20chi%20tiết.md).

- **Khi nào dùng:** xét mối liên hệ giữa **hai biến định tính**.
- **Giả thuyết:** $H_0$: hai biến độc lập; $H_1$: hai biến có liên hệ (ảnh hưởng lẫn nhau).
- **Bảng SPSS:** Case Processing Summary, Crosstabulation (Count, Expected Count) và [Chi-Square Tests](../Chỉ%20số/13%20-%20Bảng%20Chi-Square%20Tests.md).
- **Công thức cho ý b:**
  - $E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$
  - $\mathrm{df} = (r - 1)(c - 1)$
  - $\chi^2 = \sum \frac{(O - E)^2}{E}$
- **Điều kiện áp dụng:** không quá 20% số ô có $E < 5$. Xem chú thích (a) dưới bảng.
- **Kết luận:**
  - Đọc Sig. ở dòng **Pearson Chi-Square**.
  - Nếu có liên hệ, **phải** phân tích [Count so với Expected](../Chỉ%20số/12%20-%20Count%20và%20Expected%20Count.md) ở từng ô để chỉ ra xu hướng.

Related: [Count và Expected](../Chỉ%20số/12%20-%20Count%20và%20Expected%20Count.md) · [Chi-Square Tests](../Chỉ%20số/13%20-%20Bảng%20Chi-Square%20Tests.md)
