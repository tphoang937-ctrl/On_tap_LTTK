---
title: "Bài thực hành 02 – Kiểm định phân phối chuẩn và One-Sample T Test"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, shapiro-wilk, one-sample-t]
---

# Bài thực hành 02 – Kiểm định phân phối chuẩn và kiểm định trung bình

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho.sav) ($N = 100$)
- **Biến sử dụng:** `Thoigiancho` (*Thời gian chờ*, đơn vị: giây)
- **Yêu cầu:**
  - **a.** Với mức ý nghĩa $5\%$, thời gian chờ của một lượt khách hàng có tuân theo phân phối chuẩn hay không?
  - **b.** Người quản lý bộ phận tính tiền báo cáo rằng thời gian chờ trung bình của một lượt khách hàng là $30$ giây. Với mức ý nghĩa $5\%$, số liệu trong báo cáo này có đáng tin không?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho.sav`.

### Bước 2: Kiểm định phân phối chuẩn (ý a)
1. Vào **Analyze → Descriptive Statistics → Explore...**
2. Đưa biến `Thoigiancho` vào ô **Dependent List**.
3. Nhấn nút **Plots...**:
   - Tích chọn **Normality plots with tests**.
   - Nhấn **Continue**.
4. Nhấn **OK**.

### Bước 3: Kiểm định trung bình một mẫu – One-Sample T Test (ý b)
1. Vào **Analyze → Compare Means → One-Sample T Test...**
2. Đưa biến `Thoigiancho` vào ô **Test Variable(s)**.
3. Tại ô **Test Value**, nhập **`30`**.
4. Nhấn **Options...** kiểm tra mức tin cậy mặc định **`95` %** → **Continue**.
5. Nhấn **OK**.

> [!TIP]
> Do ở ý a dữ liệu không tuân theo phân phối chuẩn nhưng cỡ mẫu lớn ($N = 100 \ge 30$), theo Định lý Giới hạn Trung tâm, kiểm định **One-Sample T Test** vẫn đủ độ tin cậy. Nếu muốn kiểm tra bổ sung bằng phi tham số: vào **Analyze → Nonparametric Tests → One Sample...** (chọn *Compare median to hypothesized* = `30`, kiểm định **One-Sample Wilcoxon Signed-Rank Test**).

---

## 3. Kết quả trên SPSS

### Ý a – Kiểm định phân phối chuẩn

**Tests of Normality**

| | Kolmogorov-Smirnov$^a$ Statistic | df | Sig. | Shapiro-Wilk Statistic | df | Sig. |
|---|---:|---:|---:|---:|---:|---:|
| Thời gian chờ | .133 | 100 | <.001 | .965 | 100 | .009 |

*a. Lilliefors Significance Correction*

### Ý b – Kiểm định trung bình một mẫu (`Test Value = 30`)

**One-Sample Statistics**

| | N | Mean | Std. Deviation | Std. Error Mean |
|---|---:|---:|---:|---:|
| Thời gian chờ | 100 | 44.20 | 22.749 | 2.275 |

**One-Sample Test (Test Value = 30)**

| | t | df | Sig. (2-tailed) | Mean Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|
| Thời gian chờ | 6.242 | 99 | .000 | 14.200 | 9.69 | 18.71 |

*(Trên SPSS 27+, cột ý nghĩa hiển thị `One-Sided p < .001`, `Two-Sided p < .001`.)*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Kiểm định phân phối chuẩn
1. **Giả thuyết:**
   - $H_0$: Thời gian chờ của một lượt khách hàng **tuân theo** phân phối chuẩn.
   - $H_1$: Thời gian chờ của một lượt khách hàng **không tuân theo** phân phối chuẩn.
2. **Đọc kết quả:**
   - Theo **Shapiro-Wilk**: $W = 0{,}965$, $\mathrm{df} = 100$, $\mathrm{Sig.} = 0{,}009 < 0{,}05$.
   - Theo **Kolmogorov-Smirnov**: $\mathrm{Statistic} = 0{,}133$, $\mathrm{df} = 100$, $\mathrm{Sig.} < 0{,}001 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, thời gian chờ của một lượt khách hàng **không tuân theo phân phối chuẩn**.

### Ý b – Kiểm định trung bình một mẫu ($\mu_0 = 30$)
1. **Giả thuyết (kiểm định 2 phía):**
   - $H_0: \mu = 30$ (thời gian chờ trung bình đúng bằng $30$ giây – báo cáo đáng tin).
   - $H_1: \mu \neq 30$ (thời gian chờ trung bình khác $30$ giây – báo cáo không đáng tin).
2. **Kiểm tra số liệu:**
   - $\mathrm{MD} = \bar{x} - \mu_0 = 44{,}20 - 30 = 14{,}200$ giây.
   - $t = \frac{\mathrm{MD}}{\mathrm{SE}} = \frac{14{,}200}{2{,}275} = 6{,}242$; $\mathrm{df} = 100 - 1 = 99$.
3. **So sánh Sig. với $\alpha = 0{,}05$:**
   - $\mathrm{Sig.\ (2\text{-}tailed)} < 0{,}001 < 0{,}05$ (đồng thời khoảng tin cậy $95\%$ của chênh lệch là $(9{,}69;\; 18{,}71)$ không chứa $0$).
4. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **số liệu báo cáo $30$ giây là không đáng tin**; thời gian chờ trung bình thực tế dài hơn đáng kể (trung bình mẫu $44{,}20$ giây, cao hơn báo cáo khoảng $14{,}20$ giây). *(Kiểm tra chéo bằng One-Sample Wilcoxon Signed-Rank Test với trung vị $30$ cũng cho $p < 0{,}001$, đồng nhất kết luận.)*

Related: [Shapiro-Wilk](../../Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md) · [One-Sample T Test](../../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md)
