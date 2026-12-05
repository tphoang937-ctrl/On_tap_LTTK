// Ghép lộ trình (roadmap.mjs) với danh sách trang do sync-content sinh ra (pages.json)
import { ROADMAP, KIND_LABELS } from './roadmap.mjs';
import pages from './pages.json';

export type Kind = keyof typeof KIND_LABELS;
export interface RoadmapItem {
  url: string;
  title: string;
  label: string;
  kind: Kind;
  kindLabel: string;
}
export interface Stage {
  id: string;
  index: number;
  title: string;
  duration: string;
  goal: string;
  checkpoint: string;
  items: RoadmapItem[];
}

const pageMap = pages as Record<string, { url: string; title: string; label: string }>;

export const STAGES: Stage[] = ROADMAP.map((s, index) => ({
  ...s,
  index,
  items: s.items
    .map((it) => {
      const p = pageMap[it.src.normalize('NFC')];
      if (!p) return null;
      return { url: p.url, title: p.title, label: p.label, kind: it.kind as Kind, kindLabel: KIND_LABELS[it.kind as Kind] };
    })
    .filter((x): x is RoadmapItem => x !== null),
}));

export const FLAT = STAGES.flatMap((stage) => stage.items.map((item, i) => ({ stage, item, pos: i + 1 })));

export const normalizePath = (p: string) => {
  let s = decodeURI(p);
  if (!s.endsWith('/')) s += '/';
  return s.normalize('NFC');
};

export function findInRoadmap(pathname: string) {
  const here = normalizePath(pathname);
  const idx = FLAT.findIndex((f) => normalizePath(f.item.url) === here);
  if (idx < 0) return null;
  return { ...FLAT[idx], next: FLAT[idx + 1] ?? null };
}
