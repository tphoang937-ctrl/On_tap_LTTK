---
title: "Bài thực hành 09 – Phân tích phương sai một yếu tố (3 giống lúa A, B, C)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, shapiro-wilk, levene, anova, tukey]
---

# Bài thực hành 09 – Phân tích phương sai một yếu tố (Shapiro-Wilk, Levene, ANOVA, Tukey)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Phần 1 (ý a, b)](Đề%20bài%20-%20Phần%201.jpg) · [Phần 2 (ý c, d)](Đề%20bài%20-%20Phần%202.jpg)

![Đề bài phần 1](Đề%20bài%20-%20Phần%201.jpg)
![Đề bài phần 2](Đề%20bài%20-%20Phần%202.jpg)
- **Tệp dữ liệu:** [`VD3-ANOVA-Data.sav`](../../Bộ%20dữ%20liệu/VD3-ANOVA-Data.sav) ($N = 122$ thửa ruộng: $40$ thửa Giống A, $44$ thửa Giống B, $38$ thửa Giống C)
- **Biến sử dụng:**
  - `NSUAT` (*Năng suất (tạ/ha)*)
  - `GIONG` (*Giống lúa*: `1 = Giống A`, `2 = Giống B`, `3 = Giống C`)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Sử dụng kiểm định **Shapiro-Wilk** để đánh giá xem năng suất của mỗi giống lúa có tuân theo phân phối chuẩn hay không.
  - **b.** Sử dụng kiểm định **Levene** để đánh giá xem phương sai năng suất của ba giống lúa có bằng nhau hay không.
  - **c.** Năng suất trung bình của ba giống lúa có như nhau không?
  - **d.** Nếu ở câu c bác bỏ $H_0$, hãy so sánh từng cặp giống bằng phương pháp **Tukey** ($\alpha = 5\%$): những cặp nào có năng suất trung bình khác nhau, giống nào cao hơn? Với các cặp còn lại, có kết luận gì?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD3-ANOVA-Data.sav`.

### Bước 2: Kiểm định Shapiro-Wilk cho từng giống lúa (ý a)
1. Vào **Analyze → Descriptive Statistics → Explore...**
2. Đưa biến `NSUAT` vào ô **Dependent List**.
3. Đưa biến `GIONG` vào ô **Factor List**.
4. Nhấn **Plots...** → tích chọn **Normality plots with tests** → **Continue**.
5. Nhấn **OK**.

### Bước 3: Kiểm định Levene, One-Way ANOVA và Post Hoc Tukey (ý b, c, d)
1. Vào **Analyze → Compare Means → One-Way ANOVA...**
2. Đưa biến `NSUAT` vào ô **Dependent List**.
3. Đưa biến `GIONG` vào ô **Factor**.
4. Nhấn nút **Options...**:
   - Tích **Descriptive**.
   - Tích **Homogeneity of variance test** *(xuất bảng Levene cho ý b)*.
   - Nhấn **Continue**.
5. Nhấn nút **Post Hoc...**:
   - Ở khung **Equal Variances Assumed**, tích chọn **Tukey** *(xuất bảng Multiple Comparisons và Homogeneous Subsets cho ý d)*.
   - Giữ **Significance level = `0.05`**.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

### Ý a – Bảng `Tests of Normality` (từ `Explore`)

| Năng suất (tạ/ha) | Giống lúa | Kolmogorov-Smirnov$^a$ Statistic | df | Sig. | Shapiro-Wilk Statistic | df | Sig. |
|---|---|---:|---:|---:|---:|---:|---:|
| | Giống A | .105 | 40 | .200\* | .980 | 40 | **.676** |
| | Giống B | .098 | 44 | .200\* | .969 | 44 | **.273** |
| | Giống C | .116 | 38 | .200\* | .984 | 38 | **.858** |

*\* This is a lower bound of the true significance. a. Lilliefors Significance Correction.*

### Ý b, c, d – Kết quả từ `One-Way ANOVA`

**Descriptives (Năng suất – tạ/ha)**

| Giống lúa | N | Mean | Std. Deviation | Std. Error | 95% CI Lower | 95% CI Upper | Minimum | Maximum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Giống A | 40 | 59.473 | 4.400 | .696 | 58.065 | 60.880 | 51.2 | 69.3 |
| Giống B | 44 | 60.934 | 4.889 | .737 | 59.448 | 62.421 | 52.1 | 70.8 |
| Giống C | 38 | 65.837 | 4.214 | .684 | 64.452 | 67.222 | 56.2 | 75.9 |
| **Total** | **122** | **61.982** | **5.226** | **.473** | **61.045** | **62.919** | **51.2** | **75.9** |

**Test of Homogeneity of Variances (Levene)**

| Năng suất (tạ/ha) | Levene Statistic | df1 | df2 | Sig. |
|---|---:|---:|---:|---:|
| **Based on Mean** | **.592** | **2** | **119** | **.555** |
| Based on Median | .563 | 2 | 119 | .571 |

**ANOVA (Năng suất – tạ/ha)**

| | Sum of Squares | df | Mean Square | F | Sig. |
|---|---:|---:|---:|---:|---:|
| Between Groups | 864.893 | 2 | 432.447 | **21.091** | **.000** |
| Within Groups | 2439.987 | 119 | 20.504 | | |
| Total | 3304.880 | 121 | | | |

**Multiple Comparisons (Tukey HSD)**

| (I) Giống lúa | (J) Giống lúa | Mean Difference (I-J) | Std. Error | Sig. | 95% CI Lower | 95% CI Upper |
|---|---|---:|---:|---:|---:|---:|
| Giống A | Giống B | -1.462 | .989 | **.305** | -3.809 | .886 |
| Giống A | Giống C | -6.364\* | 1.026 | **.000** | -8.799 | -3.930 |
| Giống B | Giống A | 1.462 | .989 | .305 | -.886 | 3.809 |
| Giống B | Giống C | -4.903\* | 1.003 | **.000** | -7.283 | -2.523 |
| Giống C | Giống A | 6.364\* | 1.026 | **.000** | 3.930 | 8.799 |
| Giống C | Giống B | 4.903\* | 1.003 | **.000** | 2.523 | 7.283 |

*\* The mean difference is significant at the 0.05 level.*

**Homogeneous Subsets (Tukey HSD$^a$)**

| Giống lúa | N | Subset 1 ($\alpha = 0.05$) | Subset 2 ($\alpha = 0.05$) |
|---|---:|---:|---:|
| Giống A | 40 | 59.473 | |
| Giống B | 44 | 60.934 | |
| Giống C | 38 | | 65.837 |
| **Sig.** | | **.317** | **1.000** |

*a. Uses Harmonic Mean Sample Size = 40.517.*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Kiểm định phân phối chuẩn Shapiro-Wilk
1. **Giả thuyết (cho từng giống $i \in \{A, B, C\}$):** $H_0$: Năng suất giống $i$ tuân theo phân phối chuẩn; $H_1$: Năng suất giống $i$ không tuân theo phân phối chuẩn.
2. **Đọc kết quả:**
   - **Giống A ($n = 40$):** $W = 0{,}980$, $\mathrm{Sig.} = 0{,}676 > 0{,}05$.
   - **Giống B ($n = 44$):** $W = 0{,}969$, $\mathrm{Sig.} = 0{,}273 > 0{,}05$.
   - **Giống C ($n = 38$):** $W = 0{,}984$, $\mathrm{Sig.} = 0{,}858 > 0{,}05$.
3. **Kết luận ý a:** Chưa đủ cơ sở bác bỏ $H_0$ ở cả ba nhóm. Ở mức ý nghĩa $5\%$, **năng suất của cả ba giống lúa A, B, C đều tuân theo phân phối chuẩn**.

### Ý b – Kiểm định đồng nhất phương sai Levene
1. **Giả thuyết:** $H_0: \sigma_A^2 = \sigma_B^2 = \sigma_C^2$; $H_1$: Có ít nhất hai giống có phương sai khác nhau.
2. **Đọc kết quả (`Based on Mean`):** $F_{\text{Levene}} = 0{,}592$, $\mathrm{df}_1 = 2$, $\mathrm{df}_2 = 119$, $\mathrm{Sig.} = 0{,}555 > 0{,}05$.
3. **Kết luận ý b:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **phương sai năng suất của ba giống lúa bằng nhau** (đạt điều kiện chạy ANOVA chuẩn và Tukey HSD).

### Ý c – Kiểm định ANOVA một yếu tố
1. **Giả thuyết:** $H_0: \mu_A = \mu_B = \mu_C$; $H_1$: Có ít nhất hai giống có năng suất trung bình khác nhau.
2. **Đọc kết quả:** $F = \frac{432{,}447}{20{,}504} = 21{,}091$, $\mathrm{df}_1 = 2$, $\mathrm{df}_2 = 119$, $\mathrm{Sig.} < 0{,}001 < 0{,}05$.
3. **Kết luận ý c:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **năng suất trung bình của ba giống lúa là không như nhau** (có sự khác biệt có ý nghĩa thống kê).

### Ý d – So sánh từng cặp bằng phương pháp Tukey ($\alpha = 5\%$)
Dựa vào bảng **Multiple Comparisons (Tukey HSD)** và **Homogeneous Subsets**:
- **Các cặp có năng suất trung bình khác nhau ($\mathrm{Sig.} < 0{,}05$):**
  1. **Giống C và Giống A:** $\mathrm{MD}(C - A) = +6{,}364$ tạ/ha, $\mathrm{Sig.} < 0{,}001$ (95% CI: $(3{,}930;\; 8{,}799)$) → **Giống C có năng suất trung bình cao hơn Giống A** (trung bình $65{,}84$ so với $59{,}47$ tạ/ha).
  2. **Giống C và Giống B:** $\mathrm{MD}(C - B) = +4{,}903$ tạ/ha, $\mathrm{Sig.} < 0{,}001$ (95% CI: $(2{,}523;\; 7{,}283)$) → **Giống C có năng suất trung bình cao hơn Giống B** (trung bình $65{,}84$ so với $60{,}93$ tạ/ha).
- **Cặp còn lại (Giống A và Giống B):**
  - $\mathrm{MD}(A - B) = -1{,}462$ tạ/ha, $\mathrm{Sig.} = 0{,}305 > 0{,}05$ (95% CI: $(-3{,}809;\; 0{,}886)$ chứa $0$) → **chưa đủ cơ sở kết luận có sự khác biệt về năng suất trung bình giữa Giống A và Giống B** ở mức ý nghĩa $5\%$ (cả hai nằm chung **Subset 1**).

Related: [Shapiro-Wilk](../../Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md) · [Levene](../../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) · [ANOVA và Tukey](../../Dạng%20bài/Dạng%2008%20-%20ANOVA%20một%20nhân%20tố%20và%20Post%20Hoc%20Tukey.md)
