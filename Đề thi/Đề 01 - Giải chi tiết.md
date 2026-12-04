---
title: "Đề thi 01 (HK1 2024–2025) – Tóm tắt và đáp án chính"
date: 2026-12-01
tags: [lttk, de-thi]
aliases: ["Đề 01"]
---

# Đề thi 01 (HK1 2024–2025) – Tóm tắt và đáp án chính

## Câu 1 (2đ) – [Binomial Test](../Dạng%20bài/Dạng%2010%20-%20Kiểm%20định%20tỉ%20lệ%20Binomial%20Test.md): tỉ lệ SV năm nhất có laptop

- **Dữ liệu:** $N = 400$, có laptop 260, Observed Prop. $= 0{,}65$, Test Prop. $= 0{,}7$, Exact Sig. (1-tailed) $= 0{,}018$.
- **Giả thuyết:** $H_0: p = 0{,}7$; $H_1: p < 0{,}7$.
- **Kết luận:** $0{,}018 < 0{,}05$ nên bác bỏ $H_0$. Nhận định "tỉ lệ có laptop nhỏ hơn 70%" là **có cơ sở**.

## Câu 2 (3đ) – [One-Sample T Test](../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md): thời gian chờ, $\mu_0 = 40$

- **Dữ liệu:** $N = 100$, $\mathrm{Mean} = 44{,}50$, $S = 22{,}490$, $\mathrm{SE} = 2{,}249$, $t = 2{,}001$, $\mathrm{df} = 99$, $\mathrm{Sig.} = 0{,}048$, $\mathrm{MD} = 4{,}5$, $\mathrm{CI} = (0{,}04;\, 8{,}96)$.
- **Kiểm tra số liệu (ý b):**
  - $\mathrm{SE} = \frac{22{,}490}{10} = 2{,}249$
  - $t = \frac{4{,}5}{2{,}249} = 2{,}001$
  - $\mathrm{df} = 99$
  - $\mathrm{CI} = 4{,}5 \pm 1{,}984 \times 2{,}249$
- **Kết luận:** $0{,}048 < 0{,}05$ nên bác bỏ $H_0$. Báo cáo 40 giây **không đáng tin**, thời gian chờ thực tế dài hơn. Khoảng tin cậy không chứa $0$ cũng cho kết luận này.

## Câu 3 (2đ) – [Paired-Samples T Test](../Dạng%20bài/Dạng%2006%20-%20So%20sánh%20hai%20trung%20bình%20theo%20cặp%20Paired-Samples%20T%20Test.md): mức hài lòng trước và sau cải tiến thức ăn nhanh

- **Dữ liệu:** Trước $7{,}25$ ($S = 0{,}996$), Sau $8{,}25$ ($S = 1{,}317$), $N = 36$. Hiệu $\text{Trước} - \text{Sau} = -1{,}00$, $S_d = 1{,}242$, $\mathrm{SE}_d = 0{,}207$, $\mathrm{CI} = (-1{,}420;\, -0{,}580)$, $t = -4{,}83$, $\mathrm{df} = 35$, `Sig. = .000`.
- **Giả thuyết:** đề hỏi "có làm **tăng**", nên $H_0: \mu_{\text{sau}} = \mu_{\text{trước}}$; $H_1: \mu_{\text{sau}} > \mu_{\text{trước}}$.
- **Kết luận:** $t < 0$ đúng chiều $H_1$, $\mathrm{Sig.}_{\text{1-tailed}} < 0{,}001 < 0{,}05$, nên bác bỏ $H_0$. Cải tiến **có làm tăng** mức hài lòng, trung bình khoảng 1 điểm.

## Câu 4 (3đ) – [Chi-Square](../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md): hút thuốc và huyết áp ($3 \times 3$, $N = 200$)

- **Dữ liệu:** $\chi^2 = 42{,}662$, $\mathrm{df} = 4$, `Sig. = .000`. Không có ô nào có $E < 5$, $E$ nhỏ nhất $= 5{,}54$.
- **Ý b:**
  - $E_{ij} = \frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{200}$, ví dụ $\frac{115 \times 108}{200} = 62{,}1$
  - $\mathrm{df} = (3 - 1)(3 - 1) = 4$
- **Kết luận:** $\mathrm{Sig.} < 0{,}05$ nên bác bỏ $H_0$. Hút thuốc **có ảnh hưởng** đến huyết áp.
- **Xu hướng (Count so với Expected):**
  - Không hút thuốc: huyết áp bình thường $80 > 62{,}1$; cao huyết áp $20 < 37{,}4$.
  - Hút thường xuyên: cao huyết áp $29 > 13{,}3$ (gấp khoảng 2,2 lần); huyết áp bình thường $8 < 22{,}1$.
  - Hút ít: chênh lệch nhỏ, nghiêng nhẹ về huyết áp thấp ($8 > 5{,}9$) và cao ($16 > 14{,}3$).
  - Linear-by-Linear có `Sig. = .000`: hút thuốc càng nhiều thì huyết áp càng có xu hướng cao.

Related: [Bài học điền vào chỗ trống (Đề 01)](Đề%2001%20-%20Bài%20học%20điền%20chỗ%20trống.md) · [Đề thi 02](Đề%2002%20-%20Giải%20chi%20tiết.md) · [Cấu trúc đề thi](../Tổng%20quan/01%20-%20Cấu%20trúc%20đề%20thi.md)
