---
title: "Dạng 4 – Kiểm định đồng nhất phương sai (Levene)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["Levene Test"]
---

# Dạng 4 – Kiểm định đồng nhất phương sai (Levene)

**Ưu tiên:** ★★★. Đi kèm [Independent T](Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) và ANOVA.

- **Giả thuyết:** $H_0: \sigma_1^2 = \sigma_2^2$ (phương sai đồng nhất); $H_1: \sigma_1^2 \neq \sigma_2^2$.
- **Quy tắc chọn hàng số liệu:**
  - $\mathrm{Sig.}_{\text{Levene}} > 0{,}05$: đọc hàng **Equal variances assumed**, $\mathrm{df} = n_1 + n_2 - 2$.
  - $\mathrm{Sig.}_{\text{Levene}} < 0{,}05$: đọc hàng **Equal variances not assumed**, $\mathrm{df}$ theo Welch.
- **Lưu ý:** Levene chỉ để chọn hàng, **không** dùng để kết luận về trung bình.
- **Trong ANOVA:** đọc bảng *Test of Homogeneity of Variances*.

Related: [Levene F, Sig.](../Chỉ%20số/11%20-%20Levene%20Test%20-%20F%20và%20Sig.md) · [Independent T](Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) · [ANOVA](Dạng%2008%20-%20ANOVA%20một%20nhân%20tố%20và%20Post%20Hoc%20Tukey.md)
