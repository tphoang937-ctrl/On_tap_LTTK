// Đồng bộ ghi chú Markdown ở gốc repo sang web/src/content/docs.
// Nguồn duy nhất vẫn là các file .md ở gốc repo: KHÔNG sửa file sinh ra trong web/.
//
//  - Đổi tên thư mục/tệp tiếng Việt thành slug không dấu
//  - Viết lại liên kết tương đối (.md → URL trang, ảnh/.sav → /files/..., .pdf → GitHub)
//  - Callout kiểu GitHub (> [!NOTE]) → aside của Starlight (:::note)
//  - Khối ```mermaid → <pre class="mermaid"> (vẽ phía trình duyệt)
//  - Sinh src/data/pages.json để lộ trình tra cứu URL/tiêu đề theo đường dẫn nguồn

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE, REPO_URL, REPO_BRANCH } from '../site.config.mjs';
import { ROADMAP } from '../src/data/roadmap.mjs';
import { isFillInBlank, transformFillInBlank } from './fib.mjs';

const WEB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(WEB, '..');
const DOCS = path.join(WEB, 'src/content/docs');
const FILES = path.join(WEB, 'public/files');
const DATA_OUT = path.join(WEB, 'src/data/pages.json');

const SECTIONS = [
  { src: 'Tổng quan', slug: 'tong-quan', label: 'Tổng quan' },
  { src: 'Dạng bài', slug: 'dang-bai', label: 'Dạng bài' },
  { src: 'Chỉ số', slug: 'chi-so', label: 'Chỉ số SPSS' },
  { src: 'Bài thực hành', slug: 'thuc-hanh', label: 'Bài thực hành', nested: true },
  { src: 'Đề thi', slug: 'de-thi', label: 'Đề thi' },
];
const DATASET_DIR = 'Bộ dữ liệu';
const DATASET_SLUG = 'du-lieu';

// Nhãn ngắn cho thanh bên của mục Dạng bài
const DANG_LABELS = {
  '01': 'Thống kê mô tả',
  '02': 'One-Sample T Test',
  '03': 'Shapiro-Wilk',
  '04': 'Levene',
  '05': 'Independent T Test',
  '06': 'Paired T Test',
  '07': 'Phi tham số (trung vị)',
  '08': 'ANOVA + Tukey',
  '09': 'Chi-Square',
  '10': 'Binomial Test',
};

const ASIDES = {
  NOTE: ['note', 'Ghi chú'],
  TIP: ['tip', 'Mẹo'],
  IMPORTANT: ['caution', 'Quan trọng'],
  WARNING: ['caution', 'Cảnh báo'],
  CAUTION: ['danger', 'Thận trọng'],
};

