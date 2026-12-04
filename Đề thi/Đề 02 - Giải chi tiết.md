---
title: "Đề thi 02 (HK1 2024–2025) – Giải chi tiết đầy đủ"
date: 2026-12-04
tags: [lttk, de-thi]
aliases: ["Đề 02"]
---

# Đề thi 02 (HK1 2024–2025) – Giải chi tiết đầy đủ

- **Đề gốc:** [Đề 02 - Đề gốc.pdf](Đề%2002%20-%20Đề%20gốc.pdf) · **Luyện tập:** [Bài học điền vào chỗ trống – Đề 02](Đề%2002%20-%20Bài%20học%20điền%20chỗ%20trống.md)
- **Mức ý nghĩa mặc định:** $\alpha = 0{,}05$.

---

## Câu 1 (5,0 điểm) – [Independent-Samples T Test](../Dạng%20bài/Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md): Năng suất giống lúa A và B

### a. Giải thích thông tin từ Bảng 1.1 và Bảng 1.2

- **Bảng 1.1 (`Group Statistics`)** – thống kê mô tả năng suất hai giống lúa:
  - **Giống lúa A:** Cỡ mẫu $n_1 = 18$, năng suất trung bình $\bar{x}_1 = 57{,}1111$, độ lệch chuẩn $S_1 = 4{,}84936$ (mức độ phân tán quanh trung bình), sai số chuẩn $\mathrm{SE}_1 = 1{,}14301$.
  - **Giống lúa B:** Cỡ mẫu $n_2 = 20$, năng suất trung bình $\bar{x}_2 = 62{,}1000$, độ lệch chuẩn $S_2 = 3{,}53777$ (ít biến động hơn giống A), sai số chuẩn $\mathrm{SE}_2 = 0{,}79107$.
- **Bảng 1.2 (`Independent Samples Test`):**
  - **Levene's Test for Equality of Variances:** $F = 1{,}667$, $\mathrm{Sig.} = 0{,}205$ — kiểm định đồng nhất phương sai giữa hai giống lúa để chọn hàng số liệu.
  - **Hàng `Equal variances assumed` (phương sai đồng nhất):** $t = -3{,}649$, $\mathrm{df} = 36$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}001$, $\mathrm{Mean\ Difference} = -4{,}98889$ ($\bar{x}_A - \bar{x}_B$), $\mathrm{Std.\ Error\ Difference} = 1{,}36728$, khoảng tin cậy 95% của hiệu số là $(-7{,}726;\; -2{,}216)$.
  - **Hàng `Equal variances not assumed` (phương sai không đồng nhất – Welch):** $t = -3{,}589$, $\mathrm{df} = 30{,}853$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}001$, $\mathrm{MD} = -4{,}98889$, $\mathrm{SE}_{\text{diff}} = 1{,}39005$, khoảng tin cậy 95% là $(-7{,}824;\; -2{,}153)$.

### b. Nguồn gốc các số liệu có đủ thông tin để tính toán

- **Bảng 1.1:**
  - $\mathrm{SE}_A = \frac{S_A}{\sqrt{n_A}} = \frac{4{,}84936}{\sqrt{18}} \approx 1{,}14301$.
  - $\mathrm{SE}_B = \frac{S_B}{\sqrt{n_B}} = \frac{3{,}53777}{\sqrt{20}} \approx 0{,}79107$.
- **Bảng 1.2 – Hàng `Equal variances assumed`:**
  - $\mathrm{df} = n_1 + n_2 - 2 = 18 + 20 - 2 = 36$.
  - $\mathrm{MD} = \bar{x}_A - \bar{x}_B = 57{,}1111 - 62{,}1000 = -4{,}9889$ (SPSS giữ chính xác $-4{,}98889$).
  - Phương sai gộp:
    $$S_p^2 = \frac{(n_1 - 1)S_1^2 + (n_2 - 1)S_2^2}{n_1 + n_2 - 2} = \frac{17 \times 4{,}84936^2 + 19 \times 3{,}53777^2}{36} \approx 17{,}7103$$
  - $\mathrm{SE}_{\text{diff}} = \sqrt{S_p^2\left(\frac{1}{n_1} + \frac{1}{n_2}\right)} = \sqrt{17{,}7103\left(\frac{1}{18} + \frac{1}{20}\right)} \approx 1{,}36728$.
  - $t = \frac{\mathrm{MD}}{\mathrm{SE}_{\text{diff}}} = \frac{-4{,}98889}{1{,}36728} \approx -3{,}649$.
  - Khoảng tin cậy 95%: $\mathrm{MD} \pm t_{0{,}025;\,36}\cdot\mathrm{SE}_{\text{diff}} = -4{,}98889 \pm 2{,}028 \times 1{,}36728 \approx (-7{,}762;\; -2{,}216)$.
