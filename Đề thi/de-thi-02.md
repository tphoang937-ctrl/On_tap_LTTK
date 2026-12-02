---
title: "Đề thi 02 (HK1 2024–2025) – Tóm tắt và đáp án chính"
date: 2026-12-01
tags: [lttk, de-thi]
aliases: ["Đề 02"]
---

# Đề thi 02 (HK1 2024–2025) – Tóm tắt và đáp án chính

## Câu 1 (5đ) – [Independent-Samples T Test](../Dạng%20bài/db-05-independent-t-test.md): năng suất giống lúa A và B

- **Dữ liệu:**
  - Giống A: $n = 18$, $\mathrm{Mean} = 57{,}111$, $S = 4{,}849$, $\mathrm{SE} = 1{,}143$.
  - Giống B: $n = 20$, $\mathrm{Mean} = 62{,}100$, $S = 3{,}538$, $\mathrm{SE} = 0{,}791$.
- **Levene:** $F = 1{,}667$, $\mathrm{Sig.} = 0{,}205 > 0{,}05$, nên đọc hàng **Equal variances assumed**: $t = -3{,}649$, $\mathrm{df} = 36$, $\mathrm{Sig.} = 0{,}001$, $\mathrm{MD} = -4{,}989$, $\mathrm{SE}_{\text{diff}} = 1{,}367$.
- **Ý b:**
  - $\mathrm{SE}_A = \frac{4{,}849}{\sqrt{18}}$
  - $\mathrm{df} = 18 + 20 - 2 = 36$
  - $\mathrm{MD} = 57{,}111 - 62{,}100$
  - $t = \frac{-4{,}98889}{1{,}36728}$
  - $S_p^2 \approx 17{,}71$
- **Kết luận:** $0{,}001 < 0{,}05$ nên bác bỏ $H_0$. Năng suất **giống B cao hơn** giống A, trung bình khoảng 4,99.

> [!WARNING]
> Kiểm tra lại cận dưới của khoảng tin cậy: $-4{,}989 - 2{,}028 \times 1{,}367 \approx -7{,}762$, trong khi bảng in $-7{,}726$. Có thể đề in nhầm. Cận trên $-2{,}216$ thì khớp.

## Câu 2 – [One-Sample T Test](../Dạng%20bài/db-02-one-sample-t-test.md): thời gian chờ, $\mu_0 = 40$

- **Dữ liệu:** $N = 100$, $\mathrm{Mean} = 44{,}2$, $S = 22{,}749$, $\mathrm{SE} = 2{,}275$, $t = 1{,}846$, $\mathrm{df} = 99$, $\mathrm{Sig.} = 0{,}068$, $\mathrm{MD} = 4{,}2$, $\mathrm{CI} = (-0{,}31;\, 8{,}71)$.
- **Kết luận:** $0{,}068 > 0{,}05$ nên chưa đủ cơ sở bác bỏ $H_0$. Báo cáo 40 giây **đáng tin cậy**. Khoảng tin cậy chứa $0$ cũng cho kết luận này.

## Câu 3 – [Paired-Samples T Test](../Dạng%20bài/db-06-paired-t-test.md): mức hài lòng về quy trình đóng học phí (chỉ có bảng Statistics)

- **Dữ liệu:** Trước $7{,}20$ ($S = 1{,}067$, $\mathrm{SE} = 0{,}169$), Sau $8{,}03$ ($S = 1{,}441$, $\mathrm{SE} = 0{,}228$), $N = 40$. Đề cho sẵn `Sig. = .000`.
- **Ý a, b:**
  - $\mathrm{SE} = \frac{S}{\sqrt{40}}$
  - $\mathrm{MD}\ (\text{Trước} - \text{Sau}) = -0{,}83$
  - $\mathrm{df} = 39$
  - **Không** suy ra được $S_d$ hay $t$ vì thiếu bảng Paired Samples Test.
- **Giả thuyết:** đề hỏi "có làm **thay đổi**", nên $H_1: \mu_{\text{trước}} \neq \mu_{\text{sau}}$.
- **Kết luận:** $\mathrm{Sig.} < 0{,}05$ nên bác bỏ $H_0$. Mức hài lòng **có thay đổi**, theo hướng **tăng** ($8{,}03 > 7{,}20$).

## Câu 4 – [Chi-Square](../Dạng%20bài/db-09-chi-square.md): giống Đề 01

- Xem phân tích ở [Đề 01, Câu 4](de-thi-01.md). Khác biệt duy nhất: Likelihood Ratio in là 42,186.

Related: [Đề thi 01](de-thi-01.md) · [Cấu trúc đề thi](../Tổng%20quan/tq-cau-truc-de-thi.md)
