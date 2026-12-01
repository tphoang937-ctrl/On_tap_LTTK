---
title: "Bài thực hành 03 – Kiểm định một phía cho trung bình (vòng đệm 20 mm)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, one-sample-t, mot-phia]
---

# Bài thực hành 03 – Kiểm định một phía cho trung bình tổng thể (vòng đệm)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề thực hành 03](../../Đề%20Bài%20Thực%20Hành/bai-03-kiem-dinh-mot-phia-vong-dem.jpg)
- **Tệp dữ liệu theo đề:** `Data-OneSample.sav` ($N = 144$, biến `DK_MM`, đơn vị: mm)
- **Bảng phân tổ tóm tắt trên đề:**

| Khoảng đường kính (mm) | $[19{,}70;\,19{,}80)$ | $[19{,}80;\,19{,}90)$ | $[19{,}90;\,20{,}00)$ | $[20{,}00;\,20{,}10)$ | $[20{,}10;\,20{,}20)$ | $[20{,}20;\,20{,}30)$ | $[20{,}30;\,20{,}40)$ |
|---|---:|---:|---:|---:|---:|---:|---:|
| Số vòng đệm ($n_i$) | 5 | 22 | 35 | 42 | 30 | 9 | 1 |

- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Bộ phận lắp ráp nghi ngờ đường kính trong trung bình **nhỏ hơn** $20\text{ mm}$. Dữ liệu có phản ánh đúng nhận định này không?
  - **b.** Bộ phận gia công nghi ngờ đường kính trong trung bình **lớn hơn** $20\text{ mm}$. Dữ liệu có phản ánh nhận định này không?

> [!WARNING]
> Tệp `Data-OneSample.sav` hiện **chưa có** trong thư mục `Bộ dữ liệu/`. Phần **Kết quả tham chiếu** bên dưới được tính theo **giá trị đại diện (trung điểm khoảng)** từ bảng tần số trên đề để bạn đối chiếu; khi có tệp `Data-OneSample.sav`, chỉ cần thực hiện đúng các bước SPSS ở mục 2 để lấy số đo gốc chính xác.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `Data-OneSample.sav`.
- *(Tùy chọn kiểm tra phân phối chuẩn trước: **Analyze → Descriptive Statistics → Explore...** → `DK_MM` → **Plots...** → tích **Normality plots with tests**.)*

### Bước 2: Chạy kiểm định One-Sample T Test (dùng chung cho cả ý a và ý b)
1. Vào **Analyze → Compare Means → One-Sample T Test...**
2. Đưa biến `DK_MM` vào ô **Test Variable(s)**.
3. Tại ô **Test Value**, nhập **`20`**.
4. Nhấn **Options...** kiểm tra mức tin cậy **`95` %** → **Continue**.
5. Nhấn **OK**.

### Bước 3: Quy đổi $p$-value một phía từ bảng SPSS
SPSS bản cũ chỉ in `Sig. (2-tailed)`; SPSS 27+ in thêm cột `One-Sided p` (chính bằng $\frac{\text{Two-Sided } p}{2}$, luôn tính cho đuôi cùng dấu với $t$). Khi kiểm định một phía cần xét **đúng chiều $H_1$**:
- Nếu $H_1: \mu < 20$:
  - Trường hợp $t < 0$ (đúng chiều $H_1$): $p_{\text{1-tailed}} = \frac{\text{Sig. (2-tailed)}}{2}$.
  - Trường hợp $t \ge 0$ (**ngược chiều** $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\text{Sig. (2-tailed)}}{2} \ge 0{,}5$ → **không bao giờ bác bỏ $H_0$**.
- Nếu $H_1: \mu > 20$:
  - Trường hợp $t > 0$ (đúng chiều $H_1$): $p_{\text{1-tailed}} = \frac{\text{Sig. (2-tailed)}}{2}$.
  - Trường hợp $t \le 0$ (**ngược chiều** $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\text{Sig. (2-tailed)}}{2} \ge 0{,}5$ → **không bao giờ bác bỏ $H_0$**.

---

## 3. Kết quả trên SPSS *(ước tính tham chiếu từ trung điểm khoảng)*

> [!NOTE]
> Bảng dưới đây dùng trung điểm các khoảng ($19{,}75;\; 19{,}85;\; \dots;\; 20{,}35$). Khi chạy trực tiếp trên `Data-OneSample.sav`, giá trị có thể sai lệch nhẹ ở chữ số thập phân thứ 3 do dùng số đo gốc thay vì trung điểm.

**One-Sample Statistics**

| | N | Mean | Std. Deviation | Std. Error Mean |
|---|---:|---:|---:|---:|
| DK_MM *(ước tính theo bảng khoảng)* | 144 | 20.0201 | .12687 | .01057 |

**One-Sample Test (Test Value = 20)**

| | t | df | One-Sided p | Two-Sided p | Mean Difference | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| DK_MM *(ước tính theo bảng khoảng)* | 1.905 | 143 | .029 | .059 | .02014 | -.0008 | .0410 |

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Nghi ngờ đường kính trung bình nhỏ hơn $20\text{ mm}$
1. **Giả thuyết (kiểm định 1 phía trái):**
   - $H_0: \mu = 20$ (hoặc $\mu \ge 20$).
   - $H_1: \mu < 20$ (đường kính trong trung bình nhỏ hơn $20\text{ mm}$).
2. **Đọc kết quả & kiểm tra chiều:**
   - Từ bảng ước tính: $\bar{x} = 20{,}0201 > 20$, suy ra $\mathrm{MD} = +0{,}02014 > 0$ và $t = +1{,}905 > 0$ (**ngược chiều** $H_1$).
   - Do đó $p_{\text{trái}} = 1 - \frac{0{,}059}{2} = 0{,}971 > 0{,}05$.
3. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **dữ liệu không ủng hộ** nhận định của bộ phận lắp ráp (đường kính trong trung bình không nhỏ hơn $20\text{ mm}$).

### Ý b – Nghi ngờ đường kính trung bình lớn hơn $20\text{ mm}$
1. **Giả thuyết (kiểm định 1 phía phải):**
   - $H_0: \mu = 20$ (hoặc $\mu \le 20$).
   - $H_1: \mu > 20$ (đường kính trong trung bình lớn hơn $20\text{ mm}$).
2. **Đọc kết quả & kiểm tra chiều:**
   - $t = +1{,}905 > 0$ (**đúng chiều** $H_1$).
   - $p_{\text{phải}} = \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2} = \frac{0{,}059}{2} = 0{,}029 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$ *(theo số liệu bảng khoảng)*, **dữ liệu phản ánh đúng** nghi ngờ của bộ phận gia công: đường kính trong trung bình lớn hơn $20\text{ mm}$. *(Cần đối chiếu lại giá trị $t$ và `One-Sided p` chính xác khi chạy trên tệp `Data-OneSample.sav` gốc, đặc biệt vì $t \approx 1{,}905$ khá gần giá trị tới hạn $t_{0{,}05;\,143} \approx 1{,}656$.)*

Related: [One-Sample T Test](../../dang-bai/db-02-one-sample-t-test.md) · [Quy trình 4 bước](../../tong-quan/tq-quy-trinh-kiem-dinh-4-buoc.md) · [Sig. (P-value)](../../chi-so/cs-sig-p-value.md)
