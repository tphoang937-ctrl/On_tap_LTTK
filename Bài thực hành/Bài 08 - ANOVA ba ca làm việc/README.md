---
title: "Bài thực hành 08 – ANOVA một yếu tố và Tukey (3 ca làm việc)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, anova, tukey, levene]
---

# Bài thực hành 08 – So sánh trung bình các tổng thể (One-Way ANOVA – 3 ca)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho-BaCa.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho-BaCa.sav) ($N = 100$)
- **Biến sử dụng:**
  - `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
  - `CaLV` (*Ca làm việc*: `1 = Ca sáng (Từ 8h–12h30)`, `2 = Ca chiều (Từ 12h30–17h)`, `3 = ca tối (Từ 17h–21h30)`)
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy đánh giá xem thời gian chờ trung bình của một lượt khách hàng ở các ca làm việc trong ngày có giống nhau không.
  - **b.** Nếu không giống nhau, hãy đánh giá xem ca làm việc nào có thời gian chờ trung bình của một lượt khách hàng lớn nhất, nhỏ nhất.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho-BaCa.sav`.

### Bước 2: Chạy One-Way ANOVA kèm Levene và Post Hoc Tukey
1. Vào **Analyze → Compare Means → One-Way ANOVA...**
2. Đưa biến `Thoigiancho` vào ô **Dependent List**.
3. Đưa biến `CaLV` vào ô **Factor**.
4. Nhấn nút **Options...**:
   - Tích chọn **Descriptive** (bảng thống kê mô tả từng ca).
   - Tích chọn **Homogeneity of variance test** (kiểm định Levene về đồng nhất phương sai).
   - *(Khuyên dùng)* Tích thêm **Means plot** để xem biểu đồ trung bình trực quan.
   - Nhấn **Continue**.
5. Nhấn nút **Post Hoc...**:
   - Ở khung **Equal Variances Assumed**, tích chọn **Tukey** *(và có thể tích thêm **Games-Howell** ở khung dưới để dự phòng nếu phương sai không đồng nhất)*.
   - Giữ **Significance level = `0.05`**.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Descriptives (Thời gian chờ)**

| Ca làm việc | N | Mean | Std. Deviation | Std. Error | 95% CI Lower | 95% CI Upper | Minimum | Maximum |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ca sáng (Từ 8h–12h30) | 26 | 37.69 | 21.782 | 4.272 | 28.89 | 46.49 | 0 | 70 |
| Ca chiều (Từ 12h30–17h) | 31 | 37.42 | 18.433 | 3.311 | 30.66 | 44.18 | 0 | 80 |
| ca tối (Từ 17h–21h30) | 43 | 53.02 | 23.557 | 3.592 | 45.77 | 60.27 | 10 | 90 |
| **Total** | **100** | **44.20** | **22.749** | **2.275** | **39.69** | **48.71** | **0** | **90** |

**Test of Homogeneity of Variances (Levene)**

| Thời gian chờ | Levene Statistic | df1 | df2 | Sig. |
|---|---:|---:|---:|---:|
| **Based on Mean** | **2.034** | **2** | **97** | **.136** |
| Based on Median | 1.824 | 2 | 97 | .167 |

**ANOVA (Thời gian chờ)**

| | Sum of Squares | df | Mean Square | F | Sig. |
|---|---:|---:|---:|---:|---:|
| Between Groups | 5873.936 | 2 | 2936.968 | **6.280** | **.003** |
| Within Groups | 45362.064 | 97 | 467.650 | | |
| Total | 51236.000 | 99 | | | |

**Multiple Comparisons (Dependent Variable: Thời gian chờ – Tukey HSD)**

| (I) Ca làm việc | (J) Ca làm việc | Mean Difference (I-J) | Std. Error | Sig. | 95% CI Lower | 95% CI Upper |
|---|---|---:|---:|---:|---:|---:|
| Ca sáng | Ca chiều | .273 | 5.751 | .999 | -13.42 | 13.96 |
| Ca sáng | ca tối | -15.331\* | 5.372 | **.014** | -28.12 | -2.54 |
| Ca chiều | Ca sáng | -.273 | 5.751 | .999 | -13.96 | 13.42 |
| Ca chiều | ca tối | -15.604\* | 5.095 | **.008** | -27.73 | -3.48 |
| ca tối | Ca sáng | 15.331\* | 5.372 | **.014** | 2.54 | 28.12 |
| ca tối | Ca chiều | 15.604\* | 5.095 | **.008** | 3.48 | 27.73 |

