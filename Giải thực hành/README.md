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
| 01 | [Ước lượng khoảng cho trung bình (95%, 99%)](Bài%2001%20-%20Ước%20lượng%20trung%20bình/giai.md) | Explore (Descriptives CI) | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 02 | [Kiểm định chuẩn & trung bình một mẫu ($\mu_0 = 30$)](Bài%2002%20-%20Kiểm%20định%20chuẩn%20và%20trung%20bình/giai.md) | Explore (Shapiro-Wilk) + One-Sample T | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 03 | [Kiểm định một phía trung bình – vòng đệm 20 mm](Bài%2003%20-%20Kiểm%20định%20một%20phía%20vòng%20đệm/giai.md) | One-Sample T (1 phía) | `Data-OneSample.sav` | Có tệp · Đủ kết quả |
| 04 | [Kiểm định một phía trung bình – thời gian ngủ SV](Bài%2004%20-%20Kiểm%20định%20một%20phía%20thời%20gian%20ngủ/giai.md) | One-Sample T (1 phía) | `VD2-OneSample-Data.sav` | Có tệp · Đủ kết quả |
| 05 | [So sánh hai trung bình độc lập (Ca ngày/tối & Sáng/chiều)](Bài%2005%20-%20So%20sánh%20hai%20trung%20bình%20độc%20lập/giai.md) | Independent-Samples T + Levene | `VD1.Thoi gian cho-C12.sav`, `VD1.Thoi gian cho-BaCa.sav` | Có tệp · Đủ kết quả |
| 06 | [So sánh trung vị hai mẫu độc lập](Bài%2006%20-%20So%20sánh%20trung%20vị%20độc%20lập/giai.md) | Explore (Shapiro-Wilk) + Mann-Whitney U | `VD1.Thoi gian cho-C12.sav` | Có tệp · Đủ kết quả |
| 07 | [So sánh trung bình theo cặp – đóng học phí](Bài%2007%20-%20So%20sánh%20trung%20bình%20theo%20cặp/giai.md) | Paired-Samples T | `VD3-SV dong hoc phi.sav` | Có tệp · Đủ kết quả |
| 08 | [ANOVA một yếu tố & Tukey – 3 ca làm việc](Bài%2008%20-%20ANOVA%20ba%20ca%20làm%20việc/giai.md) | One-Way ANOVA + Levene + Tukey | `VD1.Thoi gian cho-BaCa.sav` | Có tệp · Đủ kết quả |
| 09 | [ANOVA một yếu tố – 3 giống lúa A, B, C](Bài%2009%20-%20ANOVA%20ba%20giống%20lúa/giai.md) | Shapiro-Wilk + Levene + One-Way ANOVA + Tukey | `VD3-ANOVA-Data.sav` | Có tệp · Đủ kết quả |
| 10 | [Kiểm định tỉ lệ tổng thể – khảo sát sinh viên](Bài%2010%20-%20Kiểm%20định%20tỉ%20lệ%20sinh%20viên/giai.md) | Binomial Test (Get from data / Cut point) | `VD5-Ti le gioi New.sav` | Có tệp · Đủ kết quả |
| 11 | [Kiểm định tỉ lệ tổng thể – khách chờ ≥ 60 giây](Bài%2011%20-%20Kiểm%20định%20tỉ%20lệ%20chờ%20đáng%20kể/giai.md) | Recode / Cut point + Binomial Test | `VD1.Thoi gian cho.sav` | Có tệp · Đủ kết quả |
| 12 | [So sánh tỉ lệ hai tổng thể – Ca ngày vs Ca tối](Bài%2012%20-%20So%20sánh%20hai%20tỉ%20lệ/giai.md) | Recode + Crosstabs / Chi-Square ($2 \times 2$) | `VD1.Thoi gian cho-C12.sav` | Có tệp · Đủ kết quả |
| 13 | [Kiểm định tính độc lập – Hút thuốc & Huyết áp](Bài%2013%20-%20Kiểm%20định%20độc%20lập%20hút%20thuốc/giai.md) | Crosstabs / Chi-Square ($3 \times 3$) | `VD7-Hut thuoc la.sav` | Có tệp · Đủ kết quả |
| 14 | [Kiểm định tính độc lập có tần số – Bình gốm](Bài%2014%20-%20Kiểm%20định%20độc%20lập%20bình%20gốm/giai.md) | Weight Cases + Crosstabs / Chi-Square ($3 \times 3$) | `VD8-San xuat binh gom - Tan so.sav` | Có tệp · Đủ kết quả |

Related: [Bản đồ ôn thi (INDEX)](../INDEX.md) · [README](../README.md)