- **Bảng 1.2 – Hàng `Equal variances not assumed` (Welch):**
  - $\mathrm{SE}_{\text{diff}} = \sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}} = \sqrt{\frac{4{,}84936^2}{18} + \frac{3{,}53777^2}{20}} \approx 1{,}39005$.
  - $t = \frac{-4{,}98889}{1{,}39005} \approx -3{,}589$.
  - $\mathrm{df} = \frac{\left(\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}\right)^2}{\frac{(S_1^2/n_1)^2}{n_1 - 1} + \frac{(S_2^2/n_2)^2}{n_2 - 1}} \approx 30{,}853$.

> [!WARNING]
> Kiểm tra lại cận dưới của khoảng tin cậy 95% ở hàng `Equal variances assumed`: $-4{,}98889 - 2{,}028 \times 1{,}36728 \approx -7{,}762$, trong khi đề in `-7.726` (lỗi in đảo hai chữ số cuối `62` → `26`). Cận trên `-2.216` hoàn toàn chính xác.

### c. Đánh giá năng suất trung bình giống lúa nào cao hơn ($\alpha = 5\%$)

1. **Đặt giả thuyết:** Gọi $\mu_A, \mu_B$ lần lượt là năng suất trung bình tổng thể của giống lúa A và B:
   - $H_0: \mu_A = \mu_B$ (năng suất trung bình hai giống lúa bằng nhau).
   - $H_1: \mu_A \neq \mu_B$ (năng suất trung bình hai giống lúa khác nhau).
2. **Kiểm định đồng nhất phương sai (Levene):**
   - $F = 1{,}667$, $\mathrm{Sig.}_{\text{Levene}} = 0{,}205 > 0{,}05$ → phương sai hai nhóm đồng nhất → đọc kết quả ở hàng **Equal variances assumed**.
3. **So sánh Sig. với $\alpha = 0{,}05$:**
   - $t = -3{,}649$, $\mathrm{df} = 36$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}001 < 0{,}05$ (đồng thời khoảng tin cậy 95% hoàn toàn âm, không chứa $0$).
4. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, năng suất trung bình của hai giống lúa có sự khác biệt có ý nghĩa thống kê. Vì $\bar{x}_B = 62{,}1000 > \bar{x}_A = 57{,}1111$ ($\mathrm{MD} = -4{,}98889 < 0$), **giống lúa B có năng suất trung bình cao hơn giống lúa A** (cao hơn trung bình khoảng $4{,}99$ đơn vị).

---

## Câu 2 – [One-Sample T Test](../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md): Thời gian chờ tính tiền ($\mu_0 = 40$ giây)

### a. Giải thích thông tin từ Bảng 2.1 và Bảng 2.2

- **Bảng 2.1 (`One-Sample Statistics`):**
  - Khảo sát $N = 100$ lượt khách hàng; thời gian chờ trung bình mẫu $\bar{x} = 44{,}2$ giây; độ lệch chuẩn mẫu $S = 22{,}749$ giây (phản ánh mức phân tán thời gian chờ quanh trung bình); sai số chuẩn $\mathrm{SE} = 2{,}275$ giây (độ chính xác khi ước lượng $\mu$).
- **Bảng 2.2 (`One-Sample Test`, `Test Value = 40`):**
  - $\mathrm{Mean\ Difference} = 4{,}2000$ giây (trung bình mẫu cao hơn mốc 40 giây là $4{,}2$ giây).
  - Thống kê kiểm định $t = 1{,}846$, bậc tự do $\mathrm{df} = 99$, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}068$.
  - Khoảng tin cậy 95% của hiệu số $(\mu - 40)$ là $(-0{,}31;\; 8{,}71)$ giây → suy ra thời gian chờ trung bình tổng thể ước lượng nằm trong khoảng $(39{,}69;\; 48{,}71)$ giây.

