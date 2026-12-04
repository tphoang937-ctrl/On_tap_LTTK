---
title: "Bảng Chi-Square Tests – các dòng"
date: 2026-12-01
tags: [lttk, chi-so, chi-square]
---

# Bảng Chi-Square Tests – các dòng

- **Pearson Chi-Square:** $\chi^2 = \sum \frac{(O - E)^2}{E}$. Đây là dòng **chính** để kết luận. Ví dụ $\mathrm{Value} = 42{,}662$, $\mathrm{df} = 4$, `Sig. = .000`.
- **Likelihood Ratio:** một cách tính khác, kết quả thường gần với Pearson, dùng để đối chiếu.
- **Linear-by-Linear Association ($\mathrm{df} = 1$):** kiểm định **xu hướng tuyến tính** giữa hai biến **thứ bậc**. Ví dụ: hút thuốc càng nhiều thì huyết áp càng có xu hướng cao.
- **N of Valid Cases:** tổng số quan sát hợp lệ.
- **Chú thích (a):**
  - *"0 cells (0.0%) have expected count less than 5"*: thỏa điều kiện áp dụng (không quá 20% số ô có $E < 5$).
  - *"minimum expected count is 5.54"*: $E$ nhỏ nhất ($\frac{41 \times 27}{200}$).

Related: [Count và Expected](12%20-%20Count%20và%20Expected%20Count.md) · [Chi-Square](../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md)
