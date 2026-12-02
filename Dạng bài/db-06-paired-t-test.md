---
title: "Dạng 6 – So sánh hai trung bình theo cặp (Paired-Samples T Test)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["Paired-Samples T Test"]
---

# Dạng 6 – So sánh hai trung bình theo cặp (Paired-Samples T Test)

**Ưu tiên:** ★★★. Đã ra ở cả [Đề 01](../Đề%20thi/de-thi-01.md) và [Đề 02](../Đề%20thi/de-thi-02.md).

- **Khi nào dùng:** đo **cùng một nhóm đối tượng** ở hai thời điểm, trước và sau một tác động.
- **Giả thuyết:**
  - Hỏi "có thay đổi": $H_0: \mu_{\text{trước}} = \mu_{\text{sau}}$; $H_1: \mu_{\text{trước}} \neq \mu_{\text{sau}}$.
  - Hỏi "có tăng": $H_1: \mu_{\text{sau}} > \mu_{\text{trước}}$. $\mathrm{Sig.}_{\text{1-tailed}} = \frac{\mathrm{Sig.}_{\text{2-tailed}}}{2}$, với điều kiện $t < 0$ khi lấy hiệu $\text{Trước} - \text{Sau}$.
- **Bảng SPSS:** Paired Samples Statistics và Paired Samples Test (Mean, $S_d$, $\mathrm{SE}_d$, $\mathrm{CI}$, $t$, $\mathrm{df}$, Sig. của các hiệu).
- **Công thức cho ý b:**
  - $\bar{d} = \bar{x}_{\text{trước}} - \bar{x}_{\text{sau}}$
  - $\mathrm{SE}_d = \frac{S_d}{\sqrt{n}}$
  - $t = \frac{\bar{d}}{\mathrm{SE}_d}$
  - $\mathrm{df} = n - 1$ ($n$ là số cặp)
- **Bẫy:** [Mean Difference](../Chỉ%20số/cs-mean-difference.md) ($\text{Trước} - \text{Sau}$) $< 0$ nghĩa là điểm **sau** cao hơn.
- **Bảng Paired Samples Test bị thiếu** (như [Đề 02](../Đề%20thi/de-thi-02.md)): vẫn tính được $\mathrm{MD} =$ hiệu hai giá trị Mean, nhưng **không** suy ra được $S_d$.

Related: [Mean Difference](../Chỉ%20số/cs-mean-difference.md) · [Quy trình 4 bước](../Tổng%20quan/tq-quy-trinh-kiem-dinh-4-buoc.md)