### b. Nguồn gốc các số liệu có đủ thông tin để tính toán

- $\mathrm{SE} = \frac{S}{\sqrt{N}} = \frac{22{,}749}{\sqrt{100}} = 2{,}2749 \approx 2{,}275$.
- $\mathrm{MD} = \bar{x} - \mu_0 = 44{,}2 - 40 = 4{,}2000$.
- $\mathrm{df} = N - 1 = 100 - 1 = 99$.
- $t = \frac{\mathrm{MD}}{\mathrm{SE}} = \frac{4{,}2000}{2{,}2749} \approx 1{,}846$.
- Khoảng tin cậy 95%: $\mathrm{MD} \pm t_{0{,}025;\,99}\cdot\mathrm{SE} = 4{,}2000 \pm 1{,}984 \times 2{,}275 \approx (-0{,}31;\; 8{,}71)$.

### c. Đánh giá độ tin cậy báo cáo 40 giây ($\alpha = 5\%$)

1. **Đặt giả thuyết (kiểm định 2 phía):** Gọi $\mu$ là thời gian chờ trung bình thực tế:
   - $H_0: \mu = 40$ (báo cáo 40 giây là đúng).
   - $H_1: \mu \neq 40$ (thời gian chờ trung bình khác 40 giây).
2. **So sánh & Kiểm tra chéo:**
   - $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}068 > 0{,}05$.
   - Khoảng tin cậy 95% của hiệu số $(-0{,}31;\; 8{,}71)$ **chứa giá trị $0$**.
3. **Quyết định & Kết luận:** Chưa đủ cơ sở bác bỏ $H_0$. Với mức ý nghĩa $5\%$, **số liệu báo cáo thời gian chờ trung bình 40 giây là đáng tin cậy**.

---

## Câu 3 – [Paired-Samples T Test](../Dạng%20bài/Dạng%2006%20-%20So%20sánh%20hai%20trung%20bình%20theo%20cặp%20Paired-Samples%20T%20Test.md): Cải tiến quy trình đóng học phí

### a. Giải thích thông tin các số liệu trong Bảng 3.1

- **Cỡ mẫu ghép cặp:** $N = 40$ phụ huynh tham gia đánh giá mức độ hài lòng ở cả hai thời điểm trước và sau khi cải tiến.
- **Trước khi cải tiến:** Điểm hài lòng trung bình $\bar{x}_1 = 7{,}20$, độ lệch chuẩn $S_1 = 1{,}067$, sai số chuẩn $\mathrm{SE}_1 = \frac{1{,}067}{\sqrt{40}} \approx 0{,}169$.
- **Sau khi cải tiến:** Điểm hài lòng trung bình $\bar{x}_2 = 8{,}03$, độ lệch chuẩn $S_2 = 1{,}441$ (phân tán hơn trước khi cải tiến), sai số chuẩn $\mathrm{SE}_2 = \frac{1{,}441}{\sqrt{40}} \approx 0{,}228$.
- **Các đại lượng có thể / không thể suy ra thêm:**
  - Chênh lệch trung bình mẫu: $\bar{d} = \bar{x}_1 - \bar{x}_2 = 7{,}20 - 8{,}03 = -0{,}83$ (điểm sau cao hơn trước $0{,}83$ điểm); bậc tự do $\mathrm{df} = 40 - 1 = 39$.
  - **Không** tính được độ lệch chuẩn hiệu số $S_d$, $\mathrm{SE}_d$, giá trị $t$ hay khoảng tin cậy 95% vì đề không cho bảng `Paired Samples Test` (và thiếu hệ số tương quan $r$).

### b. Đánh giá việc cải tiến có làm thay đổi mức độ hài lòng không ($\alpha = 5\%$)

1. **Đặt giả thuyết (kiểm định 2 phía vì đề hỏi "có làm thay đổi"):** Gọi $\mu_1, \mu_2$ là điểm hài lòng trung bình trước và sau khi cải tiến:
   - $H_0: \mu_1 = \mu_2$ (việc cải tiến không làm thay đổi mức độ hài lòng).
   - $H_1: \mu_1 \neq \mu_2$ (việc cải tiến có làm thay đổi mức độ hài lòng).
