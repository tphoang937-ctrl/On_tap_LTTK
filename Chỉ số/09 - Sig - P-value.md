---
title: "Sig. – P-value (mức ý nghĩa quan sát)"
date: 2026-12-01
tags: [lttk, chi-so, kiem-dinh]
aliases: ["P-value", "P-giá trị"]
---

# Sig. – P-value (mức ý nghĩa quan sát)

- **Bản chất:** xác suất thu được kết quả mẫu chênh lệch **bằng hoặc hơn** mức đang quan sát, **với giả định $H_0$ đúng**.
- **Quy tắc:**
  - $\mathrm{Sig.} < \alpha = 0{,}05$: **bác bỏ $H_0$**.
  - $\mathrm{Sig.} \ge 0{,}05$: **chưa đủ cơ sở bác bỏ $H_0$**.
- **Các loại Sig.:**
  - **Sig. (2-tailed):** kiểm định hai phía, $H_1$ có dạng $\neq$.
  - **Exact Sig. (1-tailed):** một phía, tính chính xác. Dùng trong Binomial, chiều của $H_1$ ghi ở chú thích (a).
  - **Sig. của Levene:** chỉ dùng để chọn hàng số liệu, không kết luận về trung bình.
  - **Asymptotic Significance:** Sig. của Chi-Square, tính theo phân phối xấp xỉ.
- **Lưu ý:**
  - `.000` nghĩa là $< 0{,}0005$, nên viết $\mathrm{Sig.} < 0{,}001$.
  - Sig. **không phải** xác suất để $H_0$ đúng.
  - Kiểm định một phía từ Sig. (2-tailed): chia 2, với điều kiện dấu của $t$ đúng chiều $H_1$.

Related: [Quy trình 4 bước](../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) · [Khoảng tin cậy 95%](10%20-%20Khoảng%20tin%20cậy%2095%20phần%20trăm.md)
