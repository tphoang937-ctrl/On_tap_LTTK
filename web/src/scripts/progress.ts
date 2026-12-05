// Lưu tiến độ học trong localStorage của trình duyệt (không cần tài khoản).
// Khoá là đường dẫn trang (có base, có dấu / cuối) hoặc "checkpoint:<id giai đoạn>".

const KEY = 'lttk-progress-v1';
const EVENT = 'lttk-progress';

type Store = Record<string, string>; // khoá → thời điểm đánh dấu (ISO)

export const norm = (p: string) => {
  let s = p;
  try {
    s = decodeURI(p);
  } catch {}
  if (!s.startsWith('checkpoint:') && !s.endsWith('/')) s += '/';
  return s.normalize('NFC');
};

function read(): Store {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}
function save(s: Store) {
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export const isDone = (key: string) => norm(key) in read();

export function setDone(key: string, done: boolean) {
  const s = read();
  if (done) s[norm(key)] = new Date().toISOString();
  else delete s[norm(key)];
  save(s);
}

export function resetAll() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Gọi fn ngay và mỗi khi tiến độ đổi (kể cả từ tab khác). */
export function onProgress(fn: () => void) {
  fn();
  window.addEventListener(EVENT, fn);
  window.addEventListener('storage', (e) => e.key === KEY && fn());
}
