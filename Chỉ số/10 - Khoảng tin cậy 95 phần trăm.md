---
title: "Khoảng tin cậy 95% của chênh lệch (Lower – Upper)"
date: 2026-12-01
tags: [lttk, chi-so, kiem-dinh]
aliases: ["Confidence Interval", "CI"]
---

# Khoảng tin cậy 95% của chênh lệch (Lower – Upper)

- **Bản chất:** khoảng ước lượng với độ tin cậy 95% cho **chênh lệch trung bình của tổng thể** ($\mu - \mu_0$, $\mu_{\text{trước}} - \mu_{\text{sau}}$ hoặc $\mu_1 - \mu_2$).
- **Công thức:** $\mathrm{CI} = \mathrm{MD} \pm t_{\alpha/2;\,\mathrm{df}} \cdot \mathrm{SE}$
  - Ví dụ: $4{,}50 \pm 1{,}984 \times 2{,}249$ cho khoảng $(0{,}04;\, 8{,}96)$.
- **Cách dùng để kiểm định:**
  - Khoảng **không chứa $0$**: bác bỏ $H_0$. Ví dụ [Đề 01](../Đề%20thi/Đề%2001%20-%20Giải%20chi%20tiết.md) là $(0{,}04;\, 8{,}96)$.
  - Khoảng **chứa $0$**: chưa bác bỏ $H_0$. Ví dụ [Đề 02](../Đề%20thi/Đề%2002%20-%20Giải%20chi%20tiết.md) là $(-0{,}31;\, 8{,}71)$.
  - Kết luận từ khoảng tin cậy luôn khớp với [Sig.](09%20-%20Sig%20-%20P-value.md).
- **Câu mẫu:** *"Với độ tin cậy 95%, thời gian chờ trung bình thực tế dài hơn 40 giây khoảng từ 0,04 đến 8,96 giây."*

Related: [Mean Difference](05%20-%20Mean%20Difference%20-%20Chênh%20lệch%20trung%20bình.md) · [Sig.](09%20-%20Sig%20-%20P-value.md)
