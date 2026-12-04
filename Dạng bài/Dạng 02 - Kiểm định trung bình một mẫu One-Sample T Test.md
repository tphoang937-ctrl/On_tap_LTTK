---
title: "Dạng 2 – Kiểm định trung bình một mẫu (One-Sample T Test)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["One-Sample T Test"]
---

# Dạng 2 – Kiểm định trung bình một mẫu (One-Sample T Test)

**Ưu tiên:** ★★★. Đã ra ở cả [Đề 01](../Đề%20thi/Đề%2001%20-%20Giải%20chi%20tiết.md) và [Đề 02](../Đề%20thi/Đề%2002%20-%20Giải%20chi%20tiết.md).

- **Khi nào dùng:** so sánh trung bình tổng thể $\mu$ với một con số được công bố hoặc báo cáo ($\mu_0$).
- **Giả thuyết:** $H_0: \mu = \mu_0$ (số liệu báo cáo đúng); $H_1: \mu \neq \mu_0$.
- **Bảng SPSS:** One-Sample Statistics ($N$, Mean, $S$, $\mathrm{SE}$) và One-Sample Test ($\text{Test Value} = \mu_0$; $t$, $\mathrm{df}$, Sig., $\mathrm{MD}$, $\mathrm{CI}$).
- **Công thức cho ý b:**
  - $\mathrm{SE} = \frac{S}{\sqrt{n}}$
  - $\mathrm{df} = n - 1$
  - $\mathrm{MD} = \bar{x} - \mu_0$
  - $t = \frac{\mathrm{MD}}{\mathrm{SE}}$
  - $\mathrm{CI} = \mathrm{MD} \pm t_{\alpha/2;\,\mathrm{df}} \cdot \mathrm{SE}$
- **Kết luận:**
  - $\mathrm{Sig.} \ge 0{,}05$: số liệu báo cáo **đáng tin**.
  - $\mathrm{Sig.} < 0{,}05$: báo cáo **không đáng tin**. Sau đó dựa vào dấu của $\mathrm{MD}$ để nói thực tế cao hơn hay thấp hơn.

Related: [Quy trình 4 bước](../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) · [t](../Chỉ%20số/07%20-%20t%20-%20Giá%20trị%20thống%20kê%20kiểm%20định.md) · [Khoảng tin cậy 95%](../Chỉ%20số/10%20-%20Khoảng%20tin%20cậy%2095%20phần%20trăm.md)
