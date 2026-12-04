---
title: "Bài thực hành 05 – So sánh hai trung bình độc lập (Independent-Samples T Test)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, independent-t, levene]
---

# Bài thực hành 05 – So sánh trung bình của hai tổng thể (mẫu độc lập)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:**
  - Ý a: [`VD1.Thoi gian cho-C12.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho-C12.sav) ($N = 100$; `CaLV`: `1 = Ca ngày (từ 8h–15h)`, `2 = Ca tối (từ 15h–22h)`)
  - Ý b: [`VD1.Thoi gian cho-BaCa.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho-BaCa.sav) ($N = 100$; `CaLV`: `1 = Ca sáng`, `2 = Ca chiều`, `3 = Ca tối`)
- **Biến định lượng:** `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy đánh giá xem thời gian chờ trung bình của một lượt khách hàng ở ca ngày và ca tối có giống nhau không.
  - **b.** Hãy đánh giá xem ở hai ca làm việc buổi sáng và buổi chiều, ca nào có thời gian chờ trung bình của một lượt khách hàng lớn hơn.

---

## 2. Các bước thao tác trên SPSS

### Ý a – So sánh Ca ngày (`1`) và Ca tối (`2`) trên `VD1.Thoi gian cho-C12.sav`
1. Mở tệp `VD1.Thoi gian cho-C12.sav` (**File → Open → Data...**).
2. Vào **Analyze → Compare Means → Independent-Samples T Test...**
3. Đưa biến `Thoigiancho` vào ô **Test Variable(s)**.
4. Đưa biến `CaLV` vào ô **Grouping Variable**.
5. Nhấn nút **Define Groups...**:
   - Chọn **Use specified values**.
   - **Group 1:** nhập **`1`** (*Ca ngày*).
   - **Group 2:** nhập **`2`** (*Ca tối*).
   - Nhấn **Continue**.
6. Nhấn **OK**.

### Ý b – So sánh Ca sáng (`1`) và Ca chiều (`2`) trên `VD1.Thoi gian cho-BaCa.sav`
1. Mở tệp `VD1.Thoi gian cho-BaCa.sav` (**File → Open → Data...**).
2. Vào **Analyze → Compare Means → Independent-Samples T Test...**
3. Đưa `Thoigiancho` vào **Test Variable(s)**, đưa `CaLV` vào **Grouping Variable**.
4. Nhấn **Define Groups...**:
   - **Group 1:** nhập **`1`** (*Ca sáng*).
   - **Group 2:** nhập **`2`** (*Ca chiều*). *(SPSS sẽ tự bỏ qua nhóm `3 = Ca tối`.)*
   - Nhấn **Continue**.
5. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

### Ý a – `VD1.Thoi gian cho-C12.sav` (Ca ngày vs Ca tối)

**Group Statistics**

| | Ca làm việc | N | Mean | Std. Deviation | Std. Error Mean |
|---|---|---:|---:|---:|---:|
| Thời gian chờ | Ca ngày (từ 8h–15h) | 47 | 43.83 | 21.924 | 3.198 |
| | Ca tối (từ 15h–22h) | 53 | 46.23 | 22.121 | 3.039 |

**Independent Samples Test**

| Thời gian chờ | Levene F | Levene Sig. | t | df | Sig. (2-tailed) | Mean Difference | Std. Error Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Equal variances assumed** | **.013** | **.911** | **-.543** | **98** | **.588** | **-2.397** | **4.414** | **-11.155** | **6.362** |
| Equal variances not assumed | | | -.543 | 96.775 | .588 | -2.397 | 4.411 | -11.152 | 6.359 |

### Ý b – `VD1.Thoi gian cho-BaCa.sav` (Ca sáng vs Ca chiều)

**Group Statistics**

| | Ca làm việc | N | Mean | Std. Deviation | Std. Error Mean |
|---|---|---:|---:|---:|---:|
| Thời gian chờ | Ca sáng (Từ 8h–12h30) | 26 | 37.69 | 21.782 | 4.272 |
| | Ca chiều (Từ 12h30–17h) | 31 | 37.42 | 18.433 | 3.311 |

**Independent Samples Test**

| Thời gian chờ | Levene F | Levene Sig. | t | df | Sig. (2-tailed) | Mean Difference | Std. Error Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Equal variances assumed** | **1.158** | **.287** | **.051** | **55** | **.959** | **.273** | **5.325** | **-10.399** | **10.945** |
| Equal variances not assumed | | | .051 | 49.246 | .960 | .273 | 5.405 | -10.587 | 11.132 |

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Ca ngày và Ca tối
1. **Giả thuyết:**
   - $H_0: \mu_{\text{ngày}} = \mu_{\text{tối}}$ (thời gian chờ trung bình hai ca bằng nhau).
   - $H_1: \mu_{\text{ngày}} \neq \mu_{\text{tối}}$ (thời gian chờ trung bình hai ca khác nhau).
2. **Kiểm định Levene về phương sai:**
   - $F = 0{,}013$, $\mathrm{Sig.} = 0{,}911 > 0{,}05$ → phương sai hai nhóm đồng nhất → đọc hàng **Equal variances assumed**.
3. **Đọc kết quả T-test:**
   - $t = -0{,}543$, $\mathrm{df} = 98$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}588 > 0{,}05$ (khoảng tin cậy $95\%$: $(-11{,}155;\; 6{,}362)$ chứa $0$).
4. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **thời gian chờ trung bình ở ca ngày ($43{,}83$ giây) và ca tối ($46{,}23$ giây) không có sự khác biệt có ý nghĩa thống kê** (có thể xem như giống nhau).

### Ý b – Ca sáng và Ca chiều
1. **Giả thuyết:**
   - $H_0: \mu_{\text{sáng}} = \mu_{\text{chiều}}$.
   - $H_1: \mu_{\text{sáng}} \neq \mu_{\text{chiều}}$.
2. **Kiểm định Levene về phương sai:**
   - $F = 1{,}158$, $\mathrm{Sig.} = 0{,}287 > 0{,}05$ → phương sai hai nhóm đồng nhất → đọc hàng **Equal variances assumed**.
3. **Đọc kết quả T-test:**
   - $t = 0{,}051$, $\mathrm{df} = 55$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}959 > 0{,}05$ (khoảng tin cậy $95\%$: $(-10{,}399;\; 10{,}945)$ chứa $0$).
4. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **chưa có sự khác biệt có ý nghĩa thống kê giữa thời gian chờ trung bình của ca sáng ($37{,}69$ giây) và ca chiều ($37{,}42$ giây)** — không thể kết luận ca nào có thời gian chờ trung bình lớn hơn.

Related: [Independent-Samples T Test](../../Dạng%20bài/Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) · [Levene](../../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md)
