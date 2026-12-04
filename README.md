# Ôn tập Lý thuyết thống kê (HP 858006 – ĐH Sài Gòn)

Bộ ghi chú và tài liệu ôn thi học phần **Lý thuyết thống kê** (mã học phần `858006`, Đại học Sài Gòn), được tổ chức theo dạng liên kết chéo — đọc trực tiếp trên GitHub hoặc mở làm vault trên **Obsidian**.

> **Thông tin kỳ thi:** Tự luận · Đề đóng (không dùng tài liệu) · **90 phút** · Đọc và phân tích bảng kết quả xuất từ **SPSS** · Mức ý nghĩa mặc định $\alpha = 0{,}05$.

## Bắt đầu nhanh

Mở **[INDEX.md](INDEX.md)** để xem toàn bộ Bản đồ ôn thi (MOC) với đầy đủ liên kết đến từng chủ đề.

### Lộ trình ôn tập gợi ý

1. **Nắm khung đề thi:** Đọc [Cấu trúc đề thi](Tổng%20quan/01%20-%20Cấu%20trúc%20đề%20thi.md), [Ba dạng yêu cầu cốt lõi (ý a, b, c)](Tổng%20quan/02%20-%20Ba%20dạng%20yêu%20cầu%20cốt%20lõi.md), [Quy trình kiểm định 4 bước](Tổng%20quan/03%20-%20Quy%20trình%20kiểm%20định%204%20bước.md) và [Bảng công thức](Tổng%20quan/04%20-%20Bảng%20công%20thức%20cho%20ý%20b.md).
2. **Học kỹ các dạng bài trọng tâm (`★★★`):** Ưu tiên 6 phép kiểm định xuất hiện trực tiếp trong đề thi gần đây.
3. **Tra cứu chỉ số SPSS:** Ôn cách giải thích từng cột/chỉ số cho ý `a` trong thư mục [`Chỉ số/`](Chỉ%20số/).
4. **Luyện đề và rà bẫy:** Tự giải 2 đề thi thật trong [`Đề thi/`](Đề%20thi/) rồi đối chiếu đáp án cùng [Phân bổ thời gian và mẹo làm bài](Tổng%20quan/05%20-%20Phân%20bổ%20thời%20gian%20và%20mẹo%20làm%20bài.md).

## Cấu trúc thư mục

```text
On_tap_LTTK/
├── INDEX.md            # Bản đồ ôn thi (MOC) liệt kê toàn bộ ghi chú
├── Tổng quan/          # 6 bài: cấu trúc đề, khung ý a/b/c, quy trình 4 bước, công thức, mẹo thi, sơ đồ pipeline
├── Dạng bài/           # 10 bài: hướng dẫn từng phép kiểm định và phân tích SPSS
├── Chỉ số/             # 14 bài: giải thích chi tiết từng chỉ số trong bảng kết quả SPSS
├── Đề thi/             # Đề thi gốc (PDF) và bản tóm tắt đáp án Đề 01, Đề 02 (HK1 2024–2025)
├── Bài thực hành/      # 14 bài thực hành (đề bài + thao tác SPSS + bảng kết quả SPSS)
├── Bộ dữ liệu/         # 24 tệp dữ liệu thực hành SPSS (.sav)
└── Sách-Giáo Trình/    # Giáo trình và bảng phân phối tham khảo
```

## Các dạng bài trọng tâm

### Ưu tiên cao (`★★★` – đã xuất hiện trong đề thi)

