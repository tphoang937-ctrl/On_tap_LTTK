---
title: "Bài thực hành 01 – Ước lượng khoảng cho trung bình tổng thể"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, uoc-luong]
---

# Bài thực hành 01 – Ước lượng khoảng cho trung bình tổng thể

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho.sav) ($N = 100$)
- **Biến sử dụng:** `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
- **Yêu cầu:**
  - **a.** Với độ tin cậy $95\%$, hãy ước lượng khoảng cho thời gian chờ trung bình của một lượt khách hàng.
  - **b.** Với độ tin cậy $99\%$, hãy ước lượng khoảng cho thời gian chờ trung bình của một lượt khách hàng.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho.sav`.

### Bước 2: Ước lượng khoảng tin cậy 95% (ý a)
- **Cách 1 (Khuyên dùng – `Explore`):**
  1. Vào **Analyze → Descriptive Statistics → Explore...**
  2. Đưa biến `Thoigiancho` (*Thời gian chờ*) vào ô **Dependent List**.
  3. Nhấn nút **Statistics...**:
     - Tích chọn **Descriptives**.
     - Ở ô **Confidence Interval for Mean**, giữ mặc định **`95` %**.
     - Nhấn **Continue**.
  4. Ở mục **Display**, chọn **Statistics** (hoặc **Both** nếu muốn xem thêm biểu đồ).
  5. Nhấn **OK**.

- **Cách 2 (Thay thế – `One-Sample T Test` với `Test Value = 0`):**
  1. Vào **Analyze → Compare Means → One-Sample T Test...**
  2. Đưa biến `Thoigiancho` vào **Test Variable(s)**, giữ **Test Value = `0`**.
  3. Nhấn **Options...** → nhập **Confidence Interval Percentage = `95` %** → **Continue** → **OK**.

### Bước 3: Ước lượng khoảng tin cậy 99% (ý b)
1. Vào lại **Analyze → Descriptive Statistics → Explore...**
2. Giữ nguyên biến `Thoigiancho` trong **Dependent List**.
3. Nhấn **Statistics...** → sửa ô **Confidence Interval for Mean** thành **`99` %** → nhấn **Continue**.
4. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

### Ý a – Độ tin cậy 95%

**Case Processing Summary**

| | Valid N | Valid Percent | Missing N | Missing Percent | Total N | Total Percent |
|---|---:|---:|---:|---:|---:|---:|
| Thời gian chờ | 100 | 100.0% | 0 | 0.0% | 100 | 100.0% |

**Descriptives (95% Confidence Interval)**

| Thời gian chờ | | Statistic | Std. Error |
|---|---|---:|---:|
| Mean | | 44.20 | 2.275 |
| **95% Confidence Interval for Mean** | **Lower Bound** | **39.69** | |
| | **Upper Bound** | **48.71** | |
| 5% Trimmed Mean | | 43.89 | |
| Median | | 40.00 | |
| Variance | | 517.535 | |
| Std. Deviation | | 22.749 | |
| Minimum | | 0 | |
| Maximum | | 90 | |
| Range | | 90 | |
| Interquartile Range | | 30 | |
| Skewness | | .222 | .241 |
| Kurtosis | | -.577 | .478 |

### Ý b – Độ tin cậy 99%

**Descriptives (99% Confidence Interval)**

| Thời gian chờ | | Statistic | Std. Error |
|---|---|---:|---:|
| Mean | | 44.20 | 2.275 |
| **99% Confidence Interval for Mean** | **Lower Bound** | **38.23** | |
| | **Upper Bound** | **50.17** | |
| Std. Deviation | | 22.749 | |

---

## 4. Giải thích công thức & Kết luận

- **Kiểm tra nguồn gốc số liệu:**
  - Cỡ mẫu $N = 100$, trung bình mẫu $\bar{x} = 44{,}20$ giây, độ lệch chuẩn $S = 22{,}749$ giây.
  - Sai số chuẩn của trung bình: $\mathrm{SE} = \frac{S}{\sqrt{N}} = \frac{22{,}749}{\sqrt{100}} = 2{,}275$ giây.
  - Công thức khoảng tin cậy $(1 - \alpha)$ cho $\mu$: $\bar{x} \pm t_{\alpha/2;\, n-1} \cdot \mathrm{SE}$ (với $\mathrm{df} = 99$).
    - Với độ tin cậy $95\%$ ($t_{0{,}025;\,99} \approx 1{,}984$): $44{,}20 \pm 1{,}984 \times 2{,}275 = (39{,}69;\; 48{,}71)$.
    - Với độ tin cậy $99\%$ ($t_{0{,}005;\,99} \approx 2{,}626$): $44{,}20 \pm 2{,}626 \times 2{,}275 = (38{,}23;\; 50{,}17)$.

- **Kết luận:**
  - **a.** Với độ tin cậy $95\%$, thời gian chờ trung bình của một lượt khách hàng nằm trong khoảng từ **$39{,}69$ giây đến $48{,}71$ giây**.
  - **b.** Với độ tin cậy $99\%$, thời gian chờ trung bình của một lượt khách hàng nằm trong khoảng từ **$38{,}23$ giây đến $50{,}17$ giây** (khoảng rộng hơn so với mức $95\%$ do độ tin cậy tăng).

Related: [Thống kê mô tả](../../Dạng%20bài/Dạng%2001%20-%20Thống%20kê%20mô%20tả%20Descriptives.md) · [Khoảng tin cậy 95%](../../Chỉ%20số/10%20-%20Khoảng%20tin%20cậy%2095%20phần%20trăm.md) · [Bảng công thức](../../Tổng%20quan/04%20-%20Bảng%20công%20thức%20cho%20ý%20b.md)
