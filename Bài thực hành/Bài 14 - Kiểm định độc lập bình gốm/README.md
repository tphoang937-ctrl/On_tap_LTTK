---
title: "Bài thực hành 14 – Kiểm định tính độc lập có tần số (Weight Cases + Chi-Square – Bình gốm)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, chi-square, crosstabs, weight-cases]
---

# Bài thực hành 14 – Kiểm định tính độc lập có tần số (Sản xuất bình gốm)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD8-San xuat binh gom - Tan so.sav`](../../Bộ%20dữ%20liệu/VD8-San%20xuat%20binh%20gom%20-%20Tan%20so.sav) ($9$ dòng tần số, tổng $N = 300$ công nhân)
- **Biến sử dụng:**
  - `Calamviec`: `1 = Ca sáng`, `2 = Ca chiều`, `3 = Ca tối`
  - `Nangsuat`: `1 = Dưới 20 bình`, `2 = Từ 20 đến 30 bình`, `3 = Trên 30 bình`
  - `Tanso`: số công nhân ở từng ô *(biến trọng số)*
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy đánh giá xem liệu ca làm việc có ảnh hưởng đến năng suất làm việc của công nhân hay không? Ca làm việc nào có năng suất làm việc cao nhất?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu và gán trọng số tần số (`Weight Cases`)
1. Chọn **File → Open → Data...** → mở tệp `VD8-San xuat binh gom - Tan so.sav`.
2. **Bắt buộc kiểm tra/gán trọng số tần số:**
   - Vào **Data → Weight Cases...**
   - Chọn **Weight cases by**.
   - Đưa biến `Tanso` vào ô **Frequency Variable**.
   - Nhấn **OK** *(góc dưới bên phải cửa sổ SPSS sẽ hiện trạng thái `Weight On`)*.

> [!IMPORTANT]
> Nếu quên bước **Weight Cases**, SPSS sẽ chỉ tính $N = 9$ (mỗi dòng tính là $1$ công nhân) thay vì $N = 300$, dẫn đến toàn bộ bảng Crosstabs và Chi-Square bị sai hoàn toàn.

### Bước 2: Chạy Crosstabs và Chi-Square
1. Vào **Analyze → Descriptive Statistics → Crosstabs...**
2. Đưa biến `Calamviec` (*Ca làm việc*) vào ô **Row(s)**.
3. Đưa biến `Nangsuat` (*Năng suất*) vào ô **Column(s)**.
4. Nhấn nút **Statistics...**:
   - Tích chọn **Chi-square**.
   - Nhấn **Continue**.
5. Nhấn nút **Cells...**:
   - Khung **Counts**: tích **Observed** và **Expected**.
   - Khung **Percentages**: tích **Row** *(so sánh trực tiếp phân bố năng suất theo từng ca)*.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Ca làm việc \* Năng suất Crosstabulation**

| Ca làm việc | Chỉ số | Dưới 20 bình | Từ 20 đến 30 bình | Trên 30 bình | Total |
|---|---|---:|---:|---:|---:|
| **Ca sáng** | Count | **18** | **46** | **36** | 100 |
| | Expected Count | 33.3 | 40.7 | 26.0 | 100.0 |
| | % within Ca làm việc | **18.0%** | 46.0% | **36.0%** | 100.0% |
| **Ca chiều** | Count | 38 | 40 | 22 | 100 |
| | Expected Count | 33.3 | 40.7 | 26.0 | 100.0 |
| | % within Ca làm việc | 38.0% | 40.0% | 22.0% | 100.0% |
| **Ca tối** | Count | **44** | 36 | **20** | 100 |
| | Expected Count | 33.3 | 40.7 | 26.0 | 100.0 |
| | % within Ca làm việc | **44.0%** | 36.0% | **20.0%** | 100.0% |
| **Total** | Count | 100 | 122 | 78 | 300 |
| | Expected Count | 100.0 | 122.0 | 78.0 | 300.0 |
| | % within Ca làm việc | 33.3% | 40.7% | 26.0% | 100.0% |

**Chi-Square Tests**

| | Value | df | Asymptotic Significance (2-sided) |
|---|---:|---:|---:|
| **Pearson Chi-Square** | **18.212**$^a$ | **4** | **.001** |
| Likelihood Ratio | 19.031 | 4 | .001 |
| **Linear-by-Linear Association** | **14.951** | **1** | **.000** |
| N of Valid Cases | 300 | | |

*a. 0 cells (0.0%) have expected count less than 5. The minimum expected count is 26.00.*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Phần 1 – Ca làm việc có ảnh hưởng đến năng suất không?
1. **Giả thuyết:**
   - $H_0$: Ca làm việc và năng suất làm việc của công nhân là **độc lập** (ca làm việc không ảnh hưởng đến năng suất).
   - $H_1$: Ca làm việc và năng suất làm việc của công nhân **có mối liên hệ** (ca làm việc có ảnh hưởng đến năng suất).
2. **Kiểm tra điều kiện Chi-Square:**
   - $0\%$ số ô có tần số kỳ vọng $< 5$ ($\min E = 26{,}00 \ge 5$) → đạt điều kiện đọc **Pearson Chi-Square**.
3. **Đọc kết quả & so sánh Sig.:**
   - $\chi^2_{\text{Pearson}} = 18{,}212$, $\mathrm{df} = (3 - 1)(3 - 1) = 4$, $\mathrm{Sig.} = 0{,}001 < 0{,}05$.
4. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **ca làm việc có ảnh hưởng có ý nghĩa thống kê đến năng suất sản xuất bình gốm của công nhân**.

### Phần 2 – Ca làm việc nào có năng suất cao nhất?
So sánh **Count vs Expected Count** và **% within Ca làm việc** (cùng xu hướng tuyến tính `Linear-by-Linear = 14,951`, $\mathrm{Sig.} < 0{,}001$):
- **Ca sáng:**
  - Năng suất cao (*Trên 30 bình*): $36 > 26{,}0$ (**$36{,}0\%$**, cao nhất trong 3 ca).
  - Năng suất trung bình (*Từ 20 đến 30 bình*): $46 > 40{,}7$ (**$46{,}0\%$**).
  - Năng suất thấp (*Dưới 20 bình*): chỉ $18 < 33{,}3$ (**$18{,}0\%$**, thấp nhất trong 3 ca).
- **Ca chiều:**
  - *Dưới 20 bình* tăng lên $38 > 33{,}3$ ($38{,}0\%$); *Trên 30 bình* giảm còn $22 < 26{,}0$ ($22{,}0\%$).
- **Ca tối:**
  - Năng suất thấp nhất: *Dưới 20 bình* cao vượt kỳ vọng ($44 > 33{,}3$; chiếm **$44{,}0\%$**), trong khi *Trên 30 bình* chỉ còn $20 < 26{,}0$ (**$20{,}0\%$**).

**Kết luận:** **Ca sáng** là ca làm việc có **năng suất cao nhất** (có tới $82{,}0\%$ công nhân đạt từ $20$ bình trở lên và $36{,}0\%$ đạt trên $30$ bình), năng suất giảm dần từ **Ca sáng → Ca chiều → Ca tối**.

Related: [Chi-Square / Crosstabs](../../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md) · [Count và Expected Count](../../Chỉ%20số/12%20-%20Count%20và%20Expected%20Count.md) · [Bài 13 (Hút thuốc & Huyết áp)](../Bài%2013%20-%20Kiểm%20định%20độc%20lập%20hút%20thuốc/README.md)
