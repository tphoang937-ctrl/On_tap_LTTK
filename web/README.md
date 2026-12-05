# Trang web ôn tập (Astro + Starlight)

Trang web học tập dựng từ các ghi chú Markdown ở gốc repo. **Nguồn duy nhất vẫn là các tệp `.md` ở gốc repo**: các trang trong `src/content/docs/` (trừ `index.mdx` và `lo-trinh.mdx`) và các tệp trong `public/files/` được sinh tự động mỗi lần chạy, nên đừng sửa ở đó.

## Chạy trên máy

```bash
cd web
npm install
npm run dev        # đồng bộ ghi chú rồi mở http://localhost:4321/On_tap_LTTK/
npm run build      # đồng bộ + build ra web/dist
npm run preview    # xem bản build
```

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `scripts/sync-content.mjs` | Chép ghi chú sang `src/content/docs`, đổi tên thành slug không dấu, viết lại liên kết, chuyển callout `> [!NOTE]` và khối mermaid |
| `src/data/roadmap.mjs` | **Lộ trình 7 giai đoạn**: sửa ở đây để đổi thứ tự học, mục tiêu, câu tự kiểm tra |
| `src/components/Roadmap.astro` | Trang lộ trình có ô đánh dấu và thanh tiến độ |
| `src/components/Footer.astro` | Hộp "Đánh dấu đã học / Tiếp theo" ở cuối mỗi bài, dấu ✓ trên thanh bên, vẽ sơ đồ mermaid |
| `src/scripts/progress.ts` | Lưu tiến độ trong `localStorage` của trình duyệt |
| `scripts/fib.mjs` | Biến bài điền chỗ trống (tag `dien-cho-trong`) thành trắc nghiệm A/B/C/D, tự sinh phương án sai |
| `src/data/fib-overrides.mjs` | Ghi đè phương án sai cho ô nào tự sinh chưa hợp lý |
| `src/scripts/fib.ts` | Bảng chọn, chấm điểm từng câu, lưu lựa chọn trên trình duyệt |
| `site.config.mjs` | Địa chỉ trang, base path, URL repo |

## Trắc nghiệm điền chỗ trống

Mọi ghi chú có tag `dien-cho-trong` đều được chuyển thành trắc nghiệm: mỗi ô `` `[n]` ________ `` thành một nút chọn, đáp án đúng lấy từ danh sách `` `[n]` `đáp án` `` trong khối `<details>` cuối mỗi câu. Phương án sai được sinh tự động:

- **Số:** các số khác trong cùng câu (lỗi đọc nhầm ô SPSS), cùng các bẫy như n−1/n+1 hay Sig. nhân đôi/chia đôi.
- **Dấu so sánh, cặp từ đối lập** (bác bỏ / chưa đủ cơ sở bác bỏ…): lấy trong nhóm từ tương ứng.
- **Giả thuyết:** đổi dấu quan hệ. **Công thức:** bỏ căn, đảo tử/mẫu, n−1 → n+1…
- Giá trị ghi trong ghi chú đáp án (ví dụ `(.65)`) được coi là cách viết đúng, không bao giờ thành phương án sai.

Ô nào có phương án chưa hợp lý thì thêm vào `src/data/fib-overrides.mjs`.

## Ghi chú

- Tiến độ học lưu theo trình duyệt, không đồng bộ giữa các máy.
- Tệp PDF (đề gốc, giáo trình) không được chép lên trang: liên kết trỏ sang bản trên GitHub.
- Khi đổi tên một tệp ghi chú, chạy `npm run sync`: script sẽ cảnh báo nếu lộ trình hoặc liên kết nào trỏ tới tệp không còn tồn tại.

## Đưa lên GitHub Pages

Workflow `.github/workflows/deploy-web.yml` build và deploy mỗi lần push lên `main`. Cần bật một lần: **Settings → Pages → Source: GitHub Actions**.
