---
title: "Bài thực hành 10 – Kiểm định tỉ lệ tổng thể (Binomial Test – Sinh viên)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, binomial, ti-le]
---

# Bài thực hành 10 – Kiểm định cho tỉ lệ của tổng thể (khảo sát sinh viên)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD5-Ti le gioi New.sav`](../../Bộ%20dữ%20liệu/VD5-Ti%20le%20gioi%20New.sav) ($N = 490$ sinh viên)
- **Biến sử dụng:**
  - `GIOITINH`: `1 = Nam`, `2 = Nu` *(dòng đầu tiên trong tệp mang giá trị `1 = Nam`)*
  - `Diemdgtdien` (*Điểm đánh giá toàn diện về dịch vụ*) và biến nhị phân đã mã hóa sẵn `HL` (*Hài lòng*: `1 = Diemdgtdien > 3`, `0 = Diemdgtdien <= 3`; dòng đầu tiên mang giá trị `1`)
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy kiểm định về đánh giá rằng tỉ lệ sinh viên nam chiếm $30\%$.
  - **b.** Những sinh viên hài lòng với chất lượng dịch vụ sẽ có điểm đánh giá lớn hơn $3$. Hãy đánh giá về nhận định cho rằng tỉ lệ sinh viên hài lòng với chất lượng dịch vụ lớn hơn $40\%$.

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD5-Ti le gioi New.sav`.

### Bước 2: Kiểm định tỉ lệ sinh viên nam bằng $30\%$ (ý a)
1. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → Binomial...**
2. Đưa biến `GIOITINH` vào ô **Test Variable List**.
3. Ở khung **Define Dichotomy**, giữ mặc định **Get from data** *(do biến đã có đúng 2 giá trị `1 = Nam` và `2 = Nu`; dòng đầu tiên là `Nam` nên `Group 1 = Nam`)*.
4. Ở ô **Test Proportion**, nhập **`0.30`**.
5. Nhấn **OK**.

> [!IMPORTANT]
> Trong `Binomial Test`, giá trị **Test Proportion** luôn được SPSS áp dụng cho **Group 1** (là giá trị xuất hiện ở dòng đầu tiên của biến khi chọn *Get from data*, hoặc nhóm $\le$ Cut point khi chọn *Cut point*). Luôn kiểm tra cột **Category** ở hàng Group 1 trên bảng kết quả!

### Bước 3: Kiểm định tỉ lệ sinh viên hài lòng lớn hơn $40\%$ (ý b)
Có **2 cách** thao tác đều cho cùng kết quả:

- **Cách 1 (Dùng `Cut point` trực tiếp trên `Diemdgtdien` – không cần tạo biến mới):**
  1. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → Binomial...**
  2. Đưa biến `Diemdgtdien` vào **Test Variable List**.
  3. Ở khung **Define Dichotomy**, chọn **Cut point** và nhập **`3`**.
     - *Lưu ý:* SPSS chia **Group 1 là `<= 3`** (không hài lòng) và **Group 2 là `> 3`** (hài lòng).
     - Vì tỉ lệ hài lòng giả định là $40\%$ nên tỉ lệ **Group 1 (`<= 3`)** giả định là $1 - 0{,}40 = \mathbf{0{,}60}$.
  4. Nhập **Test Proportion = `0.60`**.
  5. Nhấn **OK**.

- **Cách 2 (Dùng biến nhị phân `HL` có sẵn hoặc tự tạo bằng `Recode`):**
  1. *(Nếu tự tạo từ đầu)* Vào **Transform → Recode into Different Variables...** → chọn `Diemdgtdien`, đặt Output Variable Name là `HaiLong` → nhấn **Old and New Values...**:
     - `Range, value through HIGHEST`: nhập `3.0001` (hoặc dùng `Range, LOWEST through value: 3` → New Value `0`, và `All other values` → New Value `1`) → **Continue** → **OK**.
  2. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → Binomial...**
  3. Đưa biến `HL` (đã có sẵn trong tệp, khớp $100\%$ với `Diemdgtdien > 3`, dòng đầu tiên = `1`) vào **Test Variable List**.
  4. Chọn **Get from data**, nhập **Test Proportion = `0.40`**.
  5. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

### Ý a – Tỉ lệ sinh viên nam (`Test Proportion = 0.30`)

**Binomial Test**

| | | Category | N | Observed Prop. | Test Prop. | Exact Sig. (1-tailed) |
|---|---|---|---:|---:|---:|---:|
| Giới tính | Group 1 | Nam | 180 | .37 | .30 | **.001**$^a$ |
| | Group 2 | Nu | 310 | .63 | | |
| | Total | | 490 | 1.00 | | |

*a. Alternative hypothesis states that the proportion of cases in the first group > .30.*  
*(Giá trị chính xác: $\hat{p} = 180/490 = 0{,}3673$; `Exact Sig. (1-tailed)` $= 0{,}000815$; quy đổi 2 phía: $p_{\text{2-tailed}} \approx 0{,}00134$.)*

### Ý b – Tỉ lệ sinh viên hài lòng với dịch vụ (`Diemdgtdien > 3`)

**Binomial Test (theo Cách 2 – dùng biến `HL`, `Test Proportion = 0.40`)**

| | | Category | N | Observed Prop. | Test Prop. | Exact Sig. (1-tailed) |
|---|---|---|---:|---:|---:|---:|
| Hài lòng (`HL`) | Group 1 | 1 (Hài lòng) | 224 | .46 | .40 | **.006**$^a$ |
| | Group 2 | 0 (Chưa hài lòng) | 266 | .54 | | |
| | Total | | 490 | 1.00 | | |

*a. Alternative hypothesis states that the proportion of cases in the first group > .40.*

**Binomial Test (theo Cách 1 – dùng `Diemdgtdien` với `Cut point = 3`, `Test Proportion = 0.60`)**

| | | Category | N | Observed Prop. | Test Prop. | Exact Sig. (1-tailed) |
|---|---|---|---:|---:|---:|---:|
| Điểm đánh giá toàn diện | Group 1 | <= 3 | 266 | .54 | .60 | **.006**$^a$ |
| | Group 2 | > 3 | 224 | .46 | | |
| | Total | | 490 | 1.00 | | |

*a. Alternative hypothesis states that the proportion of cases in the first group < .60 (tương đương tỉ lệ nhóm `> 3` lớn hơn $0{,}40$).*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Ý a – Tỉ lệ sinh viên nam chiếm $30\%$ (kiểm định 2 phía)
1. **Giả thuyết:**
   - $H_0: p = 0{,}30$ (tỉ lệ sinh viên nam bằng $30\%$).
   - $H_1: p \neq 0{,}30$ (tỉ lệ sinh viên nam khác $30\%$).
2. **Đọc kết quả & so sánh:**
   - Tỉ lệ mẫu $\hat{p} = \frac{180}{490} \approx 36{,}73\%$.
   - SPSS in `Exact Sig. (1-tailed) = 0,001` (chính xác $0{,}000815$). Vì đây là kiểm định 2 phía, so sánh với $\alpha/2 = 0{,}025$ (hoặc nhân đôi: $p_{\text{2-tailed}} \approx 0{,}002 < 0{,}05$).
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **đánh giá tỉ lệ sinh viên nam chiếm $30\%$ là không đúng** (tỉ lệ thực tế cao hơn $30\%$, trong mẫu là $36{,}7\%$).

### Ý b – Tỉ lệ sinh viên hài lòng lớn hơn $40\%$ (kiểm định 1 phía phải)
1. **Giả thuyết:**
   - $H_0: p = 0{,}40$ (hoặc $p \le 0{,}40$).
   - $H_1: p > 0{,}40$ (tỉ lệ sinh viên hài lòng lớn hơn $40\%$).
2. **Đọc kết quả & kiểm tra chiều:**
   - Tỉ lệ hài lòng trong mẫu: $\hat{p} = \frac{224}{490} \approx 45{,}71\% > 40\%$ (**đúng chiều $H_1$**, khớp chú thích *(a)*).
   - `Exact Sig. (1-tailed)` $= 0{,}006 < 0{,}05$.
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **nhận định tỉ lệ sinh viên hài lòng với chất lượng dịch vụ lớn hơn $40\%$ là có cơ sở**.

Related: [Binomial Test](../../Dạng%20bài/Dạng%2010%20-%20Kiểm%20định%20tỉ%20lệ%20Binomial%20Test.md) · [Observed / Test Prop.](../../Chỉ%20số/14%20-%20Binomial%20-%20Observed%20và%20Test%20Prop.md) · [Quy trình 4 bước](../../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md)
