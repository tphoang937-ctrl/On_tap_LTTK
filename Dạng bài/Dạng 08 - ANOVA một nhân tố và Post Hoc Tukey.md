---
title: "Dạng 8 – ANOVA một nhân tố và Post Hoc Tukey"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["One-Way ANOVA", "Tukey"]
---

# Dạng 8 – ANOVA một nhân tố và Post Hoc Tukey

**Ưu tiên:** ★★. Chưa ra trong hai đề.

- **Khi nào dùng:** so sánh trung bình của **từ 3 nhóm trở lên**.
- **Giả thuyết:** $H_0: \mu_1 = \mu_2 = \dots = \mu_k$; $H_1$: có ít nhất hai nhóm có trung bình khác nhau.
- **Bảng SPSS:**
  - Descriptives
  - Test of Homogeneity of Variances ([Levene](Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md))
  - **ANOVA**: Sum of Squares, $\mathrm{df}$, Mean Square, $F$, Sig.
  - **Multiple Comparisons** (Tukey HSD)
- **Công thức cho ý b:**
  - $\mathrm{df}_{\text{giữa}} = k - 1$ ; $\mathrm{df}_{\text{trong}} = N - k$ ; $\mathrm{df}_{\text{tổng}} = N - 1$
  - $\mathrm{SS}_{\text{tổng}} = \mathrm{SS}_{\text{giữa}} + \mathrm{SS}_{\text{trong}}$
  - $\mathrm{MS} = \frac{\mathrm{SS}}{\mathrm{df}}$
  - $F = \frac{\mathrm{MS}_{\text{giữa}}}{\mathrm{MS}_{\text{trong}}}$
- **Cách làm:**
  - Nếu $\mathrm{Sig.}_{\text{ANOVA}} < 0{,}05$, xem bảng Tukey.
  - Những cặp có $\mathrm{Sig.} < 0{,}05$ (SPSS đánh dấu `*` ở Mean Difference) là các cặp khác nhau thực sự.
  - Dựa vào dấu của $\mathrm{MD}$ để nói nhóm nào cao hơn.

Related: [Levene](Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) · [Independent T](Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) · [Phi tham số](Dạng%2007%20-%20Kiểm%20định%20phi%20tham%20số%20về%20trung%20vị.md)
