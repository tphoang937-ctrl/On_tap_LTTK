---
title: "Dạng 5 – So sánh hai trung bình độc lập (Independent-Samples T Test)"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["Independent-Samples T Test"]
---

# Dạng 5 – So sánh hai trung bình độc lập (Independent-Samples T Test)

**Ưu tiên:** ★★★. Đã ra ở [Đề 02](../Đề%20thi/Đề%2002%20-%20Giải%20chi%20tiết.md), Câu 1 (5 điểm).

- **Khi nào dùng:** so sánh hai nhóm **khác nhau**, ví dụ giống lúa A và B, nam và nữ.
- **Giả thuyết:** $H_0: \mu_1 = \mu_2$; $H_1: \mu_1 \neq \mu_2$.
- **Bảng SPSS:** Group Statistics và Independent Samples Test (phần Levene + phần t-test).
- **Các bước:**
  1. Đọc [Levene](Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) để chọn hàng số liệu.
  2. Lấy Sig. (2-tailed) ở hàng đã chọn, so sánh với $0{,}05$.
  3. Nếu khác biệt có ý nghĩa, dựa vào **Mean** để chỉ ra nhóm nào cao hơn.
- **Công thức cho ý b:**
  - $\mathrm{SE}$ của từng nhóm: $\mathrm{SE} = \frac{S}{\sqrt{n}}$
  - $\mathrm{df} = n_1 + n_2 - 2$
  - $\mathrm{MD} = \bar{x}_1 - \bar{x}_2$
  - $t = \frac{\mathrm{MD}}{\mathrm{SE}_{\text{diff}}}$ (xem [Std. Error Difference](../Chỉ%20số/06%20-%20Std%20Error%20Difference%20-%20Sai%20số%20chuẩn%20chênh%20lệch.md))

Related: [Levene](Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) · [Std. Error Difference](../Chỉ%20số/06%20-%20Std%20Error%20Difference%20-%20Sai%20số%20chuẩn%20chênh%20lệch.md) · [Mean Difference](../Chỉ%20số/05%20-%20Mean%20Difference%20-%20Chênh%20lệch%20trung%20bình.md)
