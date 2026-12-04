---
title: "Bài thực hành 13 – Kiểm định tính độc lập Chi-Square (Hút thuốc lá & Huyết áp)"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, chi-square, crosstabs]
---

# Bài thực hành 13 – Kiểm định tính độc lập (Hút thuốc lá và Huyết áp)

## 1. Đề bài & Dữ liệu

- **Ảnh đề gốc:** [Đề bài.jpg](Đề%20bài.jpg)

![Đề bài](Đề%20bài.jpg)
- **Tệp dữ liệu:** [`VD7-Hut thuoc la.sav`](../../Bộ%20dữ%20liệu/VD7-Hut%20thuoc%20la.sav) ($N = 200$ quan sát sơ cấp; tương đương tệp tần số [`VD7-Hut thuoc la - Tan so.sav`](../../Bộ%20dữ%20liệu/VD7-Hut%20thuoc%20la%20-%20Tan%20so.sav))
- **Biến sử dụng:**
  - `Hutthuocla`: `0 = Không hút thuốc lá`, `1 = Hút ít`, `2 = Hút thường xuyên`
  - `Huyetap`: `1 = Huyết áp thấp`, `2 = Huyết áp bình thường`, `3 = Cao huyết áp`
- **Yêu cầu (mặc định $\alpha = 5\%$):**
  - **a.** Hãy đánh giá xem việc hút thuốc có ảnh hưởng đến huyết áp hay không? Hãy đánh giá cụ thể hơn về sự ảnh hưởng đó (nếu có ảnh hưởng).

---

## 2. Các bước thao tác trên SPSS

### Bước 1: Mở tệp dữ liệu
- Chọn **File → Open → Data...** → mở tệp `VD7-Hut thuoc la.sav` *(tệp dữ liệu sơ cấp $200$ dòng, **không** cần Weight Cases)*.
- *(Nếu dùng tệp `VD7-Hut thuoc la - Tan so.sav`, cần vào **Data → Weight Cases...** → chọn **Weight cases by** biến `Tanso` → **OK** trước khi chạy Crosstabs.)*

### Bước 2: Chạy Crosstabs và Chi-Square
1. Vào **Analyze → Descriptive Statistics → Crosstabs...**
2. Đưa biến `Hutthuocla` (*Hút thuốc lá*) vào ô **Row(s)**.
3. Đưa biến `Huyetap` (*Huyết áp*) vào ô **Column(s)**.
4. Nhấn nút **Statistics...**:
   - Tích chọn **Chi-square**.
   - *(Tùy chọn)* Tích **Phi and Cramer's V** để xem thêm mức độ mạnh của mối liên hệ.
   - Nhấn **Continue**.
5. Nhấn nút **Cells...**:
   - Khung **Counts**: tích **Observed** và **Expected** *(bắt buộc tích Expected để phân tích chiều hướng ảnh hưởng)*.
   - Khung **Percentages**: tích **Row** *(xem cơ cấu % huyết áp trong từng nhóm hút thuốc)*.
   - Nhấn **Continue**.
6. Nhấn **OK**.

---

## 3. Kết quả trên SPSS

**Hút thuốc lá \* Huyết áp Crosstabulation**

| Hút thuốc lá | Chỉ số | Huyết áp thấp | Huyết áp bình thường | Cao huyết áp | Total |
|---|---|---:|---:|---:|---:|
| **Không hút thuốc lá** | Count | 17 | **76** | **32** | 125 |
| | Expected Count | 18.1 | 62.5 | 44.4 | 125.0 |
| | % within Hút thuốc lá | 13.6% | 60.8% | 25.6% | 100.0% |
| **Hút ít** | Count | 8 | 16 | 16 | 40 |
| | Expected Count | 5.8 | 20.0 | 14.2 | 40.0 |
| | % within Hút thuốc lá | 20.0% | 40.0% | 40.0% | 100.0% |
| **Hút thường xuyên** | Count | 4 | **8** | **23** | 35 |
| | Expected Count | 5.1 | 17.5 | 12.4 | 35.0 |
| | % within Hút thuốc lá | 11.4% | 22.9% | **65.7%** | 100.0% |
| **Total** | Count | 29 | 100 | 71 | 200 |
| | Expected Count | 29.0 | 100.0 | 71.0 | 200.0 |
| | % within Hút thuốc lá | 14.5% | 50.0% | 35.5% | 100.0% |