2. **So sánh Sig. với $\alpha = 0{,}05$:**
   - Theo đề bài, $\mathrm{Sig.\ (2\text{-}tailed)} = 0{,}000$ (tức $< 0{,}001 < 0{,}05$).
3. **Quyết định & Kết luận:** Bác bỏ $H_0$. Với mức ý nghĩa $5\%$, **việc cải tiến quy trình đóng học phí có làm thay đổi mức độ hài lòng của phụ huynh** — cụ thể theo hướng **tăng lên** (điểm trung bình tăng từ $7{,}20$ lên $8{,}03$ điểm, mức tăng trung bình mẫu là $0{,}83$ điểm).

---

## Câu 4 – [Crosstabs / Chi-Square](../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md): Thói quen hút thuốc lá và tình trạng huyết áp

### a. Giải thích thông tin của ba bảng kết quả

- **Bảng 4.1 (`Case Processing Summary`):** Khảo sát tổng cộng $200$ người; tất cả $200$ trường hợp đều hợp lệ (`Valid = 200`, $100{,}0\%$), không có dữ liệu khuyết (`Missing = 0`, $0{,}0\%$).
- **Bảng 4.2 (`Crosstabulation`):** Bảng chéo $3 \times 3$ giữa hai biến định tính **Hút thuốc lá** (3 mức: *Không hút thuốc* $115$, *Hút ít* $44$, *Hút thường xuyên* $41$) và **Huyết áp** (3 mức: *Huyết áp thấp* $27$, *Huyết áp bình thường* $108$, *Cao huyết áp* $65$). Mỗi ô gồm:
  - `Count` ($O_{ij}$): số người quan sát thực tế tại ô $(i, j)$.
  - `Expected Count` ($E_{ij}$): số người kỳ vọng nếu hai biến độc lập nhau.
- **Bảng 4.3 (`Chi-Square Tests`):** Kiểm định tính độc lập trên $N = 200$ trường hợp hợp lệ:
  - `Pearson Chi-Square` $= 42{,}662$, $\mathrm{df} = 4$, `Sig.` $= 0{,}000$ ($< 0{,}001$).
  - `Likelihood Ratio` $= 42{,}186$, $\mathrm{df} = 4$, `Sig.` $= 0{,}000$ (kiểm định tỉ số hợp lý).
  - `Linear-by-Linear Association` $= 21{,}171$, $\mathrm{df} = 1$, `Sig.` $= 0{,}000$ (kiểm định xu hướng tuyến tính theo thứ bậc).

### b. Nguồn gốc các số liệu có đủ thông tin để tính toán

- **Bảng 4.1:**
  - `Total N` $= 200 + 0 = 200$; `Valid Percent` $= \frac{200}{200}\times 100\% = 100{,}0\%$; `Missing Percent` $= \frac{0}{200}\times 100\% = 0{,}0\%$.
- **Bảng 4.2:**
  - Tổng hàng $R_i$: $15 + 80 + 20 = 115$; $8 + 20 + 16 = 44$; $4 + 8 + 29 = 41$.
  - Tổng cột $C_j$: $15 + 8 + 4 = 27$; $80 + 20 + 8 = 108$; $20 + 16 + 29 = 65$.
  - Tổng cỡ mẫu: $N = 115 + 44 + 41 = 27 + 108 + 65 = 200$.
  - Tần số kỳ vọng: $E_{ij} = \frac{R_i \times C_j}{N}$, ví dụ:
    - *(Không hút thuốc – Bình thường):* $\frac{115 \times 108}{200} = 62{,}1$.
    - *(Không hút thuốc – Cao huyết áp):* $\frac{115 \times 65}{200} = 37{,}375 \approx 37{,}4$.
    - *(Hút thường xuyên – Huyết áp thấp):* $\frac{41 \times 27}{200} = 5{,}535 \approx 5{,}5$ (nhỏ nhất bảng).
