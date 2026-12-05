// Trắc nghiệm điền chỗ trống: bấm ô → chọn A/B/C/D → kiểm tra từng câu.
// HTML do scripts/fib.mjs sinh ra lúc build:
//   .fib[data-id]              ô trong bài (chứa button.fib-slot)
//   .fib-opts[data-for]        phương án của ô (trong .fib-bank ẩn), data-answer = chỉ số đúng
//   .fib-bar[data-q]           thanh Kiểm tra / Làm lại của mỗi câu
//   .fib-top                   tiến độ chung + công tắc "Chấm ngay khi chọn"

interface State {
  picks: Record<string, number>; // id ô → chỉ số phương án đã chọn
  checked: Record<string, boolean>; // id câu (c1, c2…) → đã bấm kiểm tra
  instant: boolean;
}

const KEY = `lttk-fib-v1:${location.pathname}`;
const LETTERS = 'ABCD';

function load(): State {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '');
    return { picks: s.picks ?? {}, checked: s.checked ?? {}, instant: !!s.instant };
  } catch {
    return { picks: {}, checked: {}, instant: false };
  }
}
const state = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

const slots = [...document.querySelectorAll<HTMLElement>('.fib[data-id]')];
const optsOf = (id: string) => document.querySelector<HTMLElement>(`.fib-opts[data-for="${id}"]`)!;
const answerOf = (id: string) => Number(optsOf(id).dataset.answer);
const questionOf = (id: string) => id.split('-')[0];
const revealed = (id: string) => state.checked[questionOf(id)] || (state.instant && id in state.picks);

// ---------- vẽ lại một ô ----------
function renderSlot(el: HTMLElement) {
  const id = el.dataset.id!;
  const btn = el.querySelector<HTMLButtonElement>('.fib-slot')!;
  const val = el.querySelector<HTMLElement>('.fib-val')!;
  const pick = state.picks[id];
  const opts = optsOf(id).querySelectorAll<HTMLElement>('.fib-opt .fib-text');

  el.classList.remove('is-filled', 'is-correct', 'is-wrong', 'is-missing');
  el.querySelector('.fib-fix')?.remove();

  if (pick != null) {
    val.innerHTML = opts[pick].innerHTML;
    el.classList.add('is-filled');
  } else {
    val.textContent = 'chọn';
  }

  if (revealed(id)) {
    const ok = pick === answerOf(id);
    el.classList.add(ok ? 'is-correct' : pick == null ? 'is-missing' : 'is-wrong');
    if (!ok) {
      const fix = document.createElement('span');
      fix.className = 'fib-fix';
      fix.innerHTML = `<span class="fib-fix__label">Đáp án:</span> ${opts[answerOf(id)].innerHTML}`;
      el.append(fix);
    }
    btn.setAttribute('aria-label', `Ô ${id.split('-')[1]}: ${ok ? 'đúng' : 'sai'}`);
  } else {
    btn.setAttribute('aria-label', `Ô ${id.split('-')[1]}: ${pick == null ? 'chưa chọn' : 'đã chọn ' + LETTERS[pick]}`);
  }
}

function renderBar(bar: HTMLElement) {
  const q = bar.dataset.q!;
  const ids = slots.map((s) => s.dataset.id!).filter((id) => questionOf(id) === q);
  const chosen = ids.filter((id) => id in state.picks).length;
  const right = ids.filter((id) => state.picks[id] === answerOf(id)).length;
  const score = bar.querySelector<HTMLElement>('[data-fib-score]')!;
  if (state.checked[q]) {
    score.textContent = `Đúng ${right}/${ids.length} ô` + (right === ids.length ? ' 🎉' : '');
    score.dataset.state = right === ids.length ? 'perfect' : 'done';
  } else {
    score.textContent = `Đã chọn ${chosen}/${ids.length} ô`;
    delete score.dataset.state;
  }
}

function renderTop() {
  const top = document.querySelector<HTMLElement>('.fib-top');
  if (!top) return;
  const chosen = Object.keys(state.picks).length;
  const gradedIds = slots.map((s) => s.dataset.id!).filter(revealed);
  const right = gradedIds.filter((id) => state.picks[id] === answerOf(id)).length;
  top.querySelector('[data-fib-progress]')!.textContent =
    `Đã chọn ${chosen}/${slots.length} ô` + (gradedIds.length ? ` · Đúng ${right}/${gradedIds.length} ô đã chấm` : '');
  top.querySelector<HTMLInputElement>('[data-fib-instant]')!.checked = state.instant;
}

function renderAll() {
  slots.forEach(renderSlot);
  document.querySelectorAll<HTMLElement>('.fib-bar').forEach(renderBar);
  renderTop();
}

// ---------- bảng chọn ----------
const pop = document.createElement('div');
pop.className = 'fib-pop';
pop.setAttribute('role', 'listbox');
pop.hidden = true;
document.body.append(pop);
let openId: string | null = null;

