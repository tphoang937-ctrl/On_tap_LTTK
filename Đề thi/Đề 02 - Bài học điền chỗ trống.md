---
title: "Bài học điền vào chỗ trống – Đề thi 02 (HK1 2024–2025)"
date: 2026-12-04
tags: [lttk, de-thi, bai-tap, dien-cho-trong]
---

# Bài học điền vào chỗ trống – Đề thi 02 (HK1 2024–2025)

Luyện tập trình bày trọn vẹn 4 câu tự luận dựa trên số liệu gốc của [Đề thi 02](Đề%2002%20-%20Đề%20gốc.pdf) (học phần Lý thuyết thống kê `858006`, thời gian 90 phút, $\alpha = 0{,}05$). Tự điền các ô `[1]`, `[2]`… rồi mở phần **Xem đáp án** ở cuối mỗi câu để đối chiếu.

---

## Câu 1 (5,0 điểm) – Independent-Samples T Test

### a. Giải thích thông tin từ Bảng 1.1 và Bảng 1.2

- **Bảng 1.1 (`Group Statistics`)** – thống kê mô tả năng suất hai giống lúa A và B:
  - **Giống lúa A:** Cỡ mẫu $n_1 =$ `[1]` ________, năng suất trung bình $\bar{x}_1 =$ `[2]` ________, độ lệch chuẩn $S_1 =$ `[3]` ________, sai số chuẩn $\mathrm{SE}_1 =$ `[4]` ________.
  - **Giống lúa B:** Cỡ mẫu $n_2 =$ `[5]` ________, năng suất trung bình $\bar{x}_2 =$ `[6]` ________, độ lệch chuẩn $S_2 =$ `[7]` ________, sai số chuẩn $\mathrm{SE}_2 =$ `[8]` ________.
  - Nhận xét sơ bộ về độ biến động: Giống `[9]` ________ có năng suất ổn định hơn (độ lệch chuẩn nhỏ hơn).
- **Bảng 1.2 (`Independent Samples Test`):**
  - **Levene's Test for Equality of Variances:** $F =$ `[10]` ________, $\mathrm{Sig.} =$ `[11]` ________, dùng để `[12]` ________.
  - **Hàng `Equal variances assumed`:** $t =$ `[13]` ________, $\mathrm{df} =$ `[14]` ________, `Sig. (2-tailed)` $=$ `[15]` ________, `Mean Difference` $=$ `[16]` ________, `Std. Error Difference` $=$ `[17]` ________, khoảng tin cậy 95% của hiệu số là $($ `[18]` ________ $;$ `[19]` ________ $)$.
  - **Hàng `Equal variances not assumed`:** $t = -3{,}589$, $\mathrm{df} =$ `[20]` ________, `Sig. (2-tailed)` $= 0{,}001$, `Std. Error Difference` $=$ `[21]` ________.

### b. Chỉ ra nguồn gốc các số liệu đủ thông tin để tính toán

- **Bảng 1.1:**
  - $\mathrm{SE}_A = 1{,}14301$: Công thức & thay số `[22]` ________.
  - $\mathrm{SE}_B = 0{,}79107$: Công thức & thay số `[23]` ________.
- **Bảng 1.2 (hàng `Equal variances assumed`):**
  - Bậc tự do $\mathrm{df} = 36$: Công thức `[24]` ________ $\rightarrow$ Thay số: `[25]` ________.
  - `Mean Difference` $= -4{,}98889$: Công thức `[26]` ________ $\rightarrow$ Thay số: `[27]` ________.
  - Phương sai gộp $S_p^2$: Công thức `[28]` ________ $\rightarrow$ Giá trị $S_p^2 \approx$ `[29]` ________.
  - `Std. Error Difference` $= 1{,}36728$: Công thức `[30]` ________ $\rightarrow$ Thay số: `[31]` ________.
  - Giá trị kiểm định $t = -3{,}649$: Công thức `[32]` ________ $\rightarrow$ Thay số: `[33]` ________.
- **Bảng 1.2 (hàng `Equal variances not assumed`):**
  - `Std. Error Difference` $= 1{,}39005$: Công thức `[34]` ________.
  - Giá trị kiểm định $t = -3{,}589$: Thay số `[35]` ________.

### c. Đánh giá năng suất trung bình nhóm lúa nào cao hơn ($\alpha = 5\%$)

- **Bước 1 – Đặt giả thuyết:** Gọi $\mu_A, \mu_B$ là năng suất trung bình tổng thể của giống A và B:
  - $H_0$: `[36]` ________
  - $H_1$: `[37]` ________
- **Bước 2 – Kiểm định Levene để chọn hàng:**
  - Do $\mathrm{Sig.}_{\text{Levene}} = 0{,}205$ `[38]` ________ $0{,}05$ $\rightarrow$ phương sai hai nhóm `[39]` ________ $\rightarrow$ đọc hàng `[40]` ________.
