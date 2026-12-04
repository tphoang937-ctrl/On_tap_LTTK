---
title: "Count và Expected Count – Tần số quan sát và kỳ vọng"
date: 2026-12-01
tags: [lttk, chi-so, chi-square]
---

# Count và Expected Count – Tần số quan sát và kỳ vọng

- **Count ($O$):** số quan sát **thực tế** trong ô. Ví dụ có 29 người hút thường xuyên bị cao huyết áp.
- **Expected Count ($E$):** số quan sát **lẽ ra có** nếu hai biến **độc lập** (tức nếu $H_0$ đúng).
- **Công thức:**
  $$E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$$
  - Ví dụ: $\frac{41 \times 65}{200} = 13{,}3$ ; $\frac{115 \times 27}{200} = 15{,}5$
- **Cách đọc xu hướng:**
  - $O > E$: tổ hợp đó xuất hiện **nhiều hơn** mức ngẫu nhiên.
  - $O < E$: tổ hợp đó xuất hiện **ít hơn** mức ngẫu nhiên.
- **Hàng Total:** tổng Count luôn bằng tổng Expected.

Related: [Bảng Chi-Square Tests](13%20-%20Bảng%20Chi-Square%20Tests.md) · [Chi-Square](../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md)
