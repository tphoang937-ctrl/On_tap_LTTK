---
title: "Bài học điền vào chỗ trống – Đề thi 01 (HK1 2024–2025)"
date: 2026-12-03
tags: [lttk, de-thi, bai-tap, dien-cho-trong]
---

# Bài học điền vào chỗ trống – Đề thi 01 (HK1 2024–2025)

Luyện tập trình bày trọn vẹn 4 câu tự luận dựa trên số liệu gốc của [Đề thi 01](Đề%2001%20-%20Đề%20gốc.pdf) (học phần Lý thuyết thống kê `858006`, thời gian 90 phút, $\alpha = 0{,}05$). Bạn tự điền các ô `[1]`, `[2]`… rồi mở phần **Đáp án chi tiết** ở cuối mỗi câu để đối chiếu.

> [!NOTE]
> **Kết quả kiểm tra thông tin so với `de-01.pdf`:** Toàn bộ số liệu đầu vào trong cả 4 câu (cỡ mẫu, trung bình, độ lệch chuẩn, sai số chuẩn, giá trị $t$, $\mathrm{df}$, $\mathrm{Sig.}$, khoảng tin cậy $95\%$, tần số quan sát/kỳ vọng, $\chi^2 = 42{,}662$, Likelihood Ratio $= 42{,}168$, Linear-by-Linear $= 21{,}171$, $\min E = 5{,}54$) đều **khớp 100%** với đề thi gốc.

---

## Câu 1 (2,0 điểm) – Binomial Test

### a. Giải thích thông tin từ Bảng 1.1

- **Cỡ mẫu (Total N):** Khảo sát ngẫu nhiên tổng cộng `[1]` ________ sinh viên năm thứ nhất.
- **Phân tổ theo biến Sinh viên năm thứ nhất:**
  - **Nhóm 1 (Có Laptop):** Có `[2]` ________ sinh viên, chiếm tỉ lệ quan sát thực tế (`Observed Prop.`) là `[3]` ________ (tương đương `[4]` ________%).
  - **Nhóm 2 (Chưa có Laptop):** Có `[5]` ________ sinh viên, chiếm tỉ lệ quan sát thực tế là `[6]` ________ (tương đương `[7]` ________%).
- **Tỉ lệ kiểm định (`Test Prop.`):** Tỉ lệ chuẩn mang đi kiểm định cho nhóm 1 là `[8]` ________ (tức `[9]` ________%).
- **Giá trị ý nghĩa (`Exact Sig. (1-tailed)`):** Bằng `[10]` ________, là giá trị $p$-value của kiểm định `[11]` ________ (1 phía / 2 phía) ứng với giả thuyết đối tại chú thích `a`: tỉ lệ sinh viên ở nhóm thứ nhất (Có Laptop) `[12]` ________.

### b. Đánh giá nhận định ở mức ý nghĩa 5%

- **Đặt giả thuyết:** Gọi $p$ là tỉ lệ sinh viên năm thứ nhất có Laptop trong tổng thể:
  - $H_0$: `[13]` ________
  - $H_1$: `[14]` ________
- **Xử lý $p$-value:** Vì bảng đã trả sẵn `Exact Sig. (1-tailed)` kèm chú thích `a` cùng chiều với $H_1$, nên lấy trực tiếp $p\text{-value} =$ `[15]` ________.
- **So sánh & Kết luận:** Do $p\text{-value}$ `[16]` ________ $\alpha = 0{,}05$, ta `[17]` ________ giả thuyết $H_0$. Vậy với mức ý nghĩa 5%, nhận định tỉ lệ sinh viên năm thứ nhất có Laptop nhỏ hơn 70% là `[18]` ________.

<details>
<summary><strong>Xem đáp án Câu 1</strong></summary>

- `[1]` `400`
- `[2]` `260` · `[3]` `0,65` (`.65`) · `[4]` `65`
- `[5]` `140` · `[6]` `0,35` (`.35`) · `[7]` `35`
- `[8]` `0,7` (`.7`) · `[9]` `70`
- `[10]` `0,018` (`.018`) · `[11]` `1 phía` · `[12]` `nhỏ hơn 0,7 (nhỏ hơn 70%)`
- `[13]` $p = 0{,}7$ (hoặc $p \ge 0{,}7$)
- `[14]` $p < 0{,}7$
- `[15]` `0,018`
- `[16]` `<` ($0{,}018 < 0{,}05$) · `[17]` `bác bỏ` · `[18]` `có cơ sở`

