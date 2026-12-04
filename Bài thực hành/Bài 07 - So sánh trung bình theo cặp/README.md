---
title: "Bài thực hành 07 – So sánh trung bình theo cặp (Paired-Samples T Test)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, paired-t]
---

# Bài thực hành 07 – So sánh trung bình với dữ liệu từng cặp

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD3-SV dong hoc phi.sav`](../../Bộ%20dữ%20liệu/VD3-SV%20dong%20hoc%20phi.sav) ($N = 59$ cặp quan sát)
- **Biến sử dụng:**
  - `OLD` (*Quy trình cũ*, thang điểm $1\text{–}10$)
  - `NEW` (*Quy trình mới*, thang điểm $1\text{–}10$)
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy đánh giá xem điểm đánh giá trung bình của hai quy trình trên có giống nhau không.
  - **b.** Hãy đánh giá về tính hiệu quả của việc cải tiến quy trình đóng học phí *(điểm quy trình mới có cao hơn quy trình cũ không)*.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD3-SV dong hoc phi.sav`.

### Bước 2: Chạy Paired-Samples T Test (dùng chung kết quả cho cả ý a và ý b)
1. Vào **Analyze → Compare Means → Paired-Samples T Test...**
2. Ở bảng **Paired Variables** (dòng **Pair 1**):
   - Đưa biến `OLD` (*Quy trình cũ*) vào cột **Variable1**.
   - Đưa biến `NEW` (*Quy trình mới*) vào cột **Variable2**.
   - *(Lưu ý: SPSS tính hiệu theo thứ tự `Variable1 - Variable2`, tức `OLD - NEW`. Nếu đảo `NEW` vào Variable1 và `OLD` vào Variable2, dấu của Mean Difference, CI và $t$ sẽ đổi thành dương nhưng giá trị tuyệt đối và `Sig.` hoàn toàn giống nhau.)*
3. Nhấn **Options...** kiểm tra **Confidence Interval Percentage = `95` %** → **Continue**.
4. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Paired Samples Statistics**

| | | Mean | N | Std. Deviation | Std. Error Mean |
|---|---|---:|---:|---:|---:|
| Pair 1 | Quy trình cũ (`OLD`) | 7.29 | 59 | 1.035 | .135 |
| | Quy trình mới (`NEW`) | 8.19 | 59 | 1.332 | .173 |

**Paired Samples Correlations**

| | | N | Correlation | Sig. |
|---|---|---:|---:|---:|
| Pair 1 | Quy trình cũ & Quy trình mới | 59 | .323 | .013 |

**Paired Samples Test**

| | | Paired Differences Mean | Std. Deviation ($S_d$) | Std. Error Mean ($\mathrm{SE}_d$) | 95% CI Lower | 95% CI Upper | t | df | Sig. (2-tailed) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Pair 1 | Quy trình cũ - Quy trình mới | -.898 | 1.398 | .182 | -1.263 | -.534 | -4.935 | 58 | **.000** |

*(Trên SPSS 27+, `One-Sided p < .001`, `Two-Sided p < .001`; chính xác $p_{\text{2-tailed}} = 7{,}11 \times 10^{-6}$.)*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

- **Kiểm tra nguồn gốc số liệu:**
  - $\mathrm{MD} = \bar{x}_{\text{cũ}} - \bar{x}_{\text{mới}} = 7{,}288 - 8{,}186 = -0{,}898$ điểm.
  - $\mathrm{SE}_d = \frac{S_d}{\sqrt{N}} = \frac{1{,}398}{\sqrt{59}} = 0{,}182$.
  - $t = \frac{\mathrm{MD}}{\mathrm{SE}_d} = \frac{-0{,}898}{0{,}182} = -4{,}935$; $\mathrm{df} = 59 - 1 = 58$.

### Ý a – Điểm đánh giá trung bình hai quy trình có giống nhau không? (2 phía)
1. **Giả thuyết:**
   - $H_0: \mu_{\text{cũ}} = \mu_{\text{mới}}$ (hay $\mu_d = 0$, điểm hài lòng trung bình của hai quy trình bằng nhau).
   - $H_1: \mu_{\text{cũ}} \neq \mu_{\text{mới}}$ (hay $\mu_d \neq 0$, điểm hài lòng trung bình của hai quy trình khác nhau).
2. **So sánh Sig.:** $\mathrm{Sig.\ (2\text{-}tailed)} < 0{,}001 < 0{,}05$ (và khoảng tin cậy $95\%$ là $(-1{,}263;\; -0{,}534)$ không chứa $0$).
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **điểm đánh giá trung bình của hai quy trình là khác nhau** (có sự khác biệt có ý nghĩa thống kê).

### Ý b – Đánh giá tính hiệu quả của việc cải tiến (1 phía)
1. **Giả thuyết:**
   - $H_0: \mu_{\text{mới}} = \mu_{\text{cũ}}$ (cải tiến không làm tăng mức hài lòng).
   - $H_1: \mu_{\text{mới}} > \mu_{\text{cũ}}$, tương đương $\mu_{\text{cũ}} - \mu_{\text{mới}} < 0$ (cải tiến làm tăng mức hài lòng).
2. **Kiểm tra chiều & $p$-value 1 phía:**
   - Hiệu `OLD - NEW` có $\mathrm{MD} = -0{,}898 < 0$ và $t = -4{,}935 < 0$ (**đúng chiều $H_1$**).
   - $\mathrm{Sig.\ (1\text{-}tailed)} = \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2} < 0{,}001 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **việc cải tiến quy trình đóng học phí mang lại hiệu quả tích cực**: điểm hài lòng trung bình tăng từ $7{,}29$ lên $8{,}19$ điểm (tăng trung bình $0{,}90$ điểm; với độ tin cậy $95\%$, mức tăng nằm trong khoảng $0{,}53$ đến $1{,}26$ điểm).

Related: [Paired-Samples T Test](../../Dạng%20bài/Dạng%2006%20-%20So%20sánh%20hai%20trung%20bình%20theo%20cặp%20Paired-Samples%20T%20Test.md) · [Mean Difference](../../Chỉ%20số/05%20-%20Mean%20Difference%20-%20Chênh%20lệch%20trung%20bình.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md)
