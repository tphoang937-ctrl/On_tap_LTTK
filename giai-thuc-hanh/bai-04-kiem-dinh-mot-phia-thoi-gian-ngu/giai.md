---
title: "Bài thực hành 04 – Kiểm định một phía cho trung bình (thời gian ngủ sinh viên)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, one-sample-t, mot-phia]
---

# Bài thực hành 04 – Kiểm định một phía cho trung bình tổng thể (thời gian ngủ SV)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề thực hành 04](../../Đề%20Bài%20Thực%20Hành/bai-04-kiem-dinh-mot-phia-thoi-gian-ngu.jpg)
- **Tệp dữ liệu theo đề:** `VD2-OneSample-Data.sav` ($N = 120$ sinh viên, thời gian ngủ trung bình mỗi đêm, đơn vị: phút)
- **Yêu cầu (mức ý nghĩa $\alpha = 5\%$):**
  - **a.** Có ý kiến cho rằng sinh viên của trường ngủ trung bình mỗi đêm **ít hơn $7$ giờ ($420$ phút)**. Với mức ý nghĩa $5\%$, ý kiến này có đáng tin không?
  - **b.** Một ý kiến khác cho rằng sinh viên của trường ngủ trung bình mỗi đêm **nhiều hơn $400$ phút ($6$ giờ $40$ phút)**. Với mức ý nghĩa $5\%$, ý kiến này có đáng tin không?

> [!WARNING]
> Tệp `VD2-OneSample-Data.sav` hiện **chưa có** trong thư mục `Bộ dữ liệu/` (và slide tiếp theo chứa bảng số liệu không nằm trong bộ ảnh). Dưới đây là **hướng dẫn thao tác đầy đủ trên SPSS**, **khung bảng kết quả SPSS cần xuất**, và **mẫu trình bày lời giải 4 bước** để bạn điền trực tiếp số liệu ngay khi mở tệp `VD2-OneSample-Data.sav`.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD2-OneSample-Data.sav`.
- Kiểm tra tên biến ghi thời gian ngủ (ví dụ `ThoiGianNgu` hoặc `Sleep_Min`) ở tab **Variable View** (đơn vị phải là **phút**).

### Bước 2: Chạy One-Sample T Test cho ý a (`Test Value = 420`)
1. Vào **Analyze → Compare Means → One-Sample T Test...**
2. Đưa biến thời gian ngủ vào ô **Test Variable(s)**.
3. Tại ô **Test Value**, nhập **`420`** (tương ứng $7\text{ giờ} = 7 \times 60 = 420\text{ phút}$).
4. Nhấn **Options...** kiểm tra **Confidence Interval Percentage = `95` %** → **Continue**.
5. Nhấn **OK**.

### Bước 3: Chạy One-Sample T Test cho ý b (`Test Value = 400`)
1. Vào lại **Analyze → Compare Means → One-Sample T Test...**
2. Giữ nguyên biến thời gian ngủ trong **Test Variable(s)**.
3. Đổi ô **Test Value** thành **`400`** (tương ứng $6\text{ giờ } 40\text{ phút}$).
4. Nhấn **OK**.

---

## 3. Khung kết quả trên SPSS (cần đọc và điền từ Output)

**One-Sample Statistics**

| Biến | N | Mean ($\bar{x}$) | Std. Deviation ($S$) | Std. Error Mean ($\mathrm{SE}$) |
|---|---:|---:|---:|---:|
| Thời gian ngủ (phút) | 120 | *(điền từ SPSS)* | *(điền từ SPSS)* | $= S / \sqrt{120}$ |

**One-Sample Test – Ý a (`Test Value = 420`)**

| Biến | t | df | One-Sided p | Two-Sided p (`Sig. 2-tailed`) | Mean Difference ($\bar{x} - 420$) | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| Thời gian ngủ | $t_a$ | 119 | $p_{a,1}$ | $p_{a,2}$ | $\bar{x} - 420$ | *(SPSS)* | *(SPSS)* |

**One-Sample Test – Ý b (`Test Value = 400`)**

| Biến | t | df | One-Sided p | Two-Sided p (`Sig. 2-tailed`) | Mean Difference ($\bar{x} - 400$) | 95% CI Lower | 95% CI Upper |
|---|---:|---:|---:|---:|---:|---:|---:|
| Thời gian ngủ | $t_b$ | 119 | $p_{b,1}$ | $p_{b,2}$ | $\bar{x} - 400$ | *(SPSS)* | *(SPSS)* |

---

## 4. Khung phân tích & quy tắc kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Kiểm định trung bình ít hơn $420$ phút (1 phía trái)
1. **Giả thuyết:**
   - $H_0: \mu = 420$ (thời gian ngủ trung bình bằng $420$ phút).
   - $H_1: \mu < 420$ (thời gian ngủ trung bình ít hơn $420$ phút).
2. **Kiểm tra chiều và tính $p$-value 1 phía:**
   - Nếu $t_a < 0$ (đúng chiều $H_1$): lấy $p_{\text{1-tailed}} = \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2}$ (hoặc đọc trực tiếp `One-Sided p` trên SPSS 27+).
   - Nếu $t_a \ge 0$ (ngược chiều $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2} \ge 0{,}5$.
3. **Quyết định & Kết luận:**
   - Nếu $t_a < 0$ **và** $p_{\text{1-tailed}} < 0{,}05$ → **Bác bỏ $H_0$**: có cơ sở kết luận sinh viên ngủ trung bình ít hơn $7$ giờ/đêm (ý kiến **đáng tin**).
   - Ngược lại → **Chưa đủ cơ sở bác bỏ $H_0$**: ý kiến **chưa đủ cơ sở tin cậy**.

### Ý b – Kiểm định trung bình nhiều hơn $400$ phút (1 phía phải)
1. **Giả thuyết:**
   - $H_0: \mu = 400$ (thời gian ngủ trung bình bằng $400$ phút).
   - $H_1: \mu > 400$ (thời gian ngủ trung bình nhiều hơn $400$ phút).
2. **Kiểm tra chiều và tính $p$-value 1 phía:**
   - Nếu $t_b > 0$ (đúng chiều $H_1$): lấy $p_{\text{1-tailed}} = \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2}$ (hoặc đọc `One-Sided p` trên SPSS 27+).
   - Nếu $t_b \le 0$ (ngược chiều $H_1$): $p_{\text{1-tailed}} = 1 - \frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2} \ge 0{,}5$.
3. **Quyết định & Kết luận:**
   - Nếu $t_b > 0$ **và** $p_{\text{1-tailed}} < 0{,}05$ → **Bác bỏ $H_0$**: có cơ sở kết luận sinh viên ngủ trung bình nhiều hơn $400$ phút/đêm (ý kiến **đáng tin**).
   - Ngược lại → **Chưa đủ cơ sở bác bỏ $H_0$**: ý kiến **chưa đủ cơ sở tin cậy**.

> [!TIP]
> Có thể kiểm tra nhanh bằng giá trị tới hạn một phía: với $\mathrm{df} = 119$ và $\alpha = 0{,}05$, $t_{0{,}05;\,119} \approx 1{,}658$. Do đó: ý a bác bỏ $H_0$ khi $t_a < -1{,}658$; ý b bác bỏ $H_0$ khi $t_b > +1{,}658$.

Related: [One-Sample T Test](../../dang-bai/db-02-one-sample-t-test.md) · [Quy trình 4 bước](../../tong-quan/tq-quy-trinh-kiem-dinh-4-buoc.md)