</details>

---

## Câu 2 (3,0 điểm) – One-Sample T Test

### a. Giải thích thông tin từ Bảng 2.1 và Bảng 2.2

- **Bảng 2.1 (`One-Sample Statistics`)** – thống kê mô tả thời gian chờ tính tiền (đơn vị: giây):
  - **Cỡ mẫu (`N`):** `[1]` ________ lượt khách hàng.
  - **Trung bình mẫu (`Mean`):** `[2]` ________ giây.
  - **Độ lệch chuẩn mẫu (`Std. Deviation`):** `[3]` ________ giây, phản ánh `[4]` ________.
  - **Sai số chuẩn của trung bình (`Std. Error Mean`):** `[5]` ________ giây, phản ánh `[6]` ________.
- **Bảng 2.2 (`One-Sample Test`)** – kết quả kiểm định với `Test Value = 40` giây:
  - **`Mean Difference = 4,500` giây:** Là `[7]` ________.
  - **Giá trị thống kê kiểm định** $t = 2{,}001$ với bậc tự do $\mathrm{df} =$ `[8]` ________.
  - **`Sig. (2-tailed) = 0,048`:** Là `[9]` ________.
  - **`95% Confidence Interval of the Difference`** là $($ `[10]` ________ $;$ `[11]` ________ $)$: Với độ tin cậy 95%, `[12]` ________ (suy ra thời gian chờ trung bình tổng thể ước lượng nằm trong khoảng từ `[13]` ________ đến `[14]` ________ giây).

### b. Chỉ ra nguồn gốc các số liệu đủ thông tin để tính toán

- **`Std. Error Mean = 2,249` (Bảng 2.1):** Công thức $\mathrm{SE} =$ `[15]` ________ $\rightarrow$ Thay số: `[16]` ________.
- **`Mean Difference = 4,500` (Bảng 2.2):** Công thức `[17]` ________ $\rightarrow$ Thay số: `[18]` ________.
- **Bậc tự do $\mathrm{df} = 99$ (Bảng 2.2):** Công thức `[19]` ________ $\rightarrow$ Thay số: `[20]` ________.
- **Giá trị kiểm định $t = 2{,}001$ (Bảng 2.2):** Công thức $t =$ `[21]` ________ $\rightarrow$ Thay số: `[22]` ________.

### c. Đánh giá độ tin cậy báo cáo của quản lý (mức ý nghĩa 5%)

- **Đặt giả thuyết:** Gọi $\mu$ là thời gian chờ trung bình thực tế của một lượt khách hàng tại siêu thị:
  - $H_0$: `[23]` ________
  - $H_1$: `[24]` ________ (kiểm định `[25]` ________ phía)
- **So sánh & Kiểm tra chéo:**
  - Từ Bảng 2.2, `Sig. (2-tailed) = 0,048` `[26]` ________ $\alpha = 0{,}05$.
  - Khoảng tin cậy 95% của hiệu số là $(0{,}04;\; 8{,}96)$ `[27]` ________ (chứa / không chứa) giá trị $0$.
- **Kết luận:** `[28]` ________ giả thuyết $H_0$. Với mức ý nghĩa 5%, báo cáo thời gian chờ trung bình là 40 giây `[29]` ________ (thực tế thời gian chờ trung bình có xu hướng `[30]` ________ 40 giây).

<details>
<summary><strong>Xem đáp án Câu 2</strong></summary>

