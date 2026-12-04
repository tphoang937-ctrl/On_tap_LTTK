---
title: "Sơ đồ Pipeline xử lý bộ dữ liệu từ đầu (Cây rẽ nhánh 9 dạng bài)"
date: 2026-12-03
tags: [lttk, tong-quan, pipeline, so-do]
---

# Sơ đồ Pipeline xử lý bộ dữ liệu từ đầu (Cây rẽ nhánh)

Sơ đồ dưới đây tổng hợp toàn bộ quy trình từ lúc **tiếp nhận một bộ dữ liệu chưa biết gì** đến khi chọn đúng công cụ SPSS trong **9 dạng bài cốt lõi** (cùng dạng bổ sung **Binomial Test**), nêu rõ **tại sao rẽ vào từng nhánh**.

---

## 1. Sơ đồ cây rẽ nhánh tổng quát

```mermaid
flowchart TD
    S0["0. Tiếp nhận bộ dữ liệu chưa biết gì\nKiểm tra biến, thang đo, Missing, cột tần số"]
    W{"Dữ liệu dạng bảng tần số\n(có cột Tanso/Soluong)?"}
    W1["Bật Data → Weight Cases\n(Tại sao: nếu không bật, SPSS đếm số dòng thay vì cỡ mẫu N)"]
    S1["1. Khám phá & Mô tả – Dạng 1: Descriptives / Explore\nMean, Median, S, Variance, IQR, Skewness, Kurtosis, 95% CI\n(Tại sao: luôn nắm bức tranh tổng quát trước khi kiểm định)"]
    Q0{"Mục tiêu chỉ là mô tả\nhoặc ước lượng khoảng?"}
    END0["Dừng ở Dạng 1\nBáo cáo thống kê mô tả / Khoảng tin cậy"]

    T{"2. Xác định loại biến mục tiêu"}

    %% Nhánh ĐỊNH TÍNH
    QL["Biến ĐỊNH TÍNH (Phân loại / Tỉ lệ)"]
    QL_Q{"Số biến định tính\ncần phân tích?"}
    BIN["Dạng bổ sung: Binomial Test\n(Tại sao: 1 biến nhị phân Có/Không,\nso sánh tỉ lệ mẫu với mốc công bố p0)"]
    CHI["Dạng 9: Crosstabs / Chi-Square\n(Tại sao: xét mối liên hệ 2 biến định tính\nhoặc so sánh tỉ lệ giữa các nhóm)"]
    CHI_C{"Điều kiện tần số kỳ vọng\n(<= 20% ô có E < 5, min E >= 1)?"}
    CHI_OK["Đọc Pearson Chi-Square\nNếu Sig. < 0,05 → phân tích Count vs Expected\n& Row % để chỉ ra xu hướng"]
    CHI_NO["Bảng 2x2: đọc Fisher's Exact Test\nBảng lớn: gộp nhóm hoặc xem Likelihood Ratio"]

    %% Nhánh ĐỊNH LƯỢNG
    QT["Biến ĐỊNH LƯỢNG (Liên tục / Thang điểm)"]
    SW["3. Kiểm tra phân phối chuẩn – Dạng 3: Shapiro-Wilk\n(Tại sao: quyết định dùng Tham số hay Phi tham số)"]
    SW_Q{"Sig. Shapiro-Wilk >= 0,05?\n(hoặc mẫu lớn n >= 30 chấp nhận tham số)"}

    %% Nhánh PHI THAM SỐ
    NP["Dạng 7: Kiểm định PHI THAM SỐ về trung vị\n(Tại sao: dữ liệu lệch/không chuẩn hoặc mẫu nhỏ,\nMean dễ bị nhiễu nên so sánh theo thứ hạng/trung vị)"]
    NP1["1 mẫu → One-Sample Wilcoxon Signed-Rank"]
    NP2["2 mẫu ghép cặp → Wilcoxon Signed-Rank / Sign Test"]
    NP3["2 mẫu độc lập → Mann-Whitney U"]
    NP4["Từ 3 nhóm độc lập → Kruskal-Wallis H / Median Test"]

    %% Nhánh THAM SỐ
    P_Q{"Số nhóm & thiết kế mẫu?"}
    T1["Dạng 2: One-Sample T Test\n(Tại sao: 1 mẫu duy nhất, chưa biết sigma,\nso sánh trung bình mẫu với mốc báo cáo mu0)"]
    TP["Dạng 6: Paired-Samples T Test\n(Tại sao: đo cùng 1 đối tượng trước–sau,\nxét hiệu D để loại nhiễu giữa các cá thể)"]

    TI_L["Dạng 4: Kiểm định Levene (2 nhóm độc lập)\n(Tại sao: chọn đúng công thức SE và df)"]
    TI_Q{"Sig. Levene >= 0,05?"}
    TI_EQ["Dạng 5: Independent-Samples T Test\nĐọc hàng Equal variances assumed\n(phương sai gộp, df = n1 + n2 - 2)"]
    TI_NEQ["Dạng 5: Independent-Samples T Test\nĐọc hàng Equal variances not assumed\n(hiệu chỉnh Welch)"]

    AN_L["Dạng 4: Kiểm định Levene (>= 3 nhóm độc lập)\n(Tại sao: kiểm tra giả định đồng nhất phương sai\ntrước khi dùng ANOVA chuẩn và Tukey)"]
    AN["Dạng 8: One-Way ANOVA\n(Tại sao: so sánh >= 3 nhóm cùng lúc,\ntránh phồng sai lầm loại I khi chạy nhiều T-test)"]
    AN_Q{"Sig. ANOVA < 0,05?"}
    AN_NO["Chưa đủ cơ sở bác bỏ H0\nCác nhóm không khác biệt → Dừng"]
    AN_PH["Post Hoc Tukey HSD (nếu Levene >= 0,05)\nhoặc Games-Howell (nếu Levene < 0,05)\n(Tại sao: ANOVA chỉ báo CÓ khác biệt,\nPost Hoc mới chỉ rõ cặp nào khác & nhóm nào cao nhất)"]

    FINAL["4. Quy trình 4 bước & Kết luận thực tiễn\nKiểm tra 1 phía / 2 phía · Dấu MD, t · Đối chiếu 95% CI"]

    S0 --> W
    W -- "Có" --> W1 --> S1
    W -- "Không (dữ liệu sơ cấp)" --> S1
    S1 --> Q0
    Q0 -- "Có" --> END0
    Q0 -- "Không (cần kiểm định)" --> T

    T -- "Định tính" --> QL --> QL_Q
    QL_Q -- "1 biến nhị phân vs p0" --> BIN --> FINAL
    QL_Q -- "2 biến định tính" --> CHI --> CHI_C
    CHI_C -- "Đạt" --> CHI_OK --> FINAL
    CHI_C -- "Không đạt" --> CHI_NO --> FINAL

    T -- "Định lượng" --> QT --> SW --> SW_Q
    SW_Q -- "Không chuẩn (Sig. < 0,05)" --> NP
    NP --> NP1 --> FINAL
    NP --> NP2 --> FINAL
    NP --> NP3 --> FINAL
    NP --> NP4 --> FINAL

    SW_Q -- "Chuẩn (Sig. >= 0,05)" --> P_Q
    P_Q -- "1 mẫu vs mốc mu0" --> T1 --> FINAL
    P_Q -- "2 mẫu ghép cặp" --> TP --> FINAL
    P_Q -- "2 mẫu độc lập" --> TI_L --> TI_Q
    TI_Q -- "Có (đồng nhất)" --> TI_EQ --> FINAL
    TI_Q -- "Không (khác phương sai)" --> TI_NEQ --> FINAL

    P_Q -- ">= 3 nhóm độc lập" --> AN_L --> AN --> AN_Q
    AN_Q -- "Không (Sig. >= 0,05)" --> AN_NO
    AN_Q -- "Có (Sig. < 0,05)" --> AN_PH --> FINAL
```

