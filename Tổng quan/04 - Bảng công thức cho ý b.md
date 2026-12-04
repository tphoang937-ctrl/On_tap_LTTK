---
title: "Bảng công thức cho ý b"
date: 2026-12-01
tags: [lttk, tong-quan, cong-thuc]
---

# Bảng công thức cho ý b

| Chỉ số | Công thức | Dùng trong |
|---|---|---|
| [SE Mean](../Chỉ%20số/04%20-%20Std%20Error%20Mean%20-%20Sai%20số%20chuẩn%20trung%20bình.md) | $\mathrm{SE} = \frac{S}{\sqrt{n}}$ | Mọi kiểm định T |
| [Mean Difference](../Chỉ%20số/05%20-%20Mean%20Difference%20-%20Chênh%20lệch%20trung%20bình.md) | $\bar{x} - \mu_0$ ; $\bar{x}_{\text{trước}} - \bar{x}_{\text{sau}}$ ; $\bar{x}_1 - \bar{x}_2$ | One-Sample ; Paired ; Independent |
| [t](../Chỉ%20số/07%20-%20t%20-%20Giá%20trị%20thống%20kê%20kiểm%20định.md) | $t = \frac{\mathrm{MD}}{\mathrm{SE}}$ (với $\mathrm{SE}$ tương ứng) | Mọi kiểm định T |
| [df](../Chỉ%20số/08%20-%20df%20-%20Bậc%20tự%20do.md) | $\mathrm{df} = n - 1$ | One-Sample, Paired ($n$ là số cặp) |
| $\mathrm{df}$ | $\mathrm{df} = n_1 + n_2 - 2$ | Independent, phương sai đồng nhất |
| $\mathrm{SE}$ của hiệu (Paired) | $\mathrm{SE}_d = \frac{S_d}{\sqrt{n}}$ | Paired |
| Phương sai gộp | $S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}$ | Independent, phương sai đồng nhất |
| [Std. Error Difference](../Chỉ%20số/06%20-%20Std%20Error%20Difference%20-%20Sai%20số%20chuẩn%20chênh%20lệch.md) | $S_p \sqrt{\frac{1}{n_1} + \frac{1}{n_2}}$ ; $\sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}}$ | Đồng nhất ; không đồng nhất |
| [Khoảng tin cậy 95%](../Chỉ%20số/10%20-%20Khoảng%20tin%20cậy%2095%20phần%20trăm.md) | $\mathrm{MD} \pm t_{0{,}025;\,\mathrm{df}} \cdot \mathrm{SE}$ | Mọi kiểm định T |
| [Expected Count](../Chỉ%20số/12%20-%20Count%20và%20Expected%20Count.md) | $E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$ | Chi-Square |
| $\mathrm{df}$ Chi-Square | $\mathrm{df} = (r - 1)(c - 1)$ | Chi-Square |
| $\chi^2$ Pearson | $\chi^2 = \sum \frac{(O - E)^2}{E}$ | Chi-Square |
| [Observed Prop.](../Chỉ%20số/14%20-%20Binomial%20-%20Observed%20và%20Test%20Prop.md) | $\hat{p} = \frac{\text{số quan sát của nhóm}}{N}$ | Binomial |
| $\mathrm{df}$ ANOVA | $\mathrm{df}_{\text{giữa}} = k - 1$ ; $\mathrm{df}_{\text{trong}} = N - k$ ; $\mathrm{df}_{\text{tổng}} = N - 1$ | ANOVA |
| $F$ ANOVA | $F = \frac{\mathrm{MS}_{\text{giữa}}}{\mathrm{MS}_{\text{trong}}}$, với $\mathrm{MS} = \frac{\mathrm{SS}}{\mathrm{df}}$ | ANOVA |
| Variance | $S^2$ | Descriptives |

**Giá trị $t$ tới hạn hay dùng:** $t_{0{,}025;\,35} \approx 2{,}030$ · $t_{0{,}025;\,36} \approx 2{,}028$ · $t_{0{,}025;\,99} \approx 1{,}984$

Related: [Ba dạng yêu cầu](02%20-%20Ba%20dạng%20yêu%20cầu%20cốt%20lõi.md) · [Bậc tự do df](../Chỉ%20số/08%20-%20df%20-%20Bậc%20tự%20do.md)
