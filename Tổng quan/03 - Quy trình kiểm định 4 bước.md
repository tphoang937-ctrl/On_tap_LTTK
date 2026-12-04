---
title: "Quy trình kiểm định giả thuyết 4 bước"
date: 2026-12-01
tags: [lttk, tong-quan, kiem-dinh]
---

# Quy trình kiểm định giả thuyết 4 bước

1. **Đặt giả thuyết** bằng cả lời văn và ký hiệu ($H_0$ luôn chứa dấu "$=$").
2. **Kiểm tra giả định phụ** nếu có:
   - [Levene](../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md): để chọn hàng số liệu.
   - [Shapiro-Wilk](../Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md): để kiểm tra phân phối chuẩn.
   - Điều kiện $E \ge 5$ khi dùng Chi-Square.
3. **So sánh [Sig.](../Chỉ%20số/09%20-%20Sig%20-%20P-value.md) với $\alpha = 0{,}05$.**
4. **Ra quyết định và kết luận thực tiễn:**
   - $\mathrm{Sig.} < 0{,}05$: **bác bỏ $H_0$**.
   - $\mathrm{Sig.} \ge 0{,}05$: **chưa đủ cơ sở bác bỏ $H_0$**.
   - Sau đó diễn giải bằng lời theo ngữ cảnh đề, ví dụ "báo cáo đáng tin", "giống B cao hơn".

## Kiểm định một phía hay hai phía

- Đề hỏi "có khác", "có thay đổi", "có đáng tin": $H_1$ có dạng $\neq$, dùng Sig. (2-tailed).
- Đề hỏi "có tăng", "có nhỏ hơn", "cao hơn": $H_1$ có dạng $>$ hoặc $<$.
  - SPSS in sẵn Sig. (1-tailed) (như Binomial) thì dùng luôn.
  - SPSS chỉ in Sig. (2-tailed) thì $\mathrm{Sig.}_{\text{1-tailed}} = \frac{\mathrm{Sig.}_{\text{2-tailed}}}{2}$, **với điều kiện dấu của $t$ đúng chiều $H_1$**.

## Cách viết quyết định

- Không viết "chấp nhận $H_0$ là đúng". Viết **"chưa đủ cơ sở bác bỏ $H_0$"**. Mô tả học phần chấp nhận cách viết "chấp nhận $H_0$".
- Khi bảng in `Sig. = .000`, viết $\mathrm{Sig.} < 0{,}001$.

Related: [Sig. (P-value)](../Chỉ%20số/09%20-%20Sig%20-%20P-value.md) · [Khoảng tin cậy 95%](../Chỉ%20số/10%20-%20Khoảng%20tin%20cậy%2095%20phần%20trăm.md) · [Ba dạng yêu cầu](02%20-%20Ba%20dạng%20yêu%20cầu%20cốt%20lõi.md)