---

## 2. Giải thích chi tiết từng nhánh – Tại sao dùng?

### Giai đoạn 0 – Kiểm tra cấu trúc dữ liệu trước khi chạy
- **Kiểm tra Variable View & Missing:** Xác định biến nào là **định lượng** (Scale – đo đếm bằng số: thời gian, điểm, năng suất) và biến nào là **định tính** (Nominal/Ordinal – phân loại: giới tính, ca làm việc, mức hút thuốc).
- **Kiểm tra trọng số (`Weight Cases`):** Nếu dữ liệu đã gộp theo bảng tần số (có cột `Tanso`, `Soluong`), **bắt buộc** bật `Data → Weight Cases` trước mọi bước sau; nếu không, SPSS chỉ xem mỗi dòng là $1$ quan sát và mọi kết quả đều sai.

### Giai đoạn 1 – Thống kê mô tả ([Dạng 1 – Descriptives](../Dạng%20bài/Dạng%2001%20-%20Thống%20kê%20mô%20tả%20Descriptives.md))
- **Tại sao luôn làm đầu tiên?** Khi chưa biết gì về bộ dữ liệu, cần biết cỡ mẫu $N$, mức trung tâm (`Mean`, `Median`), độ biến động (`Std. Deviation`, `Variance`, `IQR`), giá trị bất thường (`Min`, `Max`) và độ lệch (`Skewness`, `Kurtosis`).
- **Khi nào dừng ở đây?** Khi bài toán chỉ yêu cầu mô tả đặc trưng mẫu, so sánh độ biến động giữa các nhóm, hoặc **ước lượng khoảng tin cậy** ($95\%$, $99\%$) cho trung bình tổng thể (không kiểm định giả thuyết).

