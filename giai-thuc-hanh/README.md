---
title: "Giải chi tiết các đề thực hành SPSS"
date: 2026-12-01
tags: [lttk, thuc-hanh, spss, moc]
---

# Giải chi tiết các đề thực hành SPSS

Thư mục này chứa **14 folder giải riêng cho từng đề thực hành** (tương ứng 15 ảnh đề trong [`Đề Bài Thực Hành/`](../Đề%20Bài%20Thực%20Hành/)), mỗi bài gồm đầy đủ:
1. Đề bài & liên kết ảnh gốc + tệp `.sav`.
2. **Các bước thao tác chi tiết trên SPSS** (menu, hộp thoại, tùy chọn, bẫy hay gặp).
3. **Bảng kết quả chuẩn SPSS** (tính toán trực tiếp từ tệp `.sav` trong [`Bộ dữ liệu/`](../Bộ%20dữ%20liệu/)).
4. **Phân tích & kết luận kiểm định** theo quy trình 4 bước ($\alpha = 0{,}05$).

## Danh sách 14 bài thực hành

| STT | Folder lời giải | Công cụ SPSS | Tệp dữ liệu (`.sav`) | Trạng thái dữ liệu |
|---:|---|---|---|---|
| 01 | [Ước lượng khoảng cho trung bình (95%, 99%)](bai-01-uoc-luong-trung-binh/giai.md) | Explore (Descriptives CI) | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 02 | [Kiểm định chuẩn & trung bình một mẫu ($\mu_0 = 30$)](bai-02-kiem-dinh-chuan-va-trung-binh/giai.md) | Explore (Shapiro-Wilk) + One-Sample T | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 03 | [Kiểm định một phía trung bình – vòng đệm 20 mm](bai-03-kiem-dinh-mot-phia-vong-dem/giai.md) | One-Sample T (1 phía) | `Data-OneSample.sav` | Chưa có `.sav` *(có ước tính theo bảng khoảng)* |
| 04 | [Kiểm định một phía trung bình – thời gian ngủ SV](bai-04-kiem-dinh-mot-phia-thoi-gian-ngu/giai.md) | One-Sample T (1 phía) | `VD2-OneSample-Data.sav` | Chưa có `.sav` *(đủ thao tác & khung đọc)* |
| 05 | [So sánh hai trung bình độc lập (Ca ngày/tối & Sáng/chiều)](bai-05-so-sanh-hai-trung-binh-doc-lap/giai.md) | Independent-Samples T + Levene | `VD1.Thoi gian cho-C12.sav`, `VD1.Thoi gian cho-BaCa.sav` | Có tệp · Đủ kết quả |
| 06 | [So sánh trung vị hai mẫu độc lập](bai-06-so-sanh-trung-vi-doc-lap/giai.md) | Explore (Shapiro-Wilk) + Mann-Whitney U | `VD1.Thoi gian cho-C12.sav` | Có tệp · Đủ kết quả |
| 07 | [So sánh trung bình theo cặp – đóng học phí](bai-07-so-sanh-trung-binh-theo-cap/giai.md) | Paired-Samples T | `VD3-SV dong hoc phi.sav` | Có tệp · Đủ kết quả |
| 08 | [ANOVA một yếu tố & Tukey – 3 ca làm việc](bai-08-anova-ba-ca-lam-viec/giai.md) | One-Way ANOVA + Levene + Tukey | `VD1.Thoi gian cho-BaCa.sav` | Có tệp · Đủ kết quả |
| 09 | [ANOVA một yếu tố – 3 giống lúa A, B, C](bai-09-anova-ba-giong-lua/giai.md) | Shapiro-Wilk + Levene + One-Way ANOVA + Tukey | `VD3-ANOVA-Data.sav` | Chưa có `.sav` *(đủ thao tác & khung đọc)* |
| 10 | [Kiểm định tỉ lệ tổng thể – khảo sát sinh viên](bai-10-kiem-dinh-ti-le-sinh-vien/giai.md) | Binomial Test (Get from data / Cut point) | `VD5-Ti le gioi New.sav` | Có tệp · Đủ kết quả |
| 11 | [Kiểm định tỉ lệ tổng thể – khách chờ ≥ 60 giây](bai-11-kiem-dinh-ti-le-cho-dang-ke/giai.md) | Recode / Cut point + Binomial Test | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 12 | [So sánh tỉ lệ hai tổng thể – Ca ngày vs Ca tối](bai-12-so-sanh-hai-ti-le/giai.md) | Recode + Crosstabs / Chi-Square ($2 \times 2$) | `VD1.Thoi gian cho-C12.sav` | Có tệp · Đủ kết quả |
| 13 | [Kiểm định tính độc lập – Hút thuốc & Huyết áp](bai-13-kiem-dinh-doc-lap-hut-thuoc/giai.md) | Crosstabs / Chi-Square ($3 \times 3$) | `VD7-Hut thuoc la.sav` | Có tệp · Đủ kết quả |
| 14 | [Kiểm định tính độc lập có tần số – Bình gốm](bai-14-kiem-dinh-doc-lap-binh-gom/giai.md) | Weight Cases + Crosstabs / Chi-Square ($3 \times 3$) | `VD8-San xuat binh gom - Tan so.sav` | Có tệp · Đủ kết quả |

> [!NOTE]
> Có 3 bài thực hành (Bài **03**, **04**, **09**) mà tệp `.sav` tương ứng (`Data-OneSample.sav`, `VD2-OneSample-Data.sav`, `VD3-ANOVA-Data.sav`) chưa có sẵn trong `Bộ dữ liệu/`. Khi bổ sung các tệp `.sav` này, chỉ cần thực hiện đúng hướng dẫn thao tác SPSS trong từng bài và điền số vào khung bảng kết quả.

Related: [Bản đồ ôn thi (INDEX)](../INDEX.md) · [README](../README.md)