- **Bước 3 – So sánh Sig. & Kiểm tra chéo:**
  - Ở hàng đã chọn, `Sig. (2-tailed)` $= 0{,}001$ `[41]` ________ $\alpha = 0{,}05$ (và 95% CI hoàn toàn âm, `[42]` ________ giá trị $0$).
- **Bước 4 – Kết luận:** `[43]` ________ $H_0$. Ở mức ý nghĩa 5%, năng suất trung bình hai giống lúa có sự khác biệt; vì $\bar{x}_B > \bar{x}_A$ (và $\mathrm{MD} < 0$), giống lúa `[44]` ________ có năng suất trung bình cao hơn (cao hơn trung bình khoảng `[45]` ________).

<details>
<summary><strong>Xem đáp án Câu 1</strong></summary>

- `[1]` `18` · `[2]` `57,1111` · `[3]` `4,84936` · `[4]` `1,14301`
- `[5]` `20` · `[6]` `62,1000` · `[7]` `3,53777` · `[8]` `0,79107` · `[9]` `B`
- `[10]` `1,667` · `[11]` `0,205` · `[12]` `kiểm định đồng nhất phương sai hai nhóm để chọn hàng số liệu`
- `[13]` `-3,649` · `[14]` `36` · `[15]` `0,001` · `[16]` `-4,98889` · `[17]` `1,36728` · `[18]` `-7,726` *(lưu ý đề in nhầm từ `-7,762`)* · `[19]` `-2,216`
- `[20]` `30,853` · `[21]` `1,39005`
- `[22]` $\mathrm{SE}_A = \frac{S_A}{\sqrt{n_A}} = \frac{4{,}84936}{\sqrt{18}} \approx 1{,}14301$
- `[23]` $\mathrm{SE}_B = \frac{S_B}{\sqrt{n_B}} = \frac{3{,}53777}{\sqrt{20}} \approx 0{,}79107$
- `[24]` $\mathrm{df} = n_1 + n_2 - 2$ · `[25]` $18 + 20 - 2 = 36$
- `[26]` $\mathrm{MD} = \bar{x}_A - \bar{x}_B$ · `[27]` $57{,}1111 - 62{,}1000 = -4{,}9889$
- `[28]` $S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2}$ · `[29]` `17,71` (`17,7103`)
- `[30]` $\mathrm{SE}_{\text{diff}} = \sqrt{S_p^2\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}$ · `[31]` $\sqrt{17{,}7103\left(\frac{1}{18} + \frac{1}{20}\right)} \approx 1{,}36728$
- `[32]` $t = \frac{\mathrm{MD}}{\mathrm{SE}_{\text{diff}}}$ · `[33]` $\frac{-4{,}98889}{1{,}36728} \approx -3{,}649$
- `[34]` $\mathrm{SE}_{\text{diff}} = \sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}}$ · `[35]` $\frac{-4{,}98889}{1{,}39005} \approx -3{,}589$
- `[36]` $\mu_A = \mu_B$ · `[37]` $\mu_A \neq \mu_B$
- `[38]` `>` · `[39]` `đồng nhất` · `[40]` `Equal variances assumed`
- `[41]` `<` · `[42]` `không chứa`
- `[43]` `Bác bỏ` · `[44]` `B` · `[45]` `4,99` (`4,989`)

</details>

---

## Câu 2 – One-Sample T Test

### a. Giải thích thông tin từ Bảng 2.1 và Bảng 2.2

- **Bảng 2.1 (`One-Sample Statistics`):** Khảo sát $N =$ `[1]` ________ lượt khách hàng; thời gian chờ trung bình $\bar{x} =$ `[2]` ________ giây; độ lệch chuẩn $S =$ `[3]` ________ giây; sai số chuẩn $\mathrm{SE} =$ `[4]` ________ giây.
- **Bảng 2.2 (`One-Sample Test`, `Test Value = 40`):**
  - `Mean Difference` $=$ `[5]` ________ giây; $t =$ `[6]` ________; $\mathrm{df} =$ `[7]` ________; `Sig. (2-tailed)` $=$ `[8]` ________.
  - Khoảng tin cậy 95% của hiệu số là $($ `[9]` ________ $;$ `[10]` ________ $)$ giây $\rightarrow$ thời gian chờ trung bình tổng thể ước lượng nằm trong khoảng $($ `[11]` ________ $;$ `[12]` ________ $)$ giây.

### b. Nguồn gốc các số liệu đủ thông tin để tính toán

- $\mathrm{SE} = 2{,}275$: `[13]` ________.
- $\mathrm{MD} = 4{,}2000$: `[14]` ________.
- $\mathrm{df} = 99$: `[15]` ________.
- $t = 1{,}846$: `[16]` ________.

