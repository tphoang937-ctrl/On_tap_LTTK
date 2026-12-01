---
title: "Bài thực hành 09 – Phân tích phương sai một yếu tố (3 giống lúa A, B, C)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, shapiro-wilk, levene, anova, tukey]
---

# Bài thực hành 09 – Phân tích phương sai một yếu tố (Shapiro-Wilk, Levene, ANOVA, Tukey)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:**
  - Phần 1 (ý a, b): [Ví dụ 3 – Phần 1](../../Đề%20Bài%20Thực%20Hành/bai-09a-anova-ba-giong-lua.jpg)
  - Phần 2 (ý c, d): [Ví dụ 3 – Phần 2](../../Đề%20Bài%20Thực%20Hành/bai-09b-anova-ba-giong-lua-tiep.jpg)
- **Tệp dữ liệu theo đề:** `VD3-ANOVA-Data.sav` ($N = 122$: $40$ thửa giống A, $44$ thửa giống B, $38$ thửa giống C; biến năng suất đơn vị tạ/ha và biến phân loại giống lúa)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Sử dụng kiểm định **Shapiro-Wilk** để đánh giá xem năng suất của mỗi giống lúa có tuân theo phân phối chuẩn hay không.
  - **b.** Sử dụng kiểm định **Levene** để đánh giá xem phương sai năng suất của ba giống lúa có bằng nhau hay không.
  - **c.** Năng suất trung bình của ba giống lúa có như nhau không?
  - **d.** Nếu ở câu c bác bỏ $H_0$, hãy so sánh từng cặp giống bằng phương pháp **Tukey** ($\alpha = 5\%$): những cặp nào có năng suất trung bình khác nhau, giống nào cao hơn? Với các cặp còn lại, có kết luận gì?

