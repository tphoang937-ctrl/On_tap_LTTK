---
title: "Bài thực hành 12 – So sánh tỉ lệ của hai tổng thể (Crosstabs / Chi-Square 2×2)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, chi-square, crosstabs, ti-le]
---

# Bài thực hành 12 – So sánh cho tỉ lệ của hai tổng thể (Ca sáng/ngày vs Ca tối)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho-C12.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho-C12.sav) ($N = 100$)
- **Biến sử dụng:**
  - `CaLV`: `1 = Ca ngày (từ 8h–15h)`, `2 = Ca tối (từ 15h–22h)` *(đề gọi là "ca sáng và ca tối")*
  - `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
  - `ChoDK` *(biến có sẵn trong tệp — xem lưu ý quan trọng ở mục 3)*
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Những khách hàng phải chờ một cách đáng kể nếu thời gian chờ của họ **từ một phút trở lên ($\ge 60$ giây)**. Hãy so sánh tỉ lệ khách hàng phải chờ một cách đáng kể của ca sáng (ca ngày) và ca tối.

> [!NOTE]
> Trong SPSS, bài toán so sánh tỉ lệ hai tổng thể độc lập ($H_0: p_1 = p_2$ vs $H_1: p_1 \neq p_2$) được thực hiện bằng **Crosstabs + Chi-Square** trên bảng $2 \times 2$ (vì thống kê Pearson $\chi^2 = Z^2$ với $\mathrm{df} = 1$, cho $p$-value 2 phía hoàn toàn tương đương kiểm định $Z$ hai tỉ lệ).

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu và tạo biến chờ đáng kể (`>= 60` giây)
1. Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho-C12.sav`.
2. Tạo biến nhị phân đúng định nghĩa $\ge 60$ giây:
   - Vào **Transform → Recode into Different Variables...**
   - Đưa `Thoigiancho` vào ô **Input Variable → Output Variable**.
   - Đặt Name = `Cho60`, Label = `Chờ đáng kể (>=60s)` → nhấn **Change**.
   - Nhấn **Old and New Values...**:
     - **Range, value through HIGHEST**: `60` → New Value = **`1`** → **Add**.
     - **All other values** → New Value = **`0`** → **Add**.
     - Nhấn **Continue** → **OK**.
   - *(Tùy chọn)* Gán Value Labels: `0 = Không chờ đáng kể`, `1 = Chờ đáng kể`.

### Bước 2: Chạy Crosstabs và Chi-Square
1. Vào **Analyze → Descriptive Statistics → Crosstabs...**
2. Đưa biến `CaLV` (*Ca làm việc*) vào ô **Row(s)**.
3. Đưa biến `Cho60` (hoặc `ChoDK`) vào ô **Column(s)**.
4. Nhấn nút **Statistics...**:
   - Tích chọn **Chi-square**.
   - Nhấn **Continue**.
5. Nhấn nút **Cells...**:
   - Khung **Counts**: tích **Observed** và **Expected**.
   - Khung **Percentages**: tích **Row** *(để hiển thị trực tiếp tỉ lệ % chờ đáng kể của từng ca)*.
   - *(Tùy chọn)* Tích **Compare column proportions** nếu muốn SPSS so sánh cặp cột bằng $z$-test.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

### Kết quả chính xác theo định nghĩa đề bài (`Cho60`: `Thoigiancho >= 60`)

**Ca làm việc \* Chờ đáng kể (`>= 60s`) Crosstabulation**

| Ca làm việc | Chỉ số | Không chờ đáng kể (`0`) | Chờ đáng kể (`1`) | Total |
|---|---|---:|---:|---:|
| **Ca ngày (8h–15h)** | Count | 33 | 14 | 47 |
| | Expected Count | 32.4 | 14.6 | 47.0 |
| | % within Ca làm việc | 70.2% | **29.8%** | 100.0% |
| **Ca tối (15h–22h)** | Count | 36 | 17 | 53 |
| | Expected Count | 36.6 | 16.4 | 53.0 |
| | % within Ca làm việc | 67.9% | **32.1%** | 100.0% |
| **Total** | Count | 69 | 31 | 100 |
| | Expected Count | 69.0 | 31.0 | 100.0 |
| | % within Ca làm việc | 69.0% | 31.0% | 100.0% |

**Chi-Square Tests**

| | Value | df | Asymptotic Significance (2-sided) | Exact Sig. (2-sided) |
|---|---:|---:|---:|---:|
| **Pearson Chi-Square** | **.061**$^a$ | **1** | **.805** | |
| Continuity Correction$^b$ | .001 | 1 | .976 | |
| Likelihood Ratio | .061 | 1 | .805 | |
| Fisher's Exact Test | | | | .832 |
| Linear-by-Linear Association | .060 | 1 | .806 | |
| N of Valid Cases | 100 | | | |

*a. 0 cells (0.0%) have expected count less than 5. The minimum expected count is 14.57.*  
*b. Computed only for a 2x2 table.*

> [!NOTE]
> **Lưu ý về biến `ChoDK` có sẵn trong tệp `VD1.Thoi gian cho-C12.sav`:** Ở dòng số 2 của tệp có 1 quan sát (`CaLV = 2`, `Thoigiancho = 60`) bị gán nhầm `ChoDK = 0` thay vì `1`. Nếu bạn chạy trực tiếp biến `ChoDK` mà không Recode lại:
> - Ca ngày: $14/47$ ($29{,}8\%$); Ca tối: $16/53$ ($30{,}2\%$).
> - Pearson Chi-Square $= 0{,}002$, $\mathrm{df} = 1$, $\mathrm{Sig.} = 0{,}965 > 0{,}05$ (min Expected $= 14{,}10$).
> - **Kết luận thống kê hoàn toàn giống nhau** ở cả hai cách.

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

1. **Giả thuyết:**
   - Gọi $p_1, p_2$ lần lượt là tỉ lệ khách hàng phải chờ đáng kể ($\ge 60$ giây) ở ca ngày và ca tối.
   - $H_0: p_1 = p_2$ (tỉ lệ khách hàng chờ đáng kể giữa hai ca bằng nhau).
   - $H_1: p_1 \neq p_2$ (tỉ lệ khách hàng chờ đáng kể giữa hai ca khác nhau).
2. **Kiểm tra điều kiện Chi-Square:**
   - Có $0\%$ số ô có tần số kỳ vọng nhỏ hơn $5$ ($\min E = 14{,}57 \ge 5$) → đạt điều kiện đọc **Pearson Chi-Square**.
3. **Đọc kết quả & so sánh Sig.:**
   - Tỉ lệ mẫu: Ca ngày $\hat{p}_1 = \frac{14}{47} = 29{,}8\%$; Ca tối $\hat{p}_2 = \frac{17}{53} = 32{,}1\%$.
   - $\chi^2_{\text{Pearson}} = 0{,}061$ (tương đương $Z = -0{,}247$, $Z^2 = 0{,}061$), $\mathrm{df} = 1$, $\mathrm{Sig.} = 0{,}805 > 0{,}05$.
4. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **tỉ lệ khách hàng phải chờ đáng kể ở ca sáng/ngày ($29{,}8\%$) và ca tối ($32{,}1\%$) không có sự khác biệt có ý nghĩa thống kê** (có thể xem như bằng nhau).

Related: [Chi-Square / Crosstabs](../../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md) · [Bảng Chi-Square Tests](../../Chỉ%20số/13%20-%20Bảng%20Chi-Square%20Tests.md) · [Bài 11 (Binomial)](../Bài%2011%20-%20Kiểm%20định%20tỉ%20lệ%20chờ%20đáng%20kể/README.md)