// ---------- tiện ích ----------
const nfc = (s) => s.normalize('NFC');
export function slugify(s) {
  return nfc(s)
    .replace(/[đĐ]/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
const url = (p) => `${BASE}/${p}`.replace(/\/+$/, '') + '/';
const fileUrl = (p) => `${BASE}/files/${p}`;
const rel = (abs) => nfc(path.relative(ROOT, abs).split(path.sep).join('/'));
const githubUrl = (relPath, mode = 'blob') =>
  `${REPO_URL}/${mode}/${REPO_BRANCH}/${relPath.split('/').map(encodeURIComponent).join('/')}`;
const yamlStr = (s) => JSON.stringify(s);
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function rmrf(p) {
  fs.rmSync(p, { recursive: true, force: true });
}
function write(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
const listDir = (dir) => fs.readdirSync(dir).map(nfc).filter((n) => !n.startsWith('.')).sort();

// ---------- 1. Lập bản đồ: tệp nguồn → trang/tài sản ----------
/** key: đường dẫn tương đối (NFC) từ gốc repo */
const pages = new Map(); // rel → { abs, slug, url, label, order, hidden }
const assets = new Map(); // rel → url công khai
const dirs = new Map(); // rel thư mục → url

function addPage(abs, slug, extra = {}) {
  pages.set(rel(abs), { abs, slug, url: url(slug), ...extra });
}

for (const sec of SECTIONS) {
  const secDir = path.join(ROOT, sec.src);
  dirs.set(sec.src, url(sec.slug));
  for (const name of listDir(secDir)) {
    const abs = path.join(secDir, name);
    if (sec.nested && fs.statSync(abs).isDirectory()) {
      // Bài thực hành/<Bài NN - ...>/README.md (+ ảnh)
      const pageSlug = `${sec.slug}/${slugify(name)}`;
      const m = name.match(/^Bài (\d+) - (.+)$/);
      const label = m ? `Bài ${m[1]} · ${m[2]}` : name;
      for (const f of listDir(abs)) {
        const fAbs = path.join(abs, f);
        if (f === 'README.md') addPage(fAbs, pageSlug, { label, order: m ? Number(m[1]) : 99 });
        else if (/\.(jpe?g|png|gif|webp)$/i.test(f)) {
          const ext = path.extname(f).toLowerCase();
          const out = `${pageSlug}/${slugify(path.basename(f, ext))}${ext}`;
          assets.set(rel(fAbs), { url: fileUrl(out), copyTo: path.join(FILES, out), abs: fAbs });
        }
      }
      dirs.set(rel(abs), url(pageSlug));
    } else if (name === 'README.md') {
      addPage(abs, `${sec.slug}`, { label: 'Danh mục', order: 0, isIndex: true });
    } else if (name.endsWith('.md')) {
      const base = name.slice(0, -3);
      let label = base;
      let order = 99;
      let m;
      if (sec.slug === 'dang-bai' && (m = base.match(/^Dạng (\d+) - /))) {
        label = `${Number(m[1])} · ${DANG_LABELS[m[1]] ?? base}`;
        order = Number(m[1]);
      } else if (sec.slug === 'de-thi' && (m = base.match(/^Đề (\d+) - (.+)$/))) {
        label = `Đề ${m[1]} · ${m[2]}`;
        order = Number(m[1]) * 10 + (m[2].startsWith('Bài học') ? 1 : 2);
      } else if ((m = base.match(/^(\d+) - (.+)$/))) {
        label = m[2].replace(' - ', ' – ');
        order = Number(m[1]);
      }
      addPage(abs, `${sec.slug}/${slugify(base)}`, { label, order });
    } else if (name.endsWith('.pdf')) {
      // PDF không chép lên web: liên kết tới bản trên GitHub
      assets.set(rel(abs), { url: githubUrl(rel(abs)) });
    }
  }
}

// Trang gốc
addPage(path.join(ROOT, 'INDEX.md'), 'ban-do', { label: 'Bản đồ ôn thi', order: 0 });
pages.set('README.md', { abs: null, slug: '', url: url('') }); // → trang chủ web

// Bộ dữ liệu: chép .sav, sinh một trang danh sách
const datasets = [];
dirs.set(DATASET_DIR, url(DATASET_SLUG));
for (const f of listDir(path.join(ROOT, DATASET_DIR))) {
  if (!f.endsWith('.sav')) continue;
  const fAbs = path.join(ROOT, DATASET_DIR, f);
  const out = `${DATASET_SLUG}/${slugify(f.slice(0, -4))}.sav`;
  assets.set(rel(fAbs), { url: fileUrl(out), copyTo: path.join(FILES, out), abs: fAbs });
  datasets.push({ name: f, url: fileUrl(out), size: fs.statSync(fAbs).size });
}

// Sách/giáo trình (có bản quyền): chỉ liên kết sang GitHub, không chép
for (const f of listDir(path.join(ROOT, 'Sách-Giáo Trình'))) {
  assets.set(`Sách-Giáo Trình/${f}`, { url: githubUrl(`Sách-Giáo Trình/${f}`) });
}
dirs.set('Sách-Giáo Trình', githubUrl('Sách-Giáo Trình', 'tree'));

// ---------- 2. Chuyển đổi nội dung ----------
const warnings = [];

function resolveTarget(fromRel, target) {
  if (/^([a-z]+:|#|\/)/i.test(target)) return null; // ngoài/tuyệt đối: giữ nguyên
  const [p, hash] = target.split('#');
  let decoded;
  try {
    decoded = decodeURIComponent(p);
  } catch {
    decoded = p;
  }
  const resolved = nfc(path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), decoded))).replace(/\/$/, '');
  const h = hash ? `#${slugify(decodeURIComponent(hash))}` : '';
  if (pages.has(resolved)) return pages.get(resolved).url + h;
  if (assets.has(resolved)) return assets.get(resolved).url;
  if (dirs.has(resolved)) return dirs.get(resolved);
  warnings.push(`${fromRel}: không tìm thấy đích liên kết "${target}"`);
  return null;
}

function convertBody(body, fromRel) {
  const lines = body.split('\n');
  const out = [];
  let fence = null; // ký hiệu fence đang mở
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const fm = line.match(/^\s*(```+|~~~+)(\w*)/);
    if (fence) {
      if (fm && line.trim().startsWith(fence)) fence = null;
      out.push(line);
      continue;
    }
    if (fm) {
      if (fm[2] === 'mermaid') {
        // Gom nội dung tới fence đóng; bỏ dòng trống để khối HTML không bị cắt
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith(fm[1])) buf.push(lines[i++]);
        const code = buf.filter((l) => l.trim()).join('\n').replace(/\\n/g, '<br/>');
        out.push('', `<pre class="mermaid">${escapeHtml(code)}</pre>`, '');
        continue;
      }
      fence = fm[1];
      out.push(line);
      continue;
    }

    // Callout kiểu GitHub/Obsidian
    const cm = line.match(/^>\s?\[!([A-Za-z]+)\][-+]?\s*(.*)$/);
    if (cm) {
      const [type, defTitle] = ASIDES[cm[1].toUpperCase()] ?? ['note', cm[1]];
      const title = cm[2].trim() || defTitle;
      out.push(`:::${type}[${title}]`);
      while (i + 1 < lines.length && /^>/.test(lines[i + 1])) {
        i++;
        out.push(rewriteLinks(lines[i].replace(/^>\s?/, ''), fromRel));
      }
      out.push(':::');
      continue;
    }
    out.push(rewriteLinks(line, fromRel));
  }
  return out.join('\n');
}

function rewriteLinks(line, fromRel) {
  // [text](target) và ![alt](target); bỏ qua phần trong `code`
  return line.replace(/(`[^`]*`)|(!?)\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^)\s]+)\)/g, (all, code, bang, text, target) => {
    if (code) return code;
    const r = resolveTarget(fromRel, target);
    if (r == null) return all;
    return `${bang}[${text}](${r})`;
  });
}

function splitFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return [null, src];
  return [m[1], src.slice(m[0].length)];
}

function convertPage(relPath, info) {
  const src = fs.readFileSync(info.abs, 'utf8').replace(/\r\n/g, '\n');
  let [fm, body] = splitFrontmatter(src);
  // Bỏ H1 đầu tiên: Starlight đã hiển thị title
  let h1 = null;
  body = body.replace(/^\s*# (.+)\n/, (_, t) => {
    h1 = t.trim();
    return '';
  });
  fm = fm ?? '';
  // Bài điền chỗ trống → trắc nghiệm A/B/C/D từng ô
  if (isFillInBlank(fm)) {
    const r = transformFillInBlank(body, info.slug);
    body = r.body;
    info.quizBlanks = r.total;
  }
  if (!/^title:/m.test(fm)) fm = `title: ${yamlStr(h1 ?? info.label ?? relPath)}\n` + fm;
  const titleMatch = fm.match(/^title:\s*(.+)$/m);
  info.title = titleMatch ? titleMatch[1].replace(/^["']|["']$/g, '') : info.label;
  const sidebar = [`sidebar:`];
  if (info.label) sidebar.push(`  label: ${yamlStr(info.label)}`);
  if (info.order != null) sidebar.push(`  order: ${info.order}`);
  // editUrl trỏ về tệp nguồn ở gốc repo (không phải tệp sinh ra)
  fm += `\n${sidebar.join('\n')}\neditUrl: ${yamlStr(githubUrl(relPath, 'edit'))}`;
  return `---\n${fm.trim()}\n---\n\n${convertBody(body, relPath).trim()}\n`;
}

// ---------- 3. Ghi ra đĩa ----------
for (const sec of SECTIONS) rmrf(path.join(DOCS, sec.slug));
rmrf(path.join(DOCS, DATASET_SLUG));
rmrf(path.join(DOCS, 'ban-do.md'));
rmrf(FILES);

for (const [relPath, info] of pages) {
  if (!info.abs) continue;
  const outFile = info.isIndex
    ? path.join(DOCS, info.slug, 'index.md')
    : path.join(DOCS, `${info.slug}.md`);
  write(outFile, convertPage(relPath, info));
}

// Trang giới thiệu cho các mục chưa có README (ẩn khỏi thanh bên)
for (const sec of SECTIONS) {
  const idx = path.join(DOCS, sec.slug, 'index.md');
  if (fs.existsSync(idx)) continue;
  const items = [...pages.values()]
    .filter((p) => p.slug.startsWith(sec.slug + '/'))
    .sort((a, b) => a.order - b.order);
  write(
    idx,
    `---\ntitle: ${yamlStr(sec.label)}\nsidebar:\n  hidden: true\n---\n\n` +
      items.map((p) => `- [${p.title ?? p.label}](${p.url})`).join('\n') +
      '\n',
  );
}

// Trang bộ dữ liệu
write(
  path.join(DOCS, DATASET_SLUG, 'index.md'),
  `---\ntitle: "Bộ dữ liệu SPSS (.sav)"\nsidebar:\n  label: "Bộ dữ liệu"\n---\n\n` +
    `Các tệp dữ liệu dùng trong [Bài thực hành](${url('thuc-hanh')}). Tải về rồi mở bằng SPSS (**File → Open → Data...**).\n\n` +
    `| Tệp | Dung lượng |\n|---|---|\n` +
    datasets.map((d) => `| [\`${d.name}\`](${d.url}) | ${(d.size / 1024).toFixed(1)} KB |`).join('\n') +
    '\n',
);

// Chép tài sản
for (const a of assets.values()) {
  if (!a.copyTo) continue;
  fs.mkdirSync(path.dirname(a.copyTo), { recursive: true });
  fs.copyFileSync(a.abs, a.copyTo);
}

// pages.json cho lộ trình
const pagesJson = {};
for (const [relPath, info] of pages) {
  if (info.abs) pagesJson[relPath] = { url: info.url, title: info.title, label: info.label };
}
write(DATA_OUT, JSON.stringify(pagesJson, null, 2) + '\n');

// Kiểm tra lộ trình trỏ đúng tệp nguồn
for (const stage of ROADMAP) {
  for (const item of stage.items) {
    if (!pagesJson[nfc(item.src)]) warnings.push(`Lộ trình "${stage.title}": không có trang cho "${item.src}"`);
  }
}

const copied = [...assets.values()].filter((a) => a.copyTo).length;
const quizzes = [...pages.values()].filter((p) => p.quizBlanks);
console.log(
  `sync: ${[...pages.values()].filter((p) => p.abs).length} trang, ${copied} tệp đính kèm, ` +
    `${quizzes.length} bài trắc nghiệm (${quizzes.reduce((n, p) => n + p.quizBlanks, 0)} ô).`,
);
if (warnings.length) {
  console.warn(`sync: ${warnings.length} cảnh báo:\n  - ` + warnings.join('\n  - '));
}