function closePop() {
  if (!openId) return;
  const slot = slots.find((s) => s.dataset.id === openId);
  slot?.querySelector('.fib-slot')?.setAttribute('aria-expanded', 'false');
  pop.hidden = true;
  openId = null;
  slot?.querySelector<HTMLButtonElement>('.fib-slot')?.focus({ preventScroll: true });
}

function placePop(slotEl: HTMLElement) {
  const r = slotEl.querySelector('.fib-slot')!.getBoundingClientRect();
  const vw = document.documentElement.clientWidth;
  const width = Math.min(420, vw - 16);
  pop.style.width = `${width}px`;
  pop.style.left = `${Math.max(8, Math.min(r.left, vw - width - 8))}px`;
  const below = r.bottom + 6;
  const h = pop.offsetHeight;
  pop.style.top = `${below + h > window.innerHeight - 8 && r.top - h - 6 > 8 ? r.top - h - 6 : below}px`;
}

function openPop(slotEl: HTMLElement) {
  const id = slotEl.dataset.id!;
  if (openId === id) return closePop();
  closePop();
  openId = id;
  const src = optsOf(id);
  const show = revealed(id);
  const ans = answerOf(id);
  pop.innerHTML = `<div class="fib-pop__head">Ô ${id.split('-')[1]} · chọn đáp án</div>`;
  src.querySelectorAll<HTMLButtonElement>('.fib-opt').forEach((o, i) => {
    const b = o.cloneNode(true) as HTMLButtonElement;
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', String(state.picks[id] === i));
    if (show && i === ans) b.classList.add('is-answer');
    if (show && state.picks[id] === i && i !== ans) b.classList.add('is-wrong');
    b.addEventListener('click', () => choose(id, i));
    pop.append(b);
  });
  const note = src.querySelector('.fib-note');
  if (note && show) pop.append(note.cloneNode(true));
  pop.hidden = false;
  slotEl.querySelector('.fib-slot')!.setAttribute('aria-expanded', 'true');
  placePop(slotEl);
  pop.querySelector<HTMLButtonElement>('[aria-selected="true"], .fib-opt')?.focus({ preventScroll: true });
}

function choose(id: string, i: number) {
  state.picks[id] = i;
  save();
  const slot = slots.find((s) => s.dataset.id === id)!;
  renderSlot(slot);
  document.querySelectorAll<HTMLElement>(`.fib-bar[data-q="${questionOf(id)}"]`).forEach(renderBar);
  renderTop();
  closePop();
  // Sang ô chưa chọn kế tiếp cho nhanh
  const next = slots.slice(slots.indexOf(slot) + 1).find((s) => !(s.dataset.id! in state.picks));
  next?.querySelector<HTMLButtonElement>('.fib-slot')?.focus({ preventScroll: false });
}

// ---------- sự kiện ----------
slots.forEach((s) => s.querySelector('.fib-slot')!.addEventListener('click', () => openPop(s)));

document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (openId && !pop.contains(t) && !t.closest('.fib-slot')) closePop();
});
document.addEventListener('keydown', (e) => {
  if (!openId) return;
  if (e.key === 'Escape') return closePop();
  const k = e.key.toUpperCase();
  const i = LETTERS.indexOf(k) >= 0 ? LETTERS.indexOf(k) : '1234'.indexOf(e.key);
  const n = optsOf(openId).querySelectorAll('.fib-opt').length;
  if (i >= 0 && i < n) {
    e.preventDefault();
    choose(openId, i);
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const items = [...pop.querySelectorAll<HTMLButtonElement>('.fib-opt')];
    const cur = items.indexOf(document.activeElement as HTMLButtonElement);
    items[(cur + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus();
  }
});
window.addEventListener('scroll', () => {
  const slot = slots.find((s) => s.dataset.id === openId);
  if (slot) placePop(slot);
}, { passive: true });
window.addEventListener('resize', closePop);

document.querySelectorAll<HTMLElement>('.fib-bar').forEach((bar) => {
  const q = bar.dataset.q!;
  bar.querySelector('[data-fib-check]')!.addEventListener('click', () => {
    state.checked[q] = true;
    save();
    renderAll();
    // Đưa tới ô sai đầu tiên của câu
    const firstWrong = slots.find((s) => questionOf(s.dataset.id!) === q && state.picks[s.dataset.id!] !== answerOf(s.dataset.id!));
    firstWrong?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  bar.querySelector('[data-fib-reset]')!.addEventListener('click', () => {
    slots.forEach((s) => questionOf(s.dataset.id!) === q && delete state.picks[s.dataset.id!]);
    delete state.checked[q];
    save();
    renderAll();
  });
});

document.querySelector<HTMLInputElement>('[data-fib-instant]')?.addEventListener('change', (e) => {
  state.instant = (e.target as HTMLInputElement).checked;
  save();
  renderAll();
});

renderAll();
