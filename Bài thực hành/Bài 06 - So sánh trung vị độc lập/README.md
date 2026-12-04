---
title: "Bài thực hành 06 – So sánh trung vị hai mẫu độc lập (Shapiro-Wilk & Mann-Whitney U)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, shapiro-wilk, mann-whitney, phi-tham-so]
---

# Bài thực hành 06 – So sánh trung vị của hai tổng thể (mẫu độc lập)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho-C12.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho-C12.sav) ($N = 100$)
- **Biến sử dụng:**
  - `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
  - `CaLV` (*Ca làm việc*: `1 = Ca ngày (từ 8h–15h)`, `2 = Ca tối (từ 15h–22h)`)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Với mức ý nghĩa $5\%$, thời gian chờ của một lượt khách hàng trong mỗi ca có tuân theo phân phối chuẩn hay không?
  - **b.** Hãy đánh giá xem thời gian chờ *(trung vị / phân bố)* của một lượt khách hàng ở ca ngày và ca tối có giống nhau không.

> [!NOTE]
> Tiêu đề bài thực hành là *"So sánh trung vị của hai tổng thể (mẫu độc lập)"* nên sau khi ý a phát hiện có nhóm không tuân theo phân phối chuẩn, ý b sử dụng kiểm định phi tham số **Mann-Whitney U** thay vì Independent-Samples T Test.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho-C12.sav`.

### Bước 2: Kiểm định phân phối chuẩn theo từng ca (ý a)
1. Vào **Analyze → Descriptive Statistics → Explore...**
2. Đưa biến `Thoigiancho` vào ô **Dependent List**.
3. Đưa biến `CaLV` vào ô **Factor List** *(bắt buộc để tách kết quả theo từng ca)*.
4. Nhấn nút **Plots...**:
   - Tích chọn **Normality plots with tests**.
   - Nhấn **Continue**.
5. Nhấn **OK**.

### Bước 3: Kiểm định phi tham số Mann-Whitney U (ý b)
- **Cách 1 (Khuyên dùng – `Legacy Dialogs`, xuất bảng Ranks và Test Statistics quen thuộc):**
  1. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → 2 Independent Samples...**
  2. Đưa biến `Thoigiancho` vào ô **Test Variable List**.
  3. Đưa biến `CaLV` vào ô **Grouping Variable**.
  4. Nhấn **Define Groups...**: nhập **Group 1 = `1`**, **Group 2 = `2`** → **Continue**.
  5. Ở mục **Test Type**, giữ tích chọn **Mann-Whitney U**.
  6. Nhấn **OK**.

- **Cách 2 (SPSS 20+ – `Independent Samples` giao diện mới):**
  1. Vào **Analyze → Nonparametric Tests → Independent Samples...**
  2. Tab **Fields**: đưa `Thoigiancho` vào **Test Fields**, đưa `CaLV` vào **Groups**.
  3. Tab **Settings**: chọn **Customize tests** → tích **Mann-Whitney U (2 samples)** (hoặc **Median test (k samples)** nếu muốn kiểm định riêng trung vị).
  4. Nhấn **Run**.

---

## 3. Kết quả trên SPSS

### Ý a – Kiểm định phân phối chuẩn theo từng ca

**Tests of Normality**

| | Ca làm việc | Kolmogorov-Smirnov$^a$ Statistic | df | Sig. | Shapiro-Wilk Statistic | df | Sig. |
|---|---|---:|---:|---:|---:|---:|---:|
| Thời gian chờ | Ca ngày (từ 8h–15h) | .123 | 47 | .076 | .969 | 47 | **.233** |
| | Ca tối (từ 15h–22h) | .158 | 53 | .003 | .947 | 53 | **.020** |

*a. Lilliefors Significance Correction*

*(Tham khảo mô tả trung vị từ bảng `Descriptives` trong `Explore`: Median Ca ngày $= 40{,}00$ giây; Median Ca tối $= 40{,}00$ giây.)*

### Ý b – Kiểm định Mann-Whitney U

**Ranks**

| | Ca làm việc | N | Mean Rank | Sum of Ranks |
|---|---|---:|---:|---:|
| Thời gian chờ | Ca ngày (từ 8h–15h) | 47 | 49.16 | 2310.50 |
| | Ca tối (từ 15h–22h) | 53 | 51.69 | 2739.50 |
| | Total | 100 | | |

**Test Statistics$^a$**

| | Thời gian chờ |
|---|---:|
| Mann-Whitney U | 1182.500 |
| Wilcoxon W | 2310.500 |
| Z | -.439 |
| **Asymp. Sig. (2-tailed)** | **.660** |

*a. Grouping Variable: Ca làm việc*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Kiểm định phân phối chuẩn
1. **Giả thuyết (cho từng ca):**
   - $H_0$: Thời gian chờ trong ca tuân theo phân phối chuẩn.
   - $H_1$: Thời gian chờ trong ca không tuân theo phân phối chuẩn.
2. **Đọc kết quả (Shapiro-Wilk):**
   - **Ca ngày ($n_1 = 47$):** $W = 0{,}969$, $\mathrm{Sig.} = 0{,}233 > 0{,}05$ → chưa đủ cơ sở bác bỏ $H_0$ → thời gian chờ ở **ca ngày tuân theo phân phối chuẩn**.
   - **Ca tối ($n_2 = 53$):** $W = 0{,}947$, $\mathrm{Sig.} = 0{,}020 < 0{,}05$ → bác bỏ $H_0$ → thời gian chờ ở **ca tối không tuân theo phân phối chuẩn** *(Kolmogorov-Smirnov cũng cho $\mathrm{Sig.} = 0{,}003 < 0{,}05$)*.
3. **Kết luận ý a:** Không phải cả hai ca đều tuân theo phân phối chuẩn (riêng ca tối vi phạm giả định chuẩn), do đó dùng kiểm định phi tham số **Mann-Whitney U** ở ý b.

### Ý b – Kiểm định Mann-Whitney U
1. **Giả thuyết:**
   - $H_0$: Thời gian chờ (phân bố / trung vị) của khách hàng ở ca ngày và ca tối là **như nhau** ($M_{\text{ngày}} = M_{\text{tối}}$).
   - $H_1$: Thời gian chờ của khách hàng ở ca ngày và ca tối là **khác nhau** ($M_{\text{ngày}} \neq M_{\text{tối}}$).
2. **Đọc kết quả:**
   - Mean Rank của Ca ngày ($49{,}16$) và Ca tối ($51{,}69$) chênh lệch rất nhỏ; trung vị mẫu cả hai ca đều bằng $40{,}00$ giây.
   - $U = 1182{,}500$, $Z = -0{,}439$, $\mathrm{Asymp.\ Sig.\ (2\text{-}tailed)} = 0{,}660 > 0{,}05$.
3. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **thời gian chờ của khách hàng ở ca ngày và ca tối không có sự khác biệt có ý nghĩa thống kê** (có thể xem như giống nhau).

Related: [Shapiro-Wilk](../../Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md) · [Phi tham số về trung vị](../../Dạng%20bài/Dạng%2007%20-%20Kiểm%20định%20phi%20tham%20số%20về%20trung%20vị.md) · [Bài 05 (Independent T)](../Bài%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập/README.md)
