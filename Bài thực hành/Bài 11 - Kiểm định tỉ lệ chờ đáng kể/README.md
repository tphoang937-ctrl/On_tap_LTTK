---
title: "Bài thực hành 11 – Kiểm định tỉ lệ tổng thể (Binomial Test – Chờ đáng kể ≥ 60 giây)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, binomial, ti-le]
---

# Bài thực hành 11 – Kiểm định tỉ lệ khách hàng chờ đáng kể (Binomial Test)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD1.Thoi gian cho.sav`](../../Bộ%20dữ%20liệu/VD1.Thoi%20gian%20cho.sav) ($N = 100$)
- **Biến sử dụng:** `Thoigiancho` (*Thời gian chờ*, đơn vị: giây; các giá trị rời rạc `0, 10, 20, ..., 90`)
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Những khách hàng phải chờ một cách đáng kể nếu thời gian chờ của họ **từ một phút trở lên ($\ge 60$ giây)**. Vậy tỉ lệ khách hàng phải chờ một cách đáng kể của siêu thị có **trên $25\%$** hay không?

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD1.Thoi gian cho.sav`.

> [!WARNING]
> **Bẫy rất dễ mắc với `Cut point` trong SPSS:** Khi nhập `Cut point = c`, SPSS chia **Group 1 là $\le c$** và **Group 2 là $> c$**.
> - Nếu nhập nhầm `Cut point = 60`, các khách hàng chờ đúng $60$ giây ($10$ người) bị xếp vào Group 1 (`<= 60`), làm sai hoàn toàn yêu cầu *"từ 1 phút trở lên ($\ge 60$ giây)"*!
> - Do đó cần dùng **Cách 1 (Recode biến mới)** hoặc **Cách 2 (đặt `Cut point = 59` / `50`)**.

### Bước 2: Chạy Binomial Test

- **Cách 1 (Khuyên dùng – `Recode into Different Variables` rồi chạy `Binomial`):**
  1. Vào **Transform → Recode into Different Variables...**
  2. Đưa `Thoigiancho` vào ô **Numeric Variable → Output Variable**.
  3. Ở mục **Output Variable**, đặt Name = `ChoDK`, Label = `Chờ đáng kể (>=60s)` → nhấn **Change**.
  4. Nhấn **Old and New Values...**:
     - Chọn **Range, value through HIGHEST**: nhập **`60`** → New Value = **`1`** → nhấn **Add**.
     - Chọn **All other values** → New Value = **`0`** → nhấn **Add**.
     - Nhấn **Continue** → **OK**.
  5. *(Tùy chọn)* Vào **Variable View**, gán Value Labels cho `ChoDK`: `0 = Không chờ đáng kể`, `1 = Chờ đáng kể`.
  6. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → Binomial...**
  7. Đưa `ChoDK` vào **Test Variable List**, chọn **Get from data**.
  8. Kiểm tra giá trị dòng đầu tiên của `ChoDK`:
     - Trong tệp này dòng đầu có `Thoigiancho = 0` nên dòng đầu của `ChoDK` là **`0`** → Group 1 là `Không chờ đáng kể` → nhập **Test Proportion = `0.75`** ($1 - 0{,}25$).
     - *(Hoặc nếu sắp xếp để dòng đầu là `1` thì nhập **Test Proportion = `0.25`**.)*
  9. Nhấn **OK**.

- **Cách 2 (Nhanh – dùng trực tiếp `Cut point = 59` trên `Thoigiancho`):**
  1. Vào **Analyze → Nonparametric Tests → Legacy Dialogs → Binomial...**
  2. Đưa `Thoigiancho` vào **Test Variable List**.
  3. Ở khung **Define Dichotomy**, chọn **Cut point** và nhập **`59`** *(hoặc `50`, vì dữ liệu là bội số của $10$)*.
     - Group 1 là `<= 59` (chờ dưới 1 phút, giả thuyết $p_1 = 1 - 0{,}25 = 0{,}75$).
     - Group 2 là `> 59` (tức $\ge 60$ giây – chờ đáng kể, giả thuyết $p_2 = 0{,}25$).
  4. Nhập **Test Proportion = `0.75`**.
  5. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Binomial Test (theo Cách 2 – `Cut point = 59`, `Test Proportion = 0.75`)**

| | | Category | N | Observed Prop. | Test Prop. | Exact Sig. (1-tailed) |
|---|---|---|---:|---:|---:|---:|
| Thời gian chờ | Group 1 | <= 59 | 70 | .70 | .75 | **.150**$^a$ |
| | Group 2 | > 59 | 30 | .30 | | |
| | Total | | 100 | 1.00 | | |

*a. Alternative hypothesis states that the proportion of cases in the first group < .75 (tương đương tỉ lệ nhóm `> 59`, tức $\ge 60$ giây, lớn hơn $0{,}25$).*

*(Nếu chạy theo Cách 1 với Group 1 = `Chờ đáng kể (>=60s)` và `Test Prop. = 0.25`, bảng hiển thị Group 1: $N = 30$, `Observed Prop. = .30`, `Test Prop. = .25`, `Exact Sig. (1-tailed) = .150` — hoàn toàn đồng nhất.)*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

1. **Giả thuyết (kiểm định 1 phía phải):**
   - Gọi $p$ là tỉ lệ khách hàng phải chờ đáng kể ($\ge 60$ giây).
   - $H_0: p = 0{,}25$ (hoặc $p \le 0{,}25$).
   - $H_1: p > 0{,}25$ (tỉ lệ khách hàng chờ đáng kể trên $25\%$).
2. **Đọc kết quả & kiểm tra chiều:**
   - Trong mẫu $N = 100$ khách hàng, có $30$ khách chờ từ $60$ giây trở lên ($60$: $10$; $70$: $8$; $80$: $7$; $90$: $5$).
   - Tỉ lệ mẫu $\hat{p} = \frac{30}{100} = 0{,}30 > 0{,}25$ (đúng chiều $H_1$).
   - `Exact Sig. (1-tailed)` $= 0{,}150 > 0{,}05$.
3. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **chưa đủ bằng chứng thống kê để kết luận tỉ lệ khách hàng phải chờ đáng kể của siêu thị lớn hơn $25\%$** (mặc dù tỉ lệ quan sát trong mẫu là $30\%$, chênh lệch này chưa có ý nghĩa thống kê).

Related: [Binomial Test](../../Dạng%20bài/Dạng%2010%20-%20Kiểm%20định%20tỉ%20lệ%20Binomial%20Test.md) · [Observed / Test Prop.](../../Chỉ%20số/14%20-%20Binomial%20-%20Observed%20và%20Test%20Prop.md) · [Bài 12 (So sánh hai tỉ lệ)](../Bài%2012%20-%20So%20sánh%20hai%20tỉ%20lệ/README.md)