| Dạng bài | Mục đích sử dụng |
|---|---|
| [One-Sample T Test](Dạng%20bài/Dạng%2002%20-%20Kiểm%20định%20trung%20bình%20một%20mẫu%20One-Sample%20T%20Test.md) | So sánh trung bình một mẫu với một giá trị báo cáo ($\mu_0$) |
| [Levene's Test](Dạng%20bài/Dạng%2004%20-%20Kiểm%20định%20đồng%20nhất%20phương%20sai%20Levene.md) | Kiểm định đồng nhất phương sai để chọn hàng số liệu |
| [Independent-Samples T Test](Dạng%20bài/Dạng%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập%20Independent-Samples%20T%20Test.md) | So sánh trung bình của hai nhóm độc lập |
| [Paired-Samples T Test](Dạng%20bài/Dạng%2006%20-%20So%20sánh%20hai%20trung%20bình%20theo%20cặp%20Paired-Samples%20T%20Test.md) | So sánh trung bình theo cặp (cùng đối tượng, trước – sau) |
| [Crosstabs / Chi-Square](Dạng%20bài/Dạng%2009%20-%20Kiểm%20định%20độc%20lập%20Crosstabs%20và%20Chi-Square.md) | Kiểm định tính độc lập giữa hai biến định tính |
| [Binomial Test](Dạng%20bài/Dạng%2010%20-%20Kiểm%20định%20tỉ%20lệ%20Binomial%20Test.md) | Kiểm định một tỉ lệ công bố |

### Bổ trợ & mở rộng (`★★` / `★`)

- [Thống kê mô tả theo nhóm (Descriptives)](Dạng%20bài/Dạng%2001%20-%20Thống%20kê%20mô%20tả%20Descriptives.md) `★★`
- [Kiểm định phân phối chuẩn (Shapiro-Wilk)](Dạng%20bài/Dạng%2003%20-%20Kiểm%20định%20phân%20phối%20chuẩn%20Shapiro-Wilk.md) `★★`
- [ANOVA một nhân tố và Post Hoc Tukey](Dạng%20bài/Dạng%2008%20-%20ANOVA%20một%20nhân%20tố%20và%20Post%20Hoc%20Tukey.md) `★★`
- [Kiểm định phi tham số về trung vị](Dạng%20bài/Dạng%2007%20-%20Kiểm%20định%20phi%20tham%20số%20về%20trung%20vị.md) `★`

## Đề thi tham khảo (HK1 2024–2025)

| Đề thi | Nội dung chính | Tóm tắt & đáp án | Đề gốc |
|---|---|---|---|
| **Đề 01** | Binomial, One-Sample T, Paired-Samples T, Chi-Square | [Đề 01 - Giải chi tiết.md](Đề%20thi/Đề%2001%20-%20Giải%20chi%20tiết.md) | [Đề 01 - Đề gốc.pdf](Đề%20thi/Đề%2001%20-%20Đề%20gốc.pdf) |
| **Đề 02** | Independent-Samples T + Levene, One-Sample T, Paired-Samples T, Chi-Square | [Đề 02 - Giải chi tiết.md](Đề%20thi/Đề%2002%20-%20Giải%20chi%20tiết.md) | [Đề 02 - Đề gốc.pdf](Đề%20thi/Đề%2002%20-%20Đề%20gốc.pdf) |

## Bài thực hành SPSS (Đề bài & Lời giải)

Xem danh mục đầy đủ tại **[Bài thực hành/README.md](Bài%20thực%20hành/README.md)** — gồm **14 thư mục lời giải riêng** (để chung ảnh đề gốc và lời giải trong từng thư mục bài), trình bày chi tiết các bước thao tác trên SPSS, bảng kết quả SPSS tính trực tiếp từ [`Bộ dữ liệu/`](Bộ%20dữ%20liệu/) và phân tích kết luận.

## Cách sử dụng

- **Xem trực tiếp trên GitHub:** Duyệt từ [INDEX.md](INDEX.md) hoặc mở từng thư mục tương ứng; các liên kết nội bộ và công thức toán học (LaTeX) đều hiển thị trực tiếp.
- **Mở bằng Obsidian:** Clone repository và mở thư mục `On_tap_LTTK` như một Vault để tận dụng thẻ (`tags`), Graph View và tìm kiếm nhanh theo chỉ số/dạng bài:

```bash
git clone https://github.com/tphoang937-ctrl/On_tap_LTTK.git
```
