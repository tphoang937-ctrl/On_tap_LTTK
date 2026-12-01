---
title: "Dạng 7 – Kiểm định phi tham số về trung vị"
date: 2026-12-01
tags: [lttk, dang-bai, kiem-dinh]
aliases: ["Non-parametric"]
---

# Dạng 7 – Kiểm định phi tham số về trung vị

**Ưu tiên:** ★. Chưa ra trong hai đề.

- **Khi nào dùng:** dữ liệu không chuẩn ([Shapiro-Wilk](db-03-shapiro-wilk.md) có $\mathrm{Sig.} < 0{,}05$), dữ liệu thứ bậc hoặc mẫu nhỏ.

| Kiểm định tham số | Phép thử phi tham số tương ứng |
|---|---|
| One-Sample T | Wilcoxon Signed-Rank (một mẫu) |
| Paired T | Wilcoxon Signed-Rank / Sign Test |
| Independent T | Mann-Whitney U |
| ANOVA | Kruskal-Wallis H / Median Test |

- **Giả thuyết:** $H_0$: trung vị các nhóm bằng nhau, hoặc bằng giá trị cho trước.
- **Kết luận:** so sánh Asymp. Sig. hoặc Exact Sig. với $0{,}05$.

Related: [Shapiro-Wilk](db-03-shapiro-wilk.md) · [ANOVA](db-08-anova-tukey.md)