### c. Đánh giá độ tin cậy báo cáo 40 giây ($\alpha = 5\%$)

- **Đặt giả thuyết:** $H_0$: `[17]` ________; $H_1$: `[18]` ________ (kiểm định `[19]` ________ phía).
- **So sánh & Kiểm tra chéo:** `Sig. (2-tailed)` $= 0{,}068$ `[20]` ________ $0{,}05$; khoảng tin cậy 95% $(-0{,}31;\; 8{,}71)$ `[21]` ________ giá trị $0$.
- **Kết luận:** `[22]` ________ $H_0$. Với mức ý nghĩa 5%, báo cáo thời gian chờ trung bình 40 giây `[23]` ________.

<details>
<summary><strong>Xem đáp án Câu 2</strong></summary>

- `[1]` `100` · `[2]` `44,2` · `[3]` `22,749` · `[4]` `2,275`
- `[5]` `4,2000` · `[6]` `1,846` · `[7]` `99` · `[8]` `0,068`
- `[9]` `-0,31` · `[10]` `8,71` · `[11]` `39,69` · `[12]` `48,71`
- `[13]` $\mathrm{SE} = \frac{22{,}749}{\sqrt{100}} \approx 2{,}275$ · `[14]` $\mathrm{MD} = 44{,}2 - 40 = 4{,}2000$ · `[15]` $\mathrm{df} = 100 - 1 = 99$ · `[16]` $t = \frac{4{,}2000}{2{,}275} \approx 1{,}846$
- `[17]` $\mu = 40$ · `[18]` $\mu \neq 40$ · `[19]` `2`
- `[20]` `>` · `[21]` `chứa`
- `[22]` `Chưa đủ cơ sở bác bỏ` · `[23]` `đáng tin cậy`

</details>

---

## Câu 3 – Paired-Samples T Test

### a. Giải thích thông tin trong Bảng 3.1

- Cỡ mẫu ghép cặp $N =$ `[1]` ________ phụ huynh đánh giá ở cả hai thời điểm.
- **Trước khi cải tiến:** $\mathrm{Mean} =$ `[2]` ________, $S =$ `[3]` ________, $\mathrm{SE} =$ `[4]` ________ (tính bằng `[5]` ________).
- **Sau khi cải tiến:** $\mathrm{Mean} =$ `[6]` ________, $S =$ `[7]` ________, $\mathrm{SE} =$ `[8]` ________ (tính bằng `[9]` ________).
- **Đại lượng suy ra & giới hạn của bảng:** Tính được $\mathrm{MD} = \bar{x}_{\text{trước}} - \bar{x}_{\text{sau}} =$ `[10]` ________ và $\mathrm{df} =$ `[11]` ________; **không** suy ra được `[12]` ________ vì thiếu bảng `Paired Samples Test`.

### b. Đánh giá cải tiến có làm thay đổi mức độ hài lòng không ($\alpha = 5\%$)

- **Đặt giả thuyết:** Gọi $\mu_1, \mu_2$ là điểm hài lòng trung bình trước và sau cải tiến. Vì đề hỏi *"có làm **thay đổi**"* nên đây là kiểm định `[13]` ________ phía:
  - $H_0$: `[14]` ________
  - $H_1$: `[15]` ________
- **So sánh & Kết luận:** Theo đề, `Sig. (2-tailed) = .000` (`< 0,001`) `[16]` ________ $\alpha = 0{,}05$ $\rightarrow$ `[17]` ________ $H_0$. Với mức ý nghĩa 5%, việc cải tiến quy trình đóng học phí `[18]` ________ mức độ hài lòng của phụ huynh, theo hướng `[19]` ________ (tăng trung bình `[20]` ________ điểm).

<details>
<summary><strong>Xem đáp án Câu 3</strong></summary>

- `[1]` `40` · `[2]` `7,20` · `[3]` `1,067` · `[4]` `0,169` · `[5]` $\frac{1{,}067}{\sqrt{40}}$
- `[6]` `8,03` · `[7]` `1,441` · `[8]` `0,228` · `[9]` $\frac{1{,}441}{\sqrt{40}}$
- `[10]` `-0,83` ($7{,}20 - 8{,}03$) · `[11]` `39` ($40 - 1$) · `[12]` `$S_d$, $\mathrm{SE}_d$, $t$ và khoảng tin cậy 95% của hiệu số`
- `[13]` `2` · `[14]` $\mu_1 = \mu_2$ · `[15]` $\mu_1 \neq \mu_2$
- `[16]` `<` · `[17]` `bác bỏ` · `[18]` `có làm thay đổi` · `[19]` `tăng` · `[20]` `0,83`

