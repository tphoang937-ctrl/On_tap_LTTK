---
title: "Bài thực hành 03 – Kiểm định một phía cho trung bình (vòng đệm 20 mm)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, one-sample-t, mot-phia]
---

# Bài thực hành 03 – Kiểm định một phía cho trung bình tổng thể (vòng đệm)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`Data-OneSample.sav`](../../Bộ%20dữ%20liệu/Data-OneSample.sav) ($N = 144$, biến `DK_MM` – *Đường kính trong của vòng đệm (mm)*)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Bộ phận lắp ráp nghi ngờ đường kính trong trung bình **nhỏ hơn** $20\text{ mm}$. Dữ liệu có phản ánh đúng nhận định này không?
  - **b.** Bộ phận gia công nghi ngờ đường kính trong trung bình **lớn hơn** $20\text{ mm}$. Dữ liệu có phản ánh nhận định này không?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `Data-OneSample.sav`.
- *(Tùy chọn kiểm tra phân phối chuẩn trước: **Analyze → Descriptive Statistics → Explore...** → đưa `DK_MM` vào **Dependent List** → **Plots...** → tích **Normality plots with tests** → **Continue** → **OK**.)*

### Bước 2: Chạy kiểm định One-Sample T Test (dùng chung cho cả ý a và ý b)
1. Vào **Analyze → Compare Means → One-Sample T Test...**
2. Đưa biến `DK_MM` vào ô **Test Variable(s)**.
3. Tại ô **Test Value**, nhập **`20`**.
4. Nhấn **Options...** kiểm tra mức tin cậy **`95` %** → **Continue**.
5. Nhấn **OK**.

### Bước 3: Quy đổi $p$-value một phía từ bảng SPSS
- Nếu $H_1: \mu < 20$:
  - Trường hợp $t < 0$ (đúng chiều $H_1$): $p_{\text{1-tailed}} = \frac{\text{Sig. (2-tailed)}}{2}$.
  - Trường hợp $t \ge 0$ (**ngược chiều** $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\text{Sig. (2-tailed)}}{2} \ge 0{,}5$ → **không bác bỏ $H_0$**.
- Nếu $H_1: \mu > 20$:
  - Trường hợp $t > 0$ (đúng chiều $H_1$): $p_{\text{1-tailed}} = \frac{\text{Sig. (2-tailed)}}{2}$ (trên SPSS 27+ đọc trực tiếp cột `One-Sided p`).
  - Trường hợp $t \le 0$ (**ngược chiều** $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\text{Sig. (2-tailed)}}{2} \ge 0{,}5$ → **không bác bỏ $H_0$**.

---

## 3. Kết quả trên SPSS

**Tests of Normality *(kiểm tra điều kiện chuẩn)***

| | Kolmogorov-Smirnov$^a$ Statistic | df | Sig. | Shapiro-Wilk Statistic | df | Sig. |
|---|---:|---:|---:|---:|---:|---:|
| Đường kính trong của vòng đệm (mm) | .050 | 144 | .200\* | .996 | 144 | **.955** |

*\* This is a lower bound of the true significance. a. Lilliefors Significance Correction.*

**One-Sample Statistics**

| | N | Mean | Std. Deviation | Std. Error Mean |
|---|---:|---:|---:|---:|
| Đường kính trong của vòng đệm (mm) (`DK_MM`) | 144 | **20.0193** | **.12153** | **.01013** |

**One-Sample Test (Test Value = 20)**

| | t | df | One-Sided p | Two-Sided p | Mean Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| Đường kính trong của vòng đệm (mm) (`DK_MM`) | **1.908** | **143** | **.029** | **.058** | **.01933** | **-.0007** | **.0393** |

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

- **Kiểm tra điều kiện chuẩn & nguồn gốc số liệu:**
  - Shapiro-Wilk có $\mathrm{Sig.} = 0{,}955 > 0{,}05$ → dữ liệu tuân theo phân phối chuẩn.
  - $\mathrm{SE} = \frac{0{,}12153}{\sqrt{144}} = 0{,}01013$; $\mathrm{MD} = 20{,}01933 - 20 = 0{,}01933$; $t = \frac{0{,}01933}{0{,}01013} = 1{,}908$; $\mathrm{df} = 144 - 1 = 143$.

### Ý a – Nghi ngờ đường kính trung bình nhỏ hơn $20\text{ mm}$
1. **Giả thuyết (kiểm định 1 phía trái):**
   - $H_0: \mu = 20$ (hoặc $\mu \ge 20$).
   - $H_1: \mu < 20$ (đường kính trong trung bình nhỏ hơn $20\text{ mm}$).
2. **Đọc kết quả & kiểm tra chiều:**
   - $\bar{x} = 20{,}0193 > 20$, suy ra $\mathrm{MD} = +0{,}01933 > 0$ và $t = +1{,}908 > 0$ (**ngược chiều** $H_1$).
   - Do đó $p_{\text{trái}} = 1 - \frac{0{,}058}{2} = 0{,}971 > 0{,}05$.
3. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **dữ liệu không phản ánh đúng nhận định của bộ phận lắp ráp** (đường kính trong trung bình không nhỏ hơn $20\text{ mm}$).

### Ý b – Nghi ngờ đường kính trung bình lớn hơn $20\text{ mm}$
1. **Giả thuyết (kiểm định 1 phía phải):**
   - $H_0: \mu = 20$ (hoặc $\mu \le 20$).
   - $H_1: \mu > 20$ (đường kính trong trung bình lớn hơn $20\text{ mm}$).
2. **Đọc kết quả & kiểm tra chiều:**
   - $t = +1{,}908 > 0$ (**đúng chiều** $H_1$).
   - $p_{\text{phải}} = \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2} = \frac{0{,}058}{2} = 0{,}029 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **dữ liệu phản ánh đúng nghi ngờ của bộ phận gia công**: đường kính trong trung bình của vòng đệm lớn hơn $20\text{ mm}$ (trung bình mẫu $20{,}0193\text{ mm}$, cao hơn thiết kế $0{,}0193\text{ mm}$).

Related: [One-Sample T Test](../../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) · [Sig. (P-value)](../../Chỉ%20số/09%20-%20Sig%20-%20P-value.md)
