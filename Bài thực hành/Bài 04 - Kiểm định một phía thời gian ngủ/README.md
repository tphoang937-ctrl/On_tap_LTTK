---
title: "Bài thực hành 04 – Kiểm định một phía cho trung bình (thời gian ngủ sinh viên)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, one-sample-t, mot-phia]
---

# Bài thực hành 04 – Kiểm định một phía cho trung bình tổng thể (thời gian ngủ SV)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD2-OneSample-Data.sav`](../../Bộ%20dữ%20liệu/VD2-OneSample-Data.sav) ($N = 120$ sinh viên)
- **Biến sử dụng:** `NGU` (*Thời gian ngủ*, đơn vị: phút)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Có ý kiến cho rằng sinh viên của trường ngủ trung bình mỗi đêm **ít hơn $7$ giờ ($420$ phút)**. Với mức ý nghĩa $5\%$, ý kiến này có đáng tin không?
  - **b.** Một ý kiến khác cho rằng sinh viên của trường ngủ trung bình mỗi đêm **nhiều hơn $400$ phút ($6$ giờ $40$ phút)**. Với mức ý nghĩa $5\%$, ý kiến này có đáng tin không?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD2-OneSample-Data.sav`.
- *(Tùy chọn kiểm tra phân phối chuẩn: **Analyze → Descriptive Statistics → Explore...** → đưa `NGU` vào **Dependent List** → **Plots...** → tích **Normality plots with tests** → **Continue** → **OK**.)*

### Bước 2: Chạy One-Sample T Test cho ý a (`Test Value = 420`)
1. Vào **Analyze → Compare Means → One-Sample T Test...**
2. Đưa biến `NGU` (*Thời gian ngủ*) vào ô **Test Variable(s)**.
3. Tại ô **Test Value**, nhập **`420`** (tương ứng $7\text{ giờ} = 420\text{ phút}$).
4. Nhấn **Options...** kiểm tra **Confidence Interval Percentage = `95` %** → **Continue**.
5. Nhấn **OK**.

### Bước 3: Chạy One-Sample T Test cho ý b (`Test Value = 400`)
1. Vào lại **Analyze → Compare Means → One-Sample T Test...**
2. Giữ nguyên biến `NGU` trong **Test Variable(s)**.
3. Đổi ô **Test Value** thành **`400`**.
4. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Tests of Normality *(kiểm tra điều kiện chuẩn)***

| | Kolmogorov-Smirnov$^a$ Statistic | df | Sig. | Shapiro-Wilk Statistic | df | Sig. |
|---|---:|---:|---:|---:|---:|---:|
| Thời gian ngủ (`NGU`) | .042 | 120 | .200\* | .994 | 120 | **.882** |

*\* This is a lower bound of the true significance. a. Lilliefors Significance Correction.*

**One-Sample Statistics**

| | N | Mean | Std. Deviation | Std. Error Mean |
|---|---:|---:|---:|---:|
| Thời gian ngủ (`NGU`) | 120 | **410.23** | **47.543** | **4.340** |

**One-Sample Test – Ý a (`Test Value = 420`)**

| | t | df | One-Sided p | Two-Sided p | Mean Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| Thời gian ngủ (`NGU`) | **-2.250** | **119** | **.013** | **.026** | **-9.767** | **-18.36** | **-1.17** |

**One-Sample Test – Ý b (`Test Value = 400`)**

| | t | df | One-Sided p | Two-Sided p | Mean Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| Thời gian ngủ (`NGU`) | **2.358** | **119** | **.010** | **.020** | **10.233** | **1.64** | **18.83** |

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

- **Kiểm tra điều kiện chuẩn & nguồn gốc số liệu:**
  - Shapiro-Wilk có $\mathrm{Sig.} = 0{,}882 > 0{,}05$ → thời gian ngủ tuân theo phân phối chuẩn.
  - $\mathrm{SE} = \frac{47{,}543}{\sqrt{120}} = 4{,}340$ phút; $\mathrm{df} = 120 - 1 = 119$.

### Ý a – Kiểm định trung bình ít hơn $420$ phút (1 phía trái)
1. **Giả thuyết:**
   - $H_0: \mu = 420$ (hoặc $\mu \ge 420$).
   - $H_1: \mu < 420$ (thời gian ngủ trung bình ít hơn $420$ phút).
2. **Kiểm tra chiều & $p$-value 1 phía:**
   - $\mathrm{MD} = 410{,}233 - 420 = -9{,}767$ phút; $t = \frac{-9{,}767}{4{,}340} = -2{,}250 < 0$ (**đúng chiều $H_1$**).
   - $p_{\text{1-tailed}} = \frac{0{,}026}{2} = 0{,}013 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **ý kiến cho rằng sinh viên ngủ trung bình mỗi đêm ít hơn $7$ giờ ($420$ phút) là đáng tin** (trung bình mẫu là $410{,}23$ phút).

### Ý b – Kiểm định trung bình nhiều hơn $400$ phút (1 phía phải)
1. **Giả thuyết:**
   - $H_0: \mu = 400$ (hoặc $\mu \le 400$).
   - $H_1: \mu > 400$ (thời gian ngủ trung bình nhiều hơn $400$ phút).
2. **Kiểm tra chiều & $p$-value 1 phía:**
   - $\mathrm{MD} = 410{,}233 - 400 = +10{,}233$ phút; $t = \frac{10{,}233}{4{,}340} = +2{,}358 > 0$ (**đúng chiều $H_1$**).
   - $p_{\text{1-tailed}} = \frac{0{,}020}{2} = 0{,}010 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **ý kiến cho rằng sinh viên ngủ trung bình mỗi đêm nhiều hơn $400$ phút ($6$ giờ $40$ phút) cũng đáng tin** (trung bình mẫu $410{,}23$ phút nằm giữa khoảng $400$ và $420$ phút).

Related: [One-Sample T Test](../../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md)