- `[1]` `100` · `[2]` `44,50` · `[3]` `22,490`
- `[4]` `mức độ phân tán của thời gian chờ quanh giá trị trung bình mẫu`
- `[5]` `2,249`
- `[6]` `độ chính xác (sai số chuẩn) khi dùng trung bình mẫu để ước lượng trung bình tổng thể`
- `[7]` `chênh lệch giữa trung bình mẫu và giá trị kiểm định (44,50 − 40 = 4,500 giây)`
- `[8]` `99`
- `[9]` `mức ý nghĩa quan sát (p-value) của kiểm định 2 phía`
- `[10]` `0,04` · `[11]` `8,96`
- `[12]` `chênh lệch giữa thời gian chờ trung bình tổng thể và 40 giây (μ − 40) nằm trong khoảng từ 0,04 đến 8,96 giây`
- `[13]` `40,04` · `[14]` `48,96` *(lấy $40 + 0{,}04$ và $40 + 8{,}96$)*
- `[15]` $\frac{S}{\sqrt{n}}$ · `[16]` $\frac{22{,}490}{\sqrt{100}} = 2{,}249$
- `[17]` $\mathrm{MD} = \bar{x} - \mu_0$ · `[18]` $44{,}50 - 40 = 4{,}500$
- `[19]` $\mathrm{df} = n - 1$ · `[20]` $100 - 1 = 99$
- `[21]` $\frac{\mathrm{MD}}{\mathrm{SE}}$ · `[22]` $\frac{4{,}500}{2{,}249} \approx 2{,}001$ *(ngoài ra $\mathrm{CI} = 4{,}500 \pm 1{,}984 \times 2{,}249 \approx (0{,}04;\; 8{,}96)$)*
- `[23]` $\mu = 40$ · `[24]` $\mu \neq 40$ · `[25]` `2`
- `[26]` `<` ($0{,}048 < 0{,}05$) · `[27]` `không chứa`
- `[28]` `Bác bỏ` · `[29]` `không đáng tin` · `[30]` `lớn hơn (dài hơn)`

</details>

---

## Câu 3 (2,0 điểm) – Paired-Samples T Test

### a. Giải thích thông tin và nguồn gốc các số liệu đủ thông tin

- **Bảng 3.1 (`Paired Samples Statistics`)** – thống kê điểm hài lòng (thang 1–10) trước và sau cải tiến:
  - **Cỡ mẫu ghép cặp (`N`):** `[1]` ________ khách hàng đánh giá ở cả hai thời điểm.
  - **Điểm trung bình (`Mean`) và độ lệch chuẩn (`Std. Deviation`):** Trước cải tiến lần lượt là `[2]` ________ và `[3]` ________; sau cải tiến là `[4]` ________ và `[5]` ________.
  - **Sai số chuẩn (`Std. Error Mean`)** tính theo công thức $\mathrm{SE} =$ `[6]` ________:
    - Trước cải tiến: `[7]` ________ $= 0{,}166$.
    - Sau cải tiến: `[8]` ________ $\approx 0{,}220$.
- **Bảng 3.2 (`Paired Samples Test`)** – phân tích biến hiệu số $D =$ `[9]` ________:
  - **`Mean` ($\bar{d} = -1{,}00$):** Là trung bình chênh lệch điểm hài lòng, tính theo công thức `[10]` ________ $\rightarrow$ Thay số: `[11]` ________.
  - **`Std. Deviation` ($s_d = 1{,}242$):** Phản ánh `[12]` ________.
  - **`Std. Error Mean` ($\mathrm{SE}_d = 0{,}207$):** Công thức và thay số `[13]` ________.
  - **`95% Confidence Interval of the Difference`** là $(-1{,}420;\; -0{,}580)$: Ý nghĩa `[14]` ________.
  - **Bậc tự do $\mathrm{df} = 35$:** Công thức và thay số `[15]` ________.
  - **Giá trị kiểm định $t = -4{,}83$:** Công thức và thay số `[16]` ________.
  - **`Sig. (2-tailed) = 0,000`:** Ý nghĩa `[17]` ________.

### b. Đánh giá hiệu quả cải tiến ở mức ý nghĩa 5%

- **Đặt giả thuyết:** Gọi $\mu_1, \mu_2$ là điểm hài lòng trung bình tổng thể trước và sau cải tiến, đặt $\mu_D = \mu_1 - \mu_2$. Đây là kiểm định `[18]` ________ phía:
  - $H_0$: `[19]` ________
  - $H_1$: `[20]` ________
- **Xử lý kiểm định 1 phía từ bảng 2 phía:**
  - Vì $t = -4{,}83 < 0$ (và $\bar{d} = -1{,}00 < 0$) nên `[21]` ________ với giả thuyết $H_1$.
  - Giá trị $p$-value 1 phía là: $p\text{-value} =$ `[22]` ________ $\approx 0{,}000$ ($< 0{,}001$).
- **Kết luận:** Vì $p\text{-value} < 0{,}05$, ta `[23]` ________ $H_0$. Với mức ý nghĩa 5%, việc cải tiến quy trình sản xuất `[24]` ________ mức độ hài lòng của khách hàng (mức tăng trung bình mẫu là `[25]` ________ điểm, ước lượng với độ tin cậy 95% mức tăng nằm trong khoảng `[26]` ________ đến `[27]` ________ điểm).

