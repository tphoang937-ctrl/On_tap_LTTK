// Biến bài "điền chỗ trống" thành trắc nghiệm A/B/C/D cho từng ô.
//
// Nguồn: các ô `[n]` ________ trong mỗi "## Câu N" và danh sách đáp án trong khối
// <details> cuối câu (định dạng: `[n]` `đáp án` (ghi chú) · `[m]` $công thức$ ...).
// Phương án sai (distractor) được sinh tự động, cố định theo hạt giống, có thể ghi đè
// thủ công trong src/data/fib-overrides.mjs.

import katex from 'katex';
import { FIB_OVERRIDES } from '../src/data/fib-overrides.mjs';

// ---------- hiển thị ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tex = (s) => katex.renderToString(s, { throwOnError: false, output: 'html', strict: 'ignore' });

/** Markdown nội tuyến tối giản: `code`, $math$, *nhấn mạnh* */
function inlineHtml(s) {
  let out = '';
  const re = /`([^`]+)`|\$([^$]+)\$|\*([^*]+)\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(s))) {
    out += esc(s.slice(last, m.index));
    if (m[1] != null) out += m[1].includes('$') ? inlineHtml(m[1]) : `<code>${esc(m[1])}</code>`;
    else if (m[2] != null) out += tex(m[2]);
    else out += `<em>${inlineHtml(m[3])}</em>`;
    last = re.lastIndex;
  }
  return out + esc(s.slice(last));
}

// ---------- phân tích đáp án ----------
/** Trả về { kind: 'text'|'math', value } của token đầu tiên, và phần còn lại (ghi chú) */
function takeMain(s) {
  s = s.trim();
  let m = s.match(/^`([^`]+)`/);
  if (m) {
    const v = m[1];
    return { main: v.includes('$') ? { kind: 'mixed', value: v } : { kind: 'text', value: v }, note: s.slice(m[0].length).trim() };
  }
  m = s.match(/^\$([^$]+)\$/);
  if (m) return { main: { kind: 'math', value: m[1] }, note: s.slice(m[0].length).trim() };
  return { main: { kind: 'text', value: s }, note: '' };
}