*\* The mean difference is significant at the 0.05 level.*

**Homogeneous Subsets (Tukey HSD$^a$)**

| Ca làm việc | N | Subset 1 ($\alpha = 0.05$) | Subset 2 ($\alpha = 0.05$) |
|---|---:|---:|---:|
| Ca chiều (Từ 12h30–17h) | 31 | 37.42 | |
| Ca sáng (Từ 8h–12h30) | 26 | 37.69 | |
| ca tối (Từ 17h–21h30) | 43 | | 53.02 |
| **Sig.** | | **.999** | **1.000** |

*a. Uses Harmonic Mean Sample Size = 31.923 (the group sizes are unequal).*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Thời gian chờ trung bình ở các ca có giống nhau không?
1. **Giả thuyết:**
   - $H_0: \mu_{\text{sáng}} = \mu_{\text{chiều}} = \mu_{\text{tối}}$ (thời gian chờ trung bình của 3 ca như nhau).
   - $H_1$: Có ít nhất hai ca làm việc có thời gian chờ trung bình khác nhau.
2. **Kiểm tra điều kiện phương sai (Levene):**
   - `Based on Mean`: $F_{\text{Levene}} = 2{,}034$, $\mathrm{Sig.} = 0{,}136 > 0{,}05$ → phương sai 3 nhóm đồng nhất → đủ điều kiện dùng bảng ANOVA chuẩn và kiểm định hậu định **Tukey HSD**.
3. **Đọc bảng ANOVA:**
   - $F = \frac{2936{,}968}{467{,}650} = 6{,}280$; $\mathrm{df}_1 = 2$, $\mathrm{df}_2 = 97$; $\mathrm{Sig.} = 0{,}003 < 0{,}05$.
4. **Quyết định & Kết luận ý a:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **thời gian chờ trung bình giữa các ca làm việc trong ngày là không giống nhau** (có sự khác biệt có ý nghĩa thống kê).

### Ý b – Ca nào có thời gian chờ trung bình lớn nhất, nhỏ nhất?
Dựa vào bảng **Multiple Comparisons (Tukey HSD)** và **Homogeneous Subsets**:
- **Ca tối vs Ca sáng:** $\mathrm{MD} = +15{,}331$ giây, $\mathrm{Sig.} = 0{,}014 < 0{,}05$ → **Ca tối lớn hơn Ca sáng**.
- **Ca tối vs Ca chiều:** $\mathrm{MD} = +15{,}604$ giây, $\mathrm{Sig.} = 0{,}008 < 0{,}05$ → **Ca tối lớn hơn Ca chiều**.
- **Ca sáng vs Ca chiều:** $\mathrm{MD} = +0{,}273$ giây, $\mathrm{Sig.} = 0{,}999 > 0{,}05$ → **không có sự khác biệt có ý nghĩa thống kê** giữa Ca sáng ($37{,}69$ giây) và Ca chiều ($37{,}42$ giây) — cả hai nằm chung **Subset 1**.

**Kết luận ý b:**
- **Lớn nhất:** **Ca tối** ($53{,}02$ giây) có thời gian chờ trung bình cao hơn đáng kể so với cả hai ca còn lại (cao hơn trung bình khoảng $15{,}3\text{–}15{,}6$ giây).
- **Nhỏ nhất:** **Ca sáng** ($37{,}69$ giây) và **Ca chiều** ($37{,}42$ giây) đều thuộc nhóm thấp hơn và **không khác biệt nhau về mặt thống kê** (cùng là nhóm có thời gian chờ trung bình thấp nhất).

Related: [ANOVA và Tukey](../../Dạng%20bài/Dạng%2008%20-%20ANOVA%20một%20nhân%20tố%20và%20Post%20Hoc%20Tukey.md) · [Levene](../../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) · [Bài 05 (Independent T)](../Bài%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập/README.md)