**Chi-Square Tests**

| | Value | df | Asymptotic Significance (2-sided) |
|---|---:|---:|---:|
| **Pearson Chi-Square** | **22.685**$^a$ | **4** | **.000** |
| Likelihood Ratio | 22.345 | 4 | .000 |
| **Linear-by-Linear Association** | **9.578** | **1** | **.002** |
| N of Valid Cases | 200 | | |

*a. 0 cells (0.0%) have expected count less than 5. The minimum expected count is 5.08.*  
*(Chính xác: $\text{Pearson Sig.} = 0{,}000146 < 0{,}001$; $\text{Linear-by-Linear Sig.} = 0{,}002$.)*

---

## 4. Phân tích & Kết luận (mức ý nghĩa $\alpha = 0{,}05$)

### Phần 1 – Kiểm định hút thuốc có ảnh hưởng đến huyết áp không?
1. **Giả thuyết:**
   - $H_0$: Việc hút thuốc lá và tình trạng huyết áp là **độc lập** nhau (hút thuốc không ảnh hưởng đến huyết áp).
   - $H_1$: Việc hút thuốc lá và tình trạng huyết áp **có mối liên hệ** (hút thuốc có ảnh hưởng đến huyết áp).
2. **Kiểm tra điều kiện Chi-Square:**
   - Có $0\%$ số ô có tần số kỳ vọng nhỏ hơn $5$ ($\min E = 5{,}075 \ge 5$) → thỏa mãn điều kiện kiểm định Chi-Square.
3. **Đọc kết quả & so sánh Sig.:**
   - $\chi^2_{\text{Pearson}} = 22{,}685$, $\mathrm{df} = (3 - 1)(3 - 1) = 4$, $\mathrm{Sig.} < 0{,}001 < 0{,}05$.
4. **Quyết định & Kết luận:** Bác bỏ $H_0$. Ở mức ý nghĩa $5\%$, **việc hút thuốc lá có ảnh hưởng rõ rệt đến tình trạng huyết áp**.

### Phần 2 – Đánh giá cụ thể chiều hướng ảnh hưởng (Count vs Expected Count và Row %)
So sánh tần số quan sát (**Count**) với tần số kỳ vọng (**Expected Count**) và tỉ lệ theo hàng:
- **Nhóm không hút thuốc lá ($n = 125$):**
  - Huyết áp bình thường chiếm đa số và cao hơn kỳ vọng rõ rệt ($76 > 62{,}5$; chiếm $60{,}8\%$ so với mức chung $50{,}0\%$).
  - Cao huyết áp thấp hơn kỳ vọng rõ rệt ($32 < 44{,}4$; chỉ chiếm $25{,}6\%$ so với mức chung $35{,}5\%$).
- **Nhóm hút ít ($n = 40$):**
  - Huyết áp bình thường giảm xuống thấp hơn kỳ vọng ($16 < 20{,}0$; $40{,}0\%$); tỉ lệ cao huyết áp tăng lên $40{,}0\%$ ($16 > 14{,}2$) và huyết áp thấp là $20{,}0\%$ ($8 > 5{,}8$).
- **Nhóm hút thường xuyên ($n = 35$):**
  - Cao huyết áp vượt xa kỳ vọng gần **gấp đôi** ($23 > 12{,}4$; chiếm tới **$65{,}7\%$** trong nhóm).
  - Huyết áp bình thường giảm mạnh, chưa bằng một nửa kỳ vọng ($8 < 17{,}5$; chỉ còn $22{,}9\%$).
- **Xu hướng tuyến tính:** Dòng **Linear-by-Linear Association** $= 9{,}578$, $\mathrm{Sig.} = 0{,}002 < 0{,}05$ khẳng định xu hướng có thứ bậc: **mức độ hút thuốc càng tăng thì tỉ lệ bị cao huyết áp càng tăng mạnh** (từ $25{,}6\% \to 40{,}0\% \to 65{,}7\%$) và tỉ lệ huyết áp bình thường càng giảm (từ $60{,}8\% \to 40{,}0\% \to 22{,}9\%$).

Related: [Chi-Square / Crosstabs](../../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md) · [Count và Expected Count](../../Chỉ%20số/12%20-%20Count%20và%20Expected%20Count.md) · [Bảng Chi-Square Tests](../../Chỉ%20số/13%20-%20Bảng%20Chi-Square%20Tests.md)