<details>
<summary><strong>Xem đáp án Câu 3</strong></summary>

- `[1]` `36` · `[2]` `7,25` · `[3]` `0,996` · `[4]` `8,25` · `[5]` `1,317`
- `[6]` $\frac{S}{\sqrt{n}}$ · `[7]` $\frac{0{,}996}{\sqrt{36}}$ · `[8]` $\frac{1{,}317}{\sqrt{36}}$
- `[9]` `Trước cải tiến − Sau cải tiến`
- `[10]` $\bar{d} = \bar{x}_{\text{trước}} - \bar{x}_{\text{sau}}$ · `[11]` $7{,}25 - 8{,}25 = -1{,}00$
- `[12]` `độ phân tán của các hiệu số điểm hài lòng (Trước − Sau) giữa các cặp quan sát`
- `[13]` $\mathrm{SE}_d = \frac{s_d}{\sqrt{n}} = \frac{1{,}242}{\sqrt{36}} = 0{,}207$
- `[14]` `với độ tin cậy 95%, chênh lệch trung bình tổng thể (μ_trước − μ_sau) nằm trong khoảng từ −1,420 đến −0,580 điểm`
- `[15]` $\mathrm{df} = n - 1 = 36 - 1 = 35$
- `[16]` $t = \frac{\bar{d}}{\mathrm{SE}_d} = \frac{-1{,}00}{0{,}207} \approx -4{,}83$
- `[17]` `p-value của kiểm định 2 phía nhỏ hơn 0,001`
- `[18]` `1` · `[19]` $\mu_D = 0$ (hay $\mu_1 = \mu_2$) · `[20]` $\mu_D < 0$ (hay $\mu_2 > \mu_1$)
- `[21]` `cùng chiều` · `[22]` $\frac{\mathrm{Sig.\ (2\text{-}tailed)}}{2}$
- `[23]` `bác bỏ` · `[24]` `có làm tăng` · `[25]` `1,00` · `[26]` `0,580` · `[27]` `1,420`

</details>

---

## Câu 4 (3,0 điểm) – Crosstabs / Chi-Square

### a. Giải thích thông tin của ba bảng kết quả

- **Bảng 4.1 (`Case Processing Summary`):** Tổng cộng có `[1]` ________ trường hợp khảo sát; trong đó số hợp lệ (`Valid`) là `[2]` ________ (chiếm `[3]` ________%) và số thiếu dữ liệu (`Missing`) là `[4]` ________ (chiếm `[5]` ________%).
- **Bảng 4.2 (`Crosstabulation`):** Bảng chéo mô tả phân bố đồng thời của hai biến định tính `[6]` ________ (`[7]` ________ mức độ) và `[8]` ________ (`[9]` ________ mức độ):
  - **`Count` ($O_{ij}$):** Cho biết `[10]` ________.
  - **`Expected Count` ($E_{ij}$):** Cho biết `[11]` ________.
  - **Phân bố biên:** Theo mức hút thuốc gồm `[12]` ________ không hút, `[13]` ________ hút ít, `[14]` ________ hút thường xuyên; theo huyết áp gồm `[15]` ________ huyết áp thấp, `[16]` ________ bình thường, `[17]` ________ cao huyết áp.
- **Bảng 4.3 (`Chi-Square Tests`):** Kiểm định tính độc lập trên $N = 200$ trường hợp hợp lệ:
  - **`Pearson Chi-Square = 42,662, df = 4, Sig. = 0,000`:** `[18]` ________.
  - **`Likelihood Ratio = 42,168` và `Linear-by-Linear Association = 21,171`:** Lần lượt là kiểm định `[19]` ________ và `[20]` ________.
  - **Chú thích `a`:** Có `[21]` ________ ô có tần số kỳ vọng nhỏ hơn 5 và tần số kỳ vọng nhỏ nhất là `[22]` ________, dùng để `[23]` ________.

### b. Chỉ ra nguồn gốc các số liệu đủ thông tin để tính toán

- **Bảng 4.1:**
  - `Total N = 200`: `[24]` ________.
  - `Valid Percent = 100,0%`: `[25]` ________.
  - `Missing Percent = 0,0%`: `[26]` ________.
  - `Total Percent = 100,0%`: `[27]` ________.