</details>

---

## Câu 4 – Crosstabs / Chi-Square

### a. Giải thích thông tin & nguồn gốc số liệu (Bảng 4.1, 4.2, 4.3)

- **Bảng 4.1:** Tổng số khảo sát `[1]` ________, hợp lệ `Valid` $=$ `[2]` ________ (`100,0%`), thiếu `Missing` $=$ `[3]` ________ (`0,0%`).
- **Bảng 4.2:** Bảng chéo $3 \times 3$ giữa `Hút thuốc lá` (tổng hàng: `[4]` ________, `[5]` ________, `[6]` ________) và `Huyết áp` (tổng cột: `[7]` ________, `[8]` ________, `[9]` ________).
  - Công thức tần số kỳ vọng: $E_{ij} =$ `[10]` ________.
  - Ô có $E_{ij}$ nhỏ nhất là ô `[11]` ________ với $E_{\min} =$ `[12]` ________.
- **Bảng 4.3:** `Pearson Chi-Square` $=$ `[13]` ________, `Likelihood Ratio` $=$ `[14]` ________, `Linear-by-Linear` $=$ `[15]` ________, bậc tự do $\mathrm{df} =$ `[16]` ________ ($=$ `[17]` ________), `Sig.` $= 0{,}000$.

### b. Kiểm định ảnh hưởng ở mức ý nghĩa 5% & phân tích xu hướng chênh lệch

- **Giả thuyết:** $H_0$: `[18]` ________; $H_1$: `[19]` ________.
- **Kiểm tra điều kiện (tự đọc từ Bảng 4.2 vì Bảng 4.3 Đề 02 không in chú thích `a`):** Tỉ lệ ô có $E_{ij} < 5$ là `[20]` ________ và $E_{\min} \approx 5{,}54$ `[21]` ________ $5$ $\rightarrow$ `[22]` ________.
- **Kết luận kiểm định:** `Sig.` $< 0{,}001 < 0{,}05$ $\rightarrow$ `[23]` ________ $H_0$ $\rightarrow$ hút thuốc lá `[24]` ________ đến huyết áp.
- **Xu hướng chênh lệch:**
  - *Không hút thuốc:* Huyết áp bình thường `80 > 62,1` (`[25]` ________%); cao huyết áp `20 < 37,4` (`[26]` ________%).
  - *Hút ít:* Cao huyết áp `16 > 14,3` (`[27]` ________%); bình thường `20 < 23,8` (`[28]` ________%).
  - *Hút thường xuyên:* Cao huyết áp `29 > 13,3` (`[29]` ________%); bình thường `8 < 22,1` (`[30]` ________%).
  - **Kết luận chung:** `[31]` ________

<details>
<summary><strong>Xem đáp án Câu 4</strong></summary>

- `[1]` `200` · `[2]` `200` · `[3]` `0`
- `[4]` `115` · `[5]` `44` · `[6]` `41` · `[7]` `27` · `[8]` `108` · `[9]` `65`
- `[10]` $\frac{R_i \times C_j}{N}$ · `[11]` `Hút thường xuyên – Huyết áp thấp` · `[12]` $\frac{41 \times 27}{200} = 5{,}535 \approx 5{,}5$
- `[13]` `42,662` · `[14]` `42,186` *(khác Đề 01 in `42,168`)* · `[15]` `21,171` · `[16]` `4` · `[17]` $(3 - 1)(3 - 1)$
- `[18]` `Thói quen hút thuốc lá và tình trạng huyết áp độc lập nhau.`
- `[19]` `Thói quen hút thuốc lá và tình trạng huyết áp có mối liên hệ.`
- `[20]` `0%` · `[21]` `≥` · `[22]` `thỏa mãn điều kiện áp dụng Pearson Chi-Square`
- `[23]` `bác bỏ` · `[24]` `có ảnh hưởng`
- `[25]` `69,6` · `[26]` `17,4` · `[27]` `36,4` · `[28]` `45,5` · `[29]` `70,7` · `[30]` `19,5`
- `[31]` `Hút thuốc càng nhiều thì tỉ lệ cao huyết áp càng tăng mạnh (17,4% → 36,4% → 70,7%) và tỉ lệ huyết áp bình thường càng giảm (69,6% → 45,5% → 19,5%), phù hợp với Linear-by-Linear (Sig. < 0,001).`

</details>

---

Related: [Đề thi 02 – Giải chi tiết đầy đủ](Đề%2002%20-%20Giải%20chi%20tiết.md) · [Đề thi 02 gốc (PDF)](Đề%2002%20-%20Đề%20gốc.pdf) · [Bài học điền vào chỗ trống (Đề 01)](Đề%2001%20-%20Bài%20học%20điền%20chỗ%20trống.md)
