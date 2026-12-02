# Ôn tập Lý thuyết thống kê (HP 858006 – ĐH Sài Gòn)

Bộ ghi chú và tài liệu ôn thi học phần **Lý thuyết thống kê** (mã học phần `858006`, Đại học Sài Gòn), được tổ chức theo dạng liên kết chéo — đọc trực tiếp trên GitHub hoặc mở làm vault trên **Obsidian**.

> **Thông tin kỳ thi:** Tự luận · Đề đóng (không dùng tài liệu) · **90 phút** · Đọc và phân tích bảng kết quả xuất từ **SPSS** · Mức ý nghĩa mặc định $\alpha = 0{,}05$.

## Bắt đầu nhanh

Mở **[INDEX.md](INDEX.md)** để xem toàn bộ Bản đồ ôn thi (MOC) với đầy đủ liên kết đến từng chủ đề.

### Lộ trình ôn tập gợi ý

1. **Nắm khung đề thi:** Đọc [Cấu trúc đề thi](Tổng%20quan/tq-cau-truc-de-thi.md), [Ba dạng yêu cầu cốt lõi (ý a, b, c)](Tổng%20quan/tq-ba-dang-yeu-cau.md), [Quy trình kiểm định 4 bước](Tổng%20quan/tq-quy-trinh-kiem-dinh-4-buoc.md) và [Bảng công thức](Tổng%20quan/tq-bang-cong-thuc.md).
2. **Học kỹ các dạng bài trọng tâm (`★★★`):** Ưu tiên 6 phép kiểm định xuất hiện trực tiếp trong đề thi gần đây.
3. **Tra cứu chỉ số SPSS:** Ôn cách giải thích từng cột/chỉ số cho ý `a` trong thư mục [`Chỉ số/`](Chỉ%20số/).
4. **Luyện đề và rà bẫy:** Tự giải 2 đề thi thật trong [`Đề thi/`](Đề%20thi/) rồi đối chiếu đáp án cùng [Phân bổ thời gian và mẹo làm bài](Tổng%20quan/tq-phan-bo-thoi-gian-va-meo.md).

## Cấu trúc thư mục

```text
On_tap_LTTK/
├── INDEX.md            # Bản đồ ôn thi (MOC) liệt kê toàn bộ ghi chú
├── Tổng quan/          # 5 bài: cấu trúc đề, khung ý a/b/c, quy trình 4 bước, công thức, mẹo thi
├── Dạng bài/           # 10 bài: hướng dẫn từng phép kiểm định và phân tích SPSS
├── Chỉ số/             # 14 bài: giải thích chi tiết từng chỉ số trong bảng kết quả SPSS
├── Đề thi/             # Đề thi gốc (PDF) và bản tóm tắt đáp án Đề 01, Đề 02 (HK1 2024–2025)
├── Giải thực hành/     # 14 folder giải chi tiết đề thực hành (thao tác SPSS + bảng kết quả SPSS)
├── Đề Bài Thực Hành/   # 15 ảnh chụp đề bài thực hành
├── Bộ dữ liệu/         # 24 tệp dữ liệu thực hành SPSS (.sav)
└── Sách-Giáo Trình/    # Giáo trình và bảng phân phối tham khảo
```

## Các dạng bài trọng tâm

### Ưu tiên cao (`★★★` – đã xuất hiện trong đề thi)

| Dạng bài | Mục đích sử dụng |
|---|---|
| [One-Sample T Test](Dạng%20bài/db-02-one-sample-t-test.md) | So sánh trung bình một mẫu với một giá trị báo cáo ($\mu_0$) |
| [Levene's Test](Dạng%20bài/db-04-levene-test.md) | Kiểm định đồng nhất phương sai để chọn hàng số liệu |
| [Independent-Samples T Test](Dạng%20bài/db-05-independent-t-test.md) | So sánh trung bình của hai nhóm độc lập |
| [Paired-Samples T Test](Dạng%20bài/db-06-paired-t-test.md) | So sánh trung bình theo cặp (cùng đối tượng, trước – sau) |
| [Crosstabs / Chi-Square](Dạng%20bài/db-09-chi-square.md) | Kiểm định tính độc lập giữa hai biến định tính |
| [Binomial Test](Dạng%20bài/db-10-binomial-test.md) | Kiểm định một tỉ lệ công bố |

### Bổ trợ & mở rộng (`★★` / `★`)

- [Thống kê mô tả theo nhóm (Descriptives)](Dạng%20bài/db-01-thong-ke-mo-ta.md) `★★`
- [Kiểm định phân phối chuẩn (Shapiro-Wilk)](Dạng%20bài/db-03-shapiro-wilk.md) `★★`
- [ANOVA một nhân tố và Post Hoc Tukey](Dạng%20bài/db-08-anova-tukey.md) `★★`
- [Kiểm định phi tham số về trung vị](Dạng%20bài/db-07-phi-tham-so-trung-vi.md) `★`

## Đề thi tham khảo (HK1 2024–2025)

| Đề thi | Nội dung chính | Tóm tắt & đáp án | Đề gốc |
|---|---|---|---|
| **Đề 01** | Binomial, One-Sample T, Paired-Samples T, Chi-Square | [de-thi-01.md](Đề%20thi/de-thi-01.md) | [de-01.pdf](Đề%20thi/de-01.pdf) |
| **Đề 02** | Independent-Samples T + Levene, One-Sample T, Paired-Samples T, Chi-Square | [de-thi-02.md](Đề%20thi/de-thi-02.md) | [de-02.pdf](Đề%20thi/de-02.pdf) |

## Giải đề thực hành SPSS

Xem danh mục đầy đủ tại **[Giải thực hành/README.md](Giải%20thực%20hành/README.md)** — gồm **14 thư mục lời giải riêng** cho từng đề trong [`Đề Bài Thực Hành/`](Đề%20Bài%20Thực%20Hành/), trình bày chi tiết các bước thao tác trên SPSS, bảng kết quả SPSS tính trực tiếp từ [`Bộ dữ liệu/`](Bộ%20dữ%20liệu/) và phân tích kết luận.

## Cách sử dụng

- **Xem trực tiếp trên GitHub:** Duyệt từ [INDEX.md](INDEX.md) hoặc mở từng thư mục tương ứng; các liên kết nội bộ và công thức toán học (LaTeX) đều hiển thị trực tiếp.
- **Mở bằng Obsidian:** Clone repository và mở thư mục `On_tap_LTTK` như một Vault để tận dụng thẻ (`tags`), Graph View và tìm kiếm nhanh theo chỉ số/dạng bài:

```bash
git clone https://github.com/tphoang937-ctrl/On_tap_LTTK.git
```
