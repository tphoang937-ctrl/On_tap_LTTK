---
title: "Std. Error Difference – Sai số chuẩn của chênh lệch"
date: 2026-12-01
tags: [lttk, chi-so]
---

# Std. Error Difference – Sai số chuẩn của chênh lệch

- **Bản chất:** sai số chuẩn của $(\bar{x}_1 - \bar{x}_2)$, là mẫu số khi tính $t$ trong [Independent T Test](../Dạng%20bài/Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md).
- **Phương sai đồng nhất:**
  $$S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2} = \frac{17 \cdot 4{,}849^2 + 19 \cdot 3{,}538^2}{36} \approx 17{,}71$$
  $$\mathrm{SE}_{\text{diff}} = S_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}} = 4{,}208 \cdot \sqrt{\frac{1}{18} + \frac{1}{20}} \approx 1{,}36728$$
- **Phương sai không đồng nhất:**
  $$\mathrm{SE}_{\text{diff}} = \sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}} = \sqrt{1{,}14301^2 + 0{,}79107^2} \approx 1{,}39005$$

Related: [Levene](11%20-%20Levene%20Test%20-%20F%20và%20Sig.md) · [t](07%20-%20t%20-%20Giá%20trị%20thống%20kê%20kiểm%20định.md)