function parseAnswers(detailsBlock) {
  const answers = new Map();
  for (const line of detailsBlock.split('\n')) {
    if (!/^\s*-\s*`\[\d+\]`/.test(line)) continue;
    const parts = line.replace(/^\s*-\s*/, '').split(/\s·\s(?=`\[\d+\]`)/);
    for (const part of parts) {
      const m = part.match(/^`\[(\d+)\]`\s*(.*)$/);
      if (!m) continue;
      const { main, note } = takeMain(m[2]);
      // Các giá trị trong ghi chú (vd. `.65`, $p \ge 0{,}7$) là cách viết được chấp nhận: không dùng làm phương án sai
      const alts = [...note.matchAll(/`([^`]+)`|\$([^$]+)\$/g)].map((x) => norm(x[1] ?? x[2]));
      answers.set(Number(m[1]), { ...main, note, alts });
    }
  }
  return answers;
}

const norm = (s) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/−/g, '-')
    .replace(/\{,\}/g, ',');

// ---------- phân loại ----------
const OPS = ['<', '>', '=', '≥', '≤', '≠'];
const NUM_RE = /^[−-]?\d+(?:[.,]\d+)?%?$/;
const isNum = (a) => a.kind === 'text' && NUM_RE.test(a.value.trim());
const toNum = (s) => parseFloat(s.replace('−', '-').replace('%', '').replace(',', '.'));

// Nhóm từ thay thế lẫn nhau (phần tử đầu không có nghĩa gì đặc biệt)
const WORD_GROUPS = [
  ['bác bỏ', 'chưa đủ cơ sở bác bỏ', 'chấp nhận', 'chưa thể kết luận'],
  ['có cơ sở', 'không có cơ sở', 'chưa đủ dữ liệu để đánh giá'],
  ['chứa', 'không chứa'],
  ['1 phía', '2 phía'],
  ['đồng nhất', 'không đồng nhất'],
  ['Equal variances assumed', 'Equal variances not assumed'],
  ['cùng chiều', 'ngược chiều'],
  ['lớn', 'nhỏ', 'bằng'],
  ['tăng', 'giảm', 'không đổi'],
  ['có ảnh hưởng', 'không ảnh hưởng', 'chưa đủ cơ sở kết luận'],
  ['đáng tin cậy', 'không đáng tin', 'chưa thể đánh giá'],
  ['có làm tăng', 'không làm tăng', 'làm giảm'],
  ['có làm thay đổi', 'không làm thay đổi'],
  ['lớn hơn (dài hơn)', 'nhỏ hơn (ngắn hơn)', 'bằng 40 giây'],
  [
    'thỏa mãn điều kiện áp dụng Pearson Chi-Square',
    'không thỏa mãn điều kiện áp dụng Pearson Chi-Square',
    'phải chuyển sang Fisher Exact Test',
  ],
  ['Hút thuốc lá', 'Huyết áp', 'Tần số quan sát', 'Tần số kỳ vọng'],
  ['A', 'B', 'Hai giống như nhau'],
  ['Trước cải tiến − Sau cải tiến', 'Sau cải tiến − Trước cải tiến', 'Trước cải tiến + Sau cải tiến'],
  [
    'Hút thường xuyên – Huyết áp thấp',
    'Không hút thuốc – Huyết áp thấp',
    'Hút ít – Huyết áp thấp',
    'Hút thường xuyên – Huyết áp cao',
  ],
];

// ---------- sinh phương án sai ----------
function seeded(seedStr) {
  let h = 2166136261;
  for (const c of seedStr) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function fmtLike(sample, x) {
  const dec = (sample.split(/[.,]/)[1] ?? '').replace('%', '').length;
  let s = Math.abs(x).toFixed(dec).replace('.', ',');
  if (x < 0) s = (sample.startsWith('−') ? '−' : '-') + s;
  if (sample.endsWith('%')) s += '%';
  return s;
}

function numberDistractors(a, pool) {
  const v = toNum(a.value);
  const cands = [];
  // Số khác trong cùng câu, gần cùng độ lớn trước (lỗi đọc nhầm ô)
  const mag = (x) => Math.log10(Math.abs(x) + 1e-9);
  pool
    .filter(isNum)
    .map((p) => p.value)
    .sort((p, q) => Math.abs(mag(toNum(p)) - mag(v)) - Math.abs(mag(toNum(q)) - mag(v)))
    .forEach((p) => cands.push(p));
  // Biến đổi kiểu bẫy
  const perturb = [];
  if (v === 0) perturb.push(1, 2, 5);
  else if (Number.isInteger(v) && !a.value.match(/[.,]/)) perturb.push(v - 1, v + 1, v * 2, v - 2);
  else if (v > 0 && v < 1) perturb.push(v * 2, v / 2, 1 - v, -v);
  else perturb.push(-v, v * 10, v / 10, v + (v > 0 ? 1 : -1));
  perturb.filter((x) => x !== v).forEach((x) => cands.push(fmtLike(a.value, x)));
  // Bỏ các cách viết khác của cùng giá trị (vd. 0, 0,0 và 0,0%)
  return cands.filter((c) => toNum(c) !== v).map((value) => ({ kind: 'text', value }));
}

const REL_RE = / (=|\\neq|<|>|\\ge|\\le|\\geq|\\leq) /;
const REL_SWAP = ['=', '\\neq', '<', '>', '\\ge', '\\le'];

function mathMutations(s) {
  const out = [];
  const isHypothesis = /^(\\mu|p )/.test(s) && REL_RE.test(s) && s.length < 40;
  if (isHypothesis) {
    // Giả thuyết: đổi dấu quan hệ
    const op = s.match(REL_RE)[1];
    for (const r of REL_SWAP) if (r !== op) out.push(s.replace(REL_RE, ` ${r} `));
    return out;
  }
  const frac = s.match(/\\frac\{((?:[^{}]|\{[^{}]*\})*)\}\{((?:[^{}]|\{[^{}]*\})*)\}/);
  if (s.includes('\\sqrt{')) out.push(s.replace(/\\sqrt\{((?:[^{}]|\{[^{}]*\})*)\}/, '$1'));
  if (frac) out.push(s.replace(frac[0], `\\frac{${frac[2]}}{${frac[1]}}`));
  if (/n - 1/.test(s)) out.push(s.replace('n - 1', 'n + 1'), s.replace('n - 1', 'n'));
  if (/- 2/.test(s)) out.push(s.replace('- 2', '- 1'));
  if (/\(r - 1\)\(c - 1\)/.test(s)) out.push(s.replace('(r - 1)(c - 1)', 'r \\times c'), s.replace('(r - 1)(c - 1)', '(r - 1) + (c - 1)'));
  if (/\(3 - 1\)\(3 - 1\)/.test(s)) out.push(s.replace('(3 - 1)(3 - 1)', '3 \\times 3'), s.replace('(3 - 1)(3 - 1)', '(3 - 1) + (3 - 1)'));
  if (/ - /.test(s) && !frac) {
    const [l, ...r] = s.split(' = ');
    const parts = l.split(' - ');
    if (parts.length === 2) out.push([`${parts[1]} - ${parts[0]}`, ...r].join(' = '));
  }
  if (/\\times 100\\%/.test(s)) out.push(s.replace('\\times 100\\%', ''));
  return out;
}

function distractorsFor(key, a, sectionPool, filePool, ctx) {
  const others = (pool) => pool.filter((p) => p !== a);
  let cands = [];
  const raw = a.value.trim();

  if (ctx.sides) {
    cands = [{ kind: 'text', value: raw === '1' ? '2' : '1' }];
  } else if (FIB_OVERRIDES[key]) {
    cands = FIB_OVERRIDES[key].map((v) => (v.startsWith('$') && v.endsWith('$') ? { kind: 'math', value: v.slice(1, -1) } : { kind: 'text', value: v }));
  } else if (a.kind === 'text' && OPS.includes(raw)) {
    cands = OPS.filter((o) => o !== raw).map((value) => ({ kind: 'text', value }));
  } else if (isNum(a)) {
    cands = numberDistractors(a, others(sectionPool)).concat(numberDistractors(a, others(filePool)));
  } else if (a.kind === 'math') {
    const symbolic = !/\d{2,}|\{,\}/.test(raw);
    const similar = (p) => p.kind === 'math' && !/\d{2,}|\{,\}/.test(p.value) === symbolic;
    cands = [
      ...mathMutations(raw).map((value) => ({ kind: 'math', value })),
      ...others(sectionPool).filter(similar),
      ...others(filePool).filter(similar),
    ];
  } else {
    const group = WORD_GROUPS.find((g) => g.some((w) => norm(w) === norm(raw)));
    const cap = (w) => (/^\p{Lu}/u.test(raw) ? w[0].toUpperCase() + w.slice(1) : w);
    if (group) {
      // Khái niệm đối lập: chỉ lấy trong nhóm (có thể ít hơn 4 phương án)
      cands = group.map((value) => ({ kind: 'text', value: cap(value) }));
    } else {
      const long = raw.split(/\s+/).length > 4;
      const sameShape = (p) =>
        !isNum(p) && p.kind !== 'math' && !OPS.includes(p.value.trim()) && (p.value.split(/\s+/).length > 4) === long;
      cands = others(sectionPool).filter(sameShape);
      if (cands.length < 3) cands = cands.concat(others(filePool).filter(sameShape));
    }
  }

  // Loại trùng với đáp án, với cách viết được chấp nhận, và trùng nhau
  const seen = new Set([norm(raw), ...a.alts]);
  const picked = [];
  for (const c of cands) {
    const n = norm(c.value);
    if (seen.has(n)) continue;
    seen.add(n);
    picked.push(c);
    if (picked.length === 3) break;
  }
  return picked;
}

// ---------- chuyển đổi trang ----------
const BLANK_RE = /`\[(\d+)\]`\s*_{3,}/g;

export function isFillInBlank(frontmatter) {
  return /dien-cho-trong/.test(frontmatter ?? '');
}

export function transformFillInBlank(body, pageKey) {
  const parts = body.split(/^(?=## Câu )/m);
  const head = parts.shift();
  const file = parts.map((sec) => {
    const qm = sec.match(/^## Câu (\d+)/);
    const [main, ...rest] = sec.split('<details>');
    return { sec, q: qm ? qm[1] : '0', main, details: rest.length ? '<details>' + rest.join('<details>') : '', answers: parseAnswers(rest.join('')) };
  });
  const filePool = file.flatMap((f) => [...f.answers.values()]);
  let total = 0;

  const out = file.map(({ q, main, details, answers }) => {
    const sectionPool = [...answers.values()];
    const bank = [];
    const newMain = main.replace(BLANK_RE, (all, n, offset) => {
      const a = answers.get(Number(n));
      if (!a) return all;
      const id = `c${q}-${n}`;
      const key = `${pageKey}/c${q}/${n}`;
      const sides = /^\s*phía/.test(main.slice(offset + all.length));
      const options = [a, ...distractorsFor(key, a, sectionPool, filePool, { sides })];
      const rnd = seeded(key);
      const order = options.map((o, i) => [rnd(), i]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
      const render = (o) => (o.kind === 'math' ? tex('\\displaystyle ' + o.value) : o.kind === 'mixed' ? inlineHtml(o.value) : esc(o.value));
      bank.push(
        `<div class="fib-opts" data-for="${id}" data-answer="${order.indexOf(0)}">` +
          order.map((i, k) => `<button type="button" class="fib-opt" data-i="${k}"><span class="fib-letter">${'ABCD'[k]}</span><span class="fib-text">${render(options[i])}</span></button>`).join('') +
          (a.note ? `<div class="fib-note">${inlineHtml(a.note)}</div>` : '') +
          `</div>`,
      );
      total++;
      return `<span class="fib" data-id="${id}"><button type="button" class="fib-slot" aria-haspopup="listbox" aria-expanded="false"><span class="fib-num">${n}</span><span class="fib-val">chọn</span></button></span>`;
    });
    const toolbar =
      `<div class="fib-bar not-content" data-q="c${q}">` +
      `<button type="button" class="lt-btn" data-fib-check>Kiểm tra Câu ${q}</button>` +
      `<button type="button" class="lt-btn lt-btn--ghost" data-fib-reset>Làm lại</button>` +
      `<span class="fib-score" data-fib-score></span>` +
      `</div>`;
    // Khối HTML: không dòng trống bên trong để Markdown giữ nguyên
    const bankHtml = `<div class="fib-bank" hidden>${bank.join('')}</div>`;
    return `${newMain.trimEnd()}\n\n${bankHtml}\n\n${toolbar}\n\n${details.replace(/Xem đáp án/g, 'Xem đáp án dạng văn bản')}`;
  });

  const intro =
    `\n\n:::tip[Cách làm]\nBấm vào từng ô để chọn đáp án A, B, C hoặc D. Chọn xong cả câu thì bấm **Kiểm tra** để chấm: ô đúng hiện màu xanh, ô sai hiện màu đỏ kèm đáp án đúng. Bật **Chấm ngay khi chọn** nếu muốn biết đúng sai từng ô. Lựa chọn của bạn được lưu trên trình duyệt này.\n:::\n\n` +
    `<div class="fib-top not-content"><span data-fib-progress>0/${total} ô</span><label class="fib-instant"><input type="checkbox" data-fib-instant /> Chấm ngay khi chọn</label></div>\n\n`;

  return { body: head.trimEnd() + intro + out.join(''), total };
}