> [!WARNING]
> Tệp `VD3-ANOVA-Data.sav` ($n_A = 40, n_B = 44, n_C = 38$) hiện **chưa có** trong thư mục `Bộ dữ liệu/` *(trong thư mục chỉ có hai tệp khác cỡ mẫu là `VD2-NĂNG SUẤT LÚA (tần số).sav` với $n = 22, 27, 23$ và `VD4-Nang suat lua.sav` với $n = 10, 10, 10$)*. Dưới đây là **trọn bộ thao tác SPSS chi tiết** cho cả 4 ý a, b, c, d cùng **khung bảng kết quả SPSS** và **cách đọc – kết luận chuẩn**.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD3-ANOVA-Data.sav`.
- Kiểm tra tên biến năng suất (ví dụ `NangSuat`) và biến nhóm giống lúa (ví dụ `GiongLua`: `1 = A`, `2 = B`, `3 = C`).

### Bước 2: Kiểm định Shapiro-Wilk cho từng giống lúa (ý a)
1. Vào **Analyze → Descriptive Statistics → Explore...**
2. Đưa biến `NangSuat` vào **Dependent List**.
3. Đưa biến `GiongLua` vào **Factor List**.
4. Nhấn **Plots...** → tích chọn **Normality plots with tests** → **Continue**.
5. Nhấn **OK**.
6. Đọc bảng **Tests of Normality**, cột **Shapiro-Wilk** (`Statistic`, `df`, `Sig.`) cho từng giống A, B, C.

### Bước 3: Kiểm định Levene, One-Way ANOVA và Post Hoc Tukey (ý b, c, d trong 1 lần chạy)
1. Vào **Analyze → Compare Means → One-Way ANOVA...**
2. Đưa biến `NangSuat` vào **Dependent List**.
3. Đưa biến `GiongLua` vào **Factor**.
4. Nhấn nút **Options...**:
   - Tích **Descriptive**.
   - Tích **Homogeneity of variance test** *(xuất bảng kiểm định Levene cho ý b)*.
   - Nhấn **Continue**.
5. Nhấn nút **Post Hoc...**:
   - Ở khung **Equal Variances Assumed**, tích chọn **Tukey** *(xuất bảng Multiple Comparisons & Homogeneous Subsets cho ý d)*.
   - Kiểm tra **Significance level = `0.05`**.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Khung kết quả trên SPSS (cần xuất và đối chiếu từ Output)

### Ý a – Bảng `Tests of Normality` (từ `Explore`)

| Năng suất | Giống lúa | Shapiro-Wilk Statistic ($W$) | df | Sig. |
|---|---|---:|---:|---:|
| | Giống A | $W_A$ | 40 | $p_A$ |
| | Giống B | $W_B$ | 44 | $p_B$ |
| | Giống C | $W_C$ | 38 | $p_C$ |

### Ý b – Bảng `Test of Homogeneity of Variances` (Levene)

| Năng suất | Levene Statistic | df1 | df2 | Sig. |
|---|---:|---:|---:|---:|
| **Based on Mean** | $F_{\text{Levene}}$ | 2 | 119 | $p_{\text{Levene}}$ |

### Ý c – Bảng `ANOVA`

| Năng suất | Sum of Squares | df | Mean Square | F | Sig. |
|---|---:|---:|---:|---:|---:|
| Between Groups | $\mathrm{SS}_b$ | 2 | $\mathrm{MS}_b = \mathrm{SS}_b / 2$ | $F = \mathrm{MS}_b / \mathrm{MS}_w$ | $p_{\text{ANOVA}}$ |
| Within Groups | $\mathrm{SS}_w$ | 119 | $\mathrm{MS}_w = \mathrm{SS}_w / 119$ | | |
| Total | $\mathrm{SS}_t$ | 121 | | | |

### Ý d – Bảng `Multiple Comparisons (Tukey HSD)`

| (I) Giống | (J) Giống | Mean Difference (I-J) | Std. Error | Sig. | 95% CI Lower | 95% CI Upper |
|---|---|---:|---:|---:|---:|---:|
| A | B | $\bar{x}_A - \bar{x}_B$ | $\mathrm{SE}_{AB}$ | $p_{AB}$ | *(SPSS)* | *(SPSS)* |
| A | C | $\bar{x}_A - \bar{x}_C$ | $\mathrm{SE}_{AC}$ | $p_{AC}$ | *(SPSS)* | *(SPSS)* |
| B | C | $\bar{x}_B - \bar{x}_C$ | $\mathrm{SE}_{BC}$ | $p_{BC}$ | *(SPSS)* | *(SPSS)* |

---

## 4. Khung phân tích & quy tắc kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Kiểm định phân phối chuẩn Shapiro-Wilk
- **Giả thuyết (cho từng giống $i \in \{A, B, C\}$):** $H_0$: Năng suất giống $i$ tuân theo phân phối chuẩn; $H_1$: Năng suất giống $i$ không tuân theo phân phối chuẩn.
- **Quyết định:** Giống nào có $\mathrm{Sig.}_{\text{SW}} \ge 0{,}05$ → chưa đủ cơ sở bác bỏ $H_0$ (tuân theo phân phối chuẩn). Nếu cả ba giống đều có $\mathrm{Sig.} \ge 0{,}05$ → thỏa mãn điều kiện chuẩn của ANOVA.

### Ý b – Kiểm định đồng nhất phương sai Levene
- **Giả thuyết:** $H_0: \sigma_A^2 = \sigma_B^2 = \sigma_C^2$; $H_1$: Có ít nhất hai giống có phương sai khác nhau.
- **Quyết định:** Đọc dòng **Based on Mean**. Nếu $\mathrm{Sig.}_{\text{Levene}} \ge 0{,}05$ → chưa đủ cơ sở bác bỏ $H_0$ → phương sai 3 giống đồng nhất → đủ điều kiện chạy ANOVA chuẩn và Tukey HSD.

### Ý c – Kiểm định ANOVA một yếu tố
- **Giả thuyết:** $H_0: \mu_A = \mu_B = \mu_C$; $H_1$: Có ít nhất hai giống có năng suất trung bình khác nhau.
- **Quyết định:**
  - Nếu $\mathrm{Sig.}_{\text{ANOVA}} < 0{,}05$ → **bác bỏ $H_0$**: năng suất trung bình giữa ba giống lúa **không như nhau**, tiếp tục phân tích hậu định Tukey ở ý d.
  - Nếu $\mathrm{Sig.}_{\text{ANOVA}} \ge 0{,}05$ → chưa đủ cơ sở bác bỏ $H_0$, dừng lại (không cần so sánh cặp).

### Ý d – So sánh từng cặp bằng Tukey HSD
Với từng cặp $(I, J) \in \{(A, B), (A, C), (B, C)\}$:
- **Nếu $\mathrm{Sig.}_{\text{Tukey}} < 0{,}05$** *(SPSS đánh dấu `*` ở cột Mean Difference, khoảng tin cậy $95\%$ không chứa $0$)*:
  - Kết luận cặp $(I, J)$ **có năng suất trung bình khác nhau có ý nghĩa thống kê**.
  - Nếu $\mathrm{MD}(I - J) > 0$ → giống $I$ có năng suất trung bình cao hơn giống $J$ (chênh lệch trung bình đúng bằng $|\mathrm{MD}|$ tạ/ha).
  - Nếu $\mathrm{MD}(I - J) < 0$ → giống $J$ có năng suất trung bình cao hơn giống $I$.
- **Với các cặp còn lại có $\mathrm{Sig.}_{\text{Tukey}} \ge 0{,}05$** *(khoảng tin cậy $95\%$ chứa $0$)*:
  - Kết luận **chưa đủ cơ sở khẳng định có sự khác biệt về năng suất trung bình** giữa hai giống này ở mức ý nghĩa $5\%$ *(không kết luận chúng tuyệt đối bằng nhau, chỉ nói chưa thấy khác biệt có ý nghĩa thống kê)*.

Related: [Shapiro-Wilk](../../dang-bai/db-03-shapiro-wilk.md) · [Levene](../../dang-bai/db-04-levene-test.md) · [ANOVA và Tukey](../../dang-bai/db-08-anova-tukey.md)