### Giai đoạn 2A – Nhánh biến ĐỊNH TÍNH
| Nhánh | Công cụ SPSS | Tại sao dùng công cụ này? |
|---|---|---|
| 1 biến nhị phân so với tỉ lệ $p_0$ | [Binomial Test](../Dạng%20bài/Dạng%2010%20-%20Kiểm%20định%20tỉ%20lệ%20Binomial%20Test.md) | Biến chỉ chia thành 2 trạng thái (Có/Không, Đạt/Không đạt) nên không có trung bình định lượng; cần so sánh tỉ lệ quan sát $\hat{p}$ với tỉ lệ công bố $p_0$ bằng phân phối nhị thức chính xác (`Exact Sig.`). |
| 2 biến định tính (độc lập / so sánh tỉ lệ) | [Crosstabs / Chi-Square](../Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md) | Cả hai biến đều là phân loại, cần lập bảng chéo $r \times c$ để so sánh tần số thực tế ($O_{ij}$) với tần số kỳ vọng nếu độc lập ($E_{ij}$). Phải kiểm tra điều kiện $\le 20\%$ số ô có $E < 5$ trước khi đọc **Pearson Chi-Square**; nếu có liên hệ, **bắt buộc** đối chiếu `Count` vs `Expected Count` (và `% within Row`) để chỉ ra chiều hướng ảnh hưởng. |

### Giai đoạn 2B – Nhánh biến ĐỊNH LƯỢNG

#### Bước gác cổng: Kiểm tra phân phối chuẩn ([Dạng 3 – Shapiro-Wilk](../Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md))
- **Tại sao phải kiểm tra trước?** Các phép kiểm định tham số (T-test, ANOVA) dựa trên giả định biến định lượng tuân theo phân phối chuẩn (đặc biệt quan trọng khi cỡ mẫu nhỏ $n < 30$).
- **Rẽ nhánh:**
  - $\mathrm{Sig.}_{\text{SW}} \ge 0{,}05$ → **Dữ liệu chuẩn** → đi vào nhánh **Tham số** (có lực kiểm định cao hơn, suy luận trực tiếp trên trung bình $\mu$ và khoảng tin cậy).
  - $\mathrm{Sig.}_{\text{SW}} < 0{,}05$ (và mẫu nhỏ / phân phối lệch mạnh) → chuyển sang nhánh **Phi tham số** ([Dạng 7](../Dạng%20bài/Dạng%2007%20-%20Kiểm%20định%20phi%20tham%20số%20về%20trung%20vị.md)): so sánh theo **thứ hạng / trung vị** vì khi dữ liệu không chuẩn hoặc có ngoại lai, trung bình mẫu $\bar{x}$ dễ bị kéo lệch.

