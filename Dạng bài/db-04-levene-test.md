---
title: "Dạng 4 – Kiểm định đồng nhất phương sai (Levene)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["Levene Test"]
---

# Dạng 4 – Kiểm định đồng nhất phương sai (Levene)

**Ưu tiên:** ★★★. Đi kèm [Independent T](db-05-independent-t-test.md) và ANOVA.

- **Giả thuyết:** $H_0: \sigma_1^2 = \sigma_2^2$ (phương sai đồng nhất); $H_1: \sigma_1^2 \neq \sigma_2^2$.
- **Quy tắc chọn hàng số liệu:**
  - $\mathrm{Sig.}_{\text{Levene}} > 0{,}05$: đọc hàng **Equal variances assumed**, $\mathrm{df} = n_1 + n_2 - 2$.
  - $\mathrm{Sig.}_{\text{Levene}} < 0{,}05$: đọc hàng **Equal variances not assumed**, $\mathrm{df}$ theo Welch.
- **Lưu ý:** Levene chỉ để chọn hàng, **không** dùng để kết luận về trung bình.
- **Trong ANOVA:** đọc bảng *Test of Homogeneity of Variances*.

Related: [Levene F, Sig.](../Chỉ%20số/cs-levene-f-sig.md) · [Independent T](db-05-independent-t-test.md) · [ANOVA](db-08-anova-tukey.md)