- **Bảng 4.2:**
  - Tổng hàng ($R_i$: $115, 44, 41$) và Tổng cột ($C_j$: $27, 108, 65$): `[28]` ________.
  - Tổng cỡ mẫu ($N = 200$): `[29]` ________.
  - Tần số kỳ vọng `Expected Count` ($E_{ij}$): Công thức tổng quát $E_{ij} =$ `[30]` ________.
    - Tính mẫu ô *(Không hút thuốc – Cao huyết áp)*: `[31]` ________ $\approx 37{,}4$.
    - Tính mẫu ô *(Hút thường xuyên – Huyết áp thấp)*: `[32]` ________ $\approx 5{,}5$.
  - Tổng hàng/cột của `Expected Count`: `[33]` ________.
- **Bảng 4.3:**
  - `Pearson Chi-Square` ($\chi^2 = 42{,}662$): Công thức `[34]` ________.
  - `Likelihood Ratio` ($G^2 = 42{,}168$): Công thức `[35]` ________.
  - Bậc tự do $\mathrm{df} = 4$: Công thức `[36]` ________ $\rightarrow$ Thay số: `[37]` ________.
  - `N of Valid Cases = 200`: Lấy từ `[38]` ________.
  - Ghi chú `a`: `0 cells (0.0%)` suy ra từ `[39]` ________; `5.54` là giá trị chưa làm tròn của ô `[40]` ________ ($=$ `[41]` ________).

### c. Kiểm định ảnh hưởng ở mức ý nghĩa 5% & phân tích xu hướng

- **Bước 1 – Đặt giả thuyết:**
  - $H_0$: `[42]` ________
  - $H_1$: `[43]` ________
- **Bước 2 – Kiểm tra điều kiện áp dụng Pearson Chi-Square:**
  - Theo chú thích `a` Bảng 4.3: tỷ lệ ô có $E_{ij} < 5$ là `[44]` ________ (nhỏ hơn ngưỡng `[45]` ________%) và `min expected count = 5,54` `[46]` ________ $1$ $\rightarrow$ `[47]` ________.
- **Bước 3 – Kết luận kiểm định:**
  - `Pearson Chi-Square = 42,662, df = 4, Sig. = 0,000` `[48]` ________ $\alpha = 0{,}05$ $\rightarrow$ `[49]` ________ $H_0$. Vậy ở mức ý nghĩa 5%, hút thuốc lá `[50]` ________ đến huyết áp.
- **Bước 4 – Đánh giá chi tiết xu hướng từ Bảng 4.2:**
  - **So sánh `Count` và `Expected Count`:**
    - Nhóm *Không hút thuốc*: huyết áp bình thường thực tế (`[51]` ________) `[52]` ________ hơn kỳ vọng ($62{,}1$); cao huyết áp thực tế (`[53]` ________) `[54]` ________ hơn kỳ vọng ($37{,}4$).
    - Nhóm *Hút thường xuyên*: cao huyết áp thực tế (`[55]` ________) gấp hơn `[56]` ________ lần kỳ vọng ($13{,}3$); huyết áp bình thường thực tế (`[57]` ________) giảm mạnh so với kỳ vọng ($22{,}1$).
  - **Tỷ lệ phần trăm theo hàng (`% within Hút thuốc lá`):**
    - *Cao huyết áp*: Không hút `[58]` ________% $\rightarrow$ Hút ít `[59]` ________% $\rightarrow$ Hút thường xuyên `[60]` ________%.
    - *Huyết áp bình thường*: Không hút `[61]` ________% $\rightarrow$ Hút ít `[62]` ________% $\rightarrow$ Hút thường xuyên `[63]` ________%.
  - **Kết luận xu hướng:** `[64]` ________

<details>
<summary><strong>Xem đáp án Câu 4</strong></summary>