#### Rẽ nhánh trong nhóm THAM SỐ
| Thiết kế mẫu | Công cụ SPSS | Tại sao dùng công cụ này? |
|---|---|---|
| **1 mẫu** so với một con số $\mu_0$ | [Dạng 2 – One-Sample T Test](../Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md) | Chỉ có 1 nhóm mẫu và chưa biết độ lệch chuẩn tổng thể $\sigma$, cần dùng phân phối Student ($t$) để kiểm tra xem trung bình thực tế $\mu$ có khác giá trị báo cáo/thiết kế $\mu_0$ hay không. |
| **2 mẫu ghép cặp** (cùng đối tượng, trước–sau) | [Dạng 6 – Paired-Samples T Test](../Dạng%20bài/Dạng%2006%20-%20So%20sánh%20hai%20trung%20bình%20theo%20cặp%20Paired-Samples%20T%20Test.md) | Hai dãy số đo **phụ thuộc** (trên cùng một nhóm người/đối tượng). Tính trực tiếp trên biến hiệu $D = X_{\text{trước}} - X_{\text{sau}}$ giúp khử sự khác biệt vốn có giữa các cá thể, tăng độ nhạy khi phát hiện hiệu quả cải tiến. |
| **2 mẫu độc lập** (hai nhóm khác nhau) | [Dạng 4 – Levene](../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) → [Dạng 5 – Independent-Samples T Test](../Dạng%20bài/Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) | Hai nhóm hoàn toàn tách biệt nên không thể trừ theo cặp. Phải đọc **Levene trước** để biết phương sai hai nhóm có đồng nhất không: nếu $\mathrm{Sig.}_{\text{Levene}} \ge 0{,}05$ dùng hàng *Equal variances assumed* (phương sai gộp $S_p^2$, $\mathrm{df} = n_1 + n_2 - 2$); nếu $< 0{,}05$ dùng hàng *Equal variances not assumed* (hiệu chỉnh Welch). |
| **Từ 3 nhóm độc lập trở lên** | [Dạng 4 – Levene](../Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) → [Dạng 8 – One-Way ANOVA & Tukey](../Dạng%20bài/Dạng%2008%20-%20ANOVA%20một%20nhân%20tố%20và%20Post%20Hoc%20Tukey.md) | **Tại sao không chạy nhiều Independent T-test từng cặp?** Chạy lặp nhiều cặp sẽ làm tăng xác suất mắc sai lầm loại I (vượt quá $5\%$). **ANOVA** kiểm định đồng thời $H_0: \mu_1 = \dots = \mu_k$ bằng tỉ số phương sai $F = \mathrm{MS}_{\text{giữa}} / \mathrm{MS}_{\text{trong}}$. Khi $\mathrm{Sig.}_{\text{ANOVA}} < 0{,}05$, mới chạy tiếp **Post Hoc Tukey HSD** (nếu phương sai đồng nhất) để biết cụ thể cặp nào khác nhau và nhóm nào cao nhất/thấp nhất. |

### Giai đoạn 3 – Ra quyết định & Kết luận thực tiễn
Áp dụng thống nhất [Quy trình kiểm định 4 bước](03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) cho mọi nhánh kiểm định:
1. Đặt $H_0$ (luôn có dấu `$=$`) và $H_1$ (xác định rõ **1 phía** hay **2 phía** theo câu hỏi đề).
2. Kiểm tra điều kiện phụ (Shapiro-Wilk, Levene, hoặc $E_{ij} \ge 5$).
3. Đọc `Sig.` (nếu 1 phía từ bảng 2 phía thì phải kiểm tra **đúng chiều dấu $t$ / $\mathrm{MD}$** rồi mới chia đôi) và so sánh với $\alpha = 0{,}05$.
4. Ra quyết định thống kê và diễn giải ngược lại ngữ cảnh thực tiễn (kèm đối chiếu khoảng tin cậy $95\%$).

---

Related: [Bản đồ ôn thi (INDEX)](../INDEX.md) · [Quy trình 4 bước](03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) · [Bảng công thức](04%20-%20Bảng%20công%20thức%20cho%20ý%20b.md)
