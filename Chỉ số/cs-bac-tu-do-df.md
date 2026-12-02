---
title: "df – Bậc tự do"
date: 2026-12-01
tags: [lttk, chi-so]
aliases: ["Bậc tự do"]
---

# df – Bậc tự do

- **Bản chất:** số giá trị được tự do biến thiên. $\mathrm{df}$ quyết định hình dạng phân phối $t$ hoặc $\chi^2$ dùng để tính Sig.

| Kiểm định | Công thức | Ví dụ |
|---|---|---|
| One-Sample | $n - 1$ | $100 - 1 = 99$ |
| Paired | $n - 1$ ($n$ là số cặp) | $36 - 1 = 35$ |
| Independent, phương sai đồng nhất | $n_1 + n_2 - 2$ | $18 + 20 - 2 = 36$ |
| Independent, phương sai không đồng nhất | Welch, thường lẻ | $30{,}853$ (không cần tính tay) |
| Chi-Square | $(r - 1)(c - 1)$ | $(3 - 1)(3 - 1) = 4$ |
| Linear-by-Linear | luôn bằng $1$ | $1$ |
| ANOVA | $k - 1$ ; $N - k$ | |

Related: [t](cs-gia-tri-t.md) · [Bảng công thức](../Tổng%20quan/tq-bang-cong-thuc.md)