- **Bảng 4.3:**
  - $\chi^2_{\text{Pearson}} = \sum \frac{(O_{ij} - E_{ij})^2}{E_{ij}} = 42{,}662$.
  - $G^2_{\text{Likelihood Ratio}} = 2 \sum O_{ij}\ln\left(\frac{O_{ij}}{E_{ij}}\right)$ *(đề in `42.186`; giá trị tính đúng theo công thức chuẩn là `42.168`)*.
  - $\mathrm{df} = (r - 1)(c - 1) = (3 - 1)(3 - 1) = 4$.
  - `N of Valid Cases` $= 200$ (từ Bảng 4.1).

### c. Kiểm định ảnh hưởng ở mức ý nghĩa 5% & phân tích chi tiết xu hướng chênh lệch

1. **Đặt giả thuyết:**
   - $H_0$: Thói quen hút thuốc lá và tình trạng huyết áp độc lập nhau (hút thuốc không ảnh hưởng đến huyết áp).
   - $H_1$: Thói quen hút thuốc lá và tình trạng huyết áp có mối liên hệ (hút thuốc có ảnh hưởng đến huyết áp).
2. **Kiểm tra điều kiện áp dụng Pearson Chi-Square:**
   - *(Lưu ý: Bảng 4.3 Đề 02 không in chú thích `a`, nên kiểm tra trực tiếp từ Bảng 4.2.)* Toàn bộ $9$ ô đều có $E_{ij} \ge 5$ (tỷ lệ ô có $E_{ij} < 5$ là $0\% < 20\%$, giá trị nhỏ nhất $\min E = 5{,}535 \ge 1$) → thỏa mãn điều kiện áp dụng Pearson Chi-Square.
3. **Kết luận kiểm định:**
   - $\chi^2 = 42{,}662$, $\mathrm{df} = 4$, $\mathrm{Sig.} < 0{,}001 < 0{,}05$ → **bác bỏ $H_0$**. Ở mức ý nghĩa $5\%$, **việc hút thuốc lá có ảnh hưởng rõ rệt đến tình trạng huyết áp**.
4. **Phân tích chi tiết xu hướng chênh lệch từ Bảng 4.2:**
   - **So sánh `Count` vs `Expected Count`:**
     - *Không hút thuốc ($n=115$):* Huyết áp bình thường thực tế cao hơn kỳ vọng rõ rệt ($80 > 62{,}1$); cao huyết áp thấp hơn kỳ vọng nhiều ($20 < 37{,}4$).
     - *Hút ít ($n=44$):* Chênh lệch nhẹ, bắt đầu nghiêng về cao huyết áp ($16 > 14{,}3$) và huyết áp thấp ($8 > 5{,}9$), trong khi bình thường giảm dưới kỳ vọng ($20 < 23{,}8$).
     - *Hút thường xuyên ($n=41$):* Cao huyết áp cao vượt kỳ vọng hơn $2{,}18$ lần ($29 > 13{,}3$); huyết áp bình thường tụt sâu dưới kỳ vọng ($8 < 22{,}1$).
   - **Tỉ lệ phần trăm theo hàng (`% within Hút thuốc lá`):**
     - *Cao huyết áp:* Không hút **$17{,}4\%$** ($20/115$) → Hút ít **$36{,}4\%$** ($16/44$) → Hút thường xuyên **$70{,}7\%$** ($29/41$).
     - *Huyết áp bình thường:* Không hút **$69{,}6\%$** ($80/115$) → Hút ít **$45{,}5\%$** ($20/44$) → Hút thường xuyên **$19{,}5\%$** ($8/41$).
   - **Kết luận xu hướng:** Kết hợp với `Linear-by-Linear Association` $= 21{,}171$ ($\mathrm{Sig.} < 0{,}001$), **mức độ hút thuốc lá càng tăng thì nguy cơ bị cao huyết áp càng tăng mạnh và tỉ lệ có huyết áp bình thường càng giảm sâu**.

---

Related: [Bài học điền vào chỗ trống (Đề 02)](Đề%2002%20-%20Bài%20học%20điền%20chỗ%20trống.md) · [Đề thi 01](Đề%2001%20-%20Giải%20chi%20tiết.md) · [Cấu trúc đề thi](../Tổng%20quan/01%20-%20Cấu%20trúc%20đề%20thi.md)
