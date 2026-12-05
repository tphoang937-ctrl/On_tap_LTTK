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
| `site.config.mjs` | Địa chỉ trang, base path, URL repo |

## Ghi chú

- Tiến độ học lưu theo trình duyệt, không đồng bộ giữa các máy.
- Tệp PDF (đề gốc, giáo trình) không được chép lên trang: liên kết trỏ sang bản trên GitHub.
- Khi đổi tên một tệp ghi chú, chạy `npm run sync`: script sẽ cảnh báo nếu lộ trình hoặc liên kết nào trỏ tới tệp không còn tồn tại.

## Đưa lên GitHub Pages

Workflow `.github/workflows/deploy-web.yml` build và deploy mỗi lần push lên `main`. Cần bật một lần: **Settings → Pages → Source: GitHub Actions**.