- `[1]` `200` · `[2]` `200` · `[3]` `100,0` · `[4]` `0` · `[5]` `0,0`
- `[6]` `Hút thuốc lá` · `[7]` `3` · `[8]` `Huyết áp` · `[9]` `3`
- `[10]` `tần số quan sát thực tế tại ô (i, j)`
- `[11]` `tần số kỳ vọng tại ô (i, j) nếu hai biến độc lập nhau`
- `[12]` `115` · `[13]` `44` · `[14]` `41` · `[15]` `27` · `[16]` `108` · `[17]` `65`
- `[18]` `thống kê Chi-Square Pearson, bậc tự do và p-value kiểm định tính độc lập (Sig. < 0,001)`
- `[19]` `tỉ số hợp lý (Likelihood Ratio)` · `[20]` `xu hướng tuyến tính theo thứ bậc (Linear-by-Linear)`
- `[21]` `0 (0,0%)` · `[22]` `5,54` · `[23]` `kiểm tra điều kiện áp dụng phép kiểm định Pearson Chi-Square`
- `[24]` $\text{Valid } N + \text{Missing } N = 200 + 0 = 200$
- `[25]` $\frac{200}{200} \times 100\% = 100{,}0\%$ · `[26]` $\frac{0}{200} \times 100\% = 0{,}0\%$ · `[27]` $\frac{200}{200} \times 100\% = 100{,}0\%$
- `[28]` `cộng các Count theo từng hàng / từng cột` *(ví dụ $15 + 80 + 20 = 115$; $15 + 8 + 4 = 27$)*
- `[29]` `cộng tất cả các tổng hàng (115 + 44 + 41 = 200) hoặc tổng cột (27 + 108 + 65 = 200)`
- `[30]` $\frac{\text{Tổng hàng } i \times \text{Tổng cột } j}{N}$
- `[31]` $\frac{115 \times 65}{200} = 37{,}375$ · `[32]` $\frac{41 \times 27}{200} = 5{,}535$
- `[33]` `bằng đúng tổng hàng/cột của Count tương ứng`
- `[34]` $\chi^2 = \sum \frac{(O_{ij} - E_{ij})^2}{E_{ij}}$
- `[35]` $G^2 = 2 \sum O_{ij} \ln\left(\frac{O_{ij}}{E_{ij}}\right)$
- `[36]` $\mathrm{df} = (r - 1)(c - 1)$ · `[37]` $(3 - 1)(3 - 1) = 4$
- `[38]` `Valid N trong Bảng 4.1 (200)`
- `[39]` `tất cả 9 ô trong Bảng 4.2 đều có Expected Count ≥ 5 (nhỏ nhất là 5,54)`
- `[40]` `Hút thường xuyên – Huyết áp thấp` · `[41]` $\frac{41 \times 27}{200} = 5{,}535 \approx 5{,}54$
- `[42]` `Việc hút thuốc lá và tình trạng huyết áp độc lập nhau (hút thuốc không ảnh hưởng đến huyết áp).`
- `[43]` `Việc hút thuốc lá và tình trạng huyết áp có mối liên hệ (hút thuốc có ảnh hưởng đến huyết áp).`
- `[44]` `0,0%` · `[45]` `20` · `[46]` `≥` (hoặc `>`) · `[47]` `thỏa mãn điều kiện áp dụng Pearson Chi-Square`
- `[48]` `<` ($\mathrm{Sig.} < 0{,}001 < 0{,}05$) · `[49]` `bác bỏ` · `[50]` `có ảnh hưởng`
- `[51]` `80` · `[52]` `lớn` · `[53]` `20` · `[54]` `nhỏ`
- `[55]` `29` · `[56]` `2,18` (hoặc `2,1` / `2`) · `[57]` `8`
- `[58]` `17,4` ($20/115$) · `[59]` `36,4` ($16/44$) · `[60]` `70,7` ($29/41$)
- `[61]` `69,6` ($80/115$) · `[62]` `45,5` ($20/44$) · `[63]` `19,5` ($8/41$)
- `[64]` `Mức độ hút thuốc lá càng tăng thì tỉ lệ bị cao huyết áp càng tăng mạnh (17,4% → 36,4% → 70,7%) và tỉ lệ huyết áp bình thường càng giảm (69,6% → 45,5% → 19,5%), phù hợp với Linear-by-Linear Association (Sig. < 0,001).`

</details>

---

Related: [Đề thi 01 – Tóm tắt và đáp án chính](Đề%2001%20-%20Giải%20chi%20tiết.md) · [Đề thi 01 gốc (PDF)](Đề%2001%20-%20Đề%20gốc.pdf) · [Quy trình 4 bước](../Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) · [Bảng công thức](../Tổng%20quan/04%20-%20Bảng%20công%20thức%20cho%20ý%20b.md)
