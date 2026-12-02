---
title: "Bảng công thức cho ý b"
date: 2026-12-01
tags: [lttk, tong-quan, cong-thuc]
---

# Bảng công thức cho ý b

| Chỉ số | Công thức | Dùng trong |
|---|---|---|
| [SE Mean](../Chỉ%20số/cs-std-error-mean.md) | $\mathrm{SE} = \frac{S}{\sqrt{n}}$ | Mọi kiểm định T |
| [Mean Difference](../Chỉ%20số/cs-mean-difference.md) | $\bar{x} - \mu_0$ ; $\bar{x}_{\text{trước}} - \bar{x}_{\text{sau}}$ ; $\bar{x}_1 - \bar{x}_2$ | One-Sample ; Paired ; Independent |
| [t](../Chỉ%20số/cs-gia-tri-t.md) | $t = \frac{\mathrm{MD}}{\mathrm{SE}}$ (với $\mathrm{SE}$ tương ứng) | Mọi kiểm định T |
| [df](../Chỉ%20số/cs-bac-tu-do-df.md) | $\mathrm{df} = n - 1$ | One-Sample, Paired ($n$ là số cặp) |
| $\mathrm{df}$ | $\mathrm{df} = n_1 + n_2 - 2$ | Independent, phương sai đồng nhất |
| $\mathrm{SE}$ của hiệu (Paired) | $\mathrm{SE}_d = \frac{S_d}{\sqrt{n}}$ | Paired |
| Phương sai gộp | $S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}$ | Independent, phương sai đồng nhất |
| [Std. Error Difference](../Chỉ%20số/cs-std-error-difference.md) | $S_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}$ ; $\sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}}$ | Đồng nhất ; không đồng nhất |
| [Khoảng tin cậy 95%](../Chỉ%20số/cs-khoang-tin-cay-95.md) | $\mathrm{MD} \pm t_{0{,}025;\,\mathrm{df}} \cdot \mathrm{SE}$ | Mọi kiểm định T |
| [Expected Count](../Chỉ%20số/cs-count-expected-count.md) | $E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$ | Chi-Square |
| $\mathrm{df}$ Chi-Square | $\mathrm{df} = (r - 1)(c - 1)$ | Chi-Square |
| $\chi^2$ Pearson | $\chi^2 = \sum \frac{(O - E)^2}{E}$ | Chi-Square |
| [Observed Prop.](../Chỉ%20số/cs-observed-test-prop.md) | $\hat{p} = \frac{\text{số quan sát của nhóm}}{N}$ | Binomial |
| $\mathrm{df}$ ANOVA | $\mathrm{df}_{\text{giữa}} = k - 1$ ; $\mathrm{df}_{\text{trong}} = N - k$ ; $\mathrm{df}_{\text{tổng}} = N - 1$ | ANOVA |
| $F$ ANOVA | $F = \frac{\mathrm{MS}_{\text{giữa}}}{\mathrm{MS}_{\text{trong}}}$, với $\mathrm{MS} = \frac{\mathrm{SS}}{\mathrm{df}}$ | ANOVA |
| Variance | $S^2$ | Descriptives |

**Giá trị $t$ tới hạn hay dùng:** $t_{0{,}025;\,35} \approx 2{,}030$ · $t_{0{,}025;\,36} \approx 2{,}028$ · $t_{0{,}025;\,99} \approx 1{,}984$

Related: [Ba dạng yêu cầu](tq-ba-dang-yeu-cau.md) · [Bậc tự do df](../Chỉ%20số/cs-bac-tu-do-df.md)
