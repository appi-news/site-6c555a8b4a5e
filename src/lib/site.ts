import data from '../data/site.json';

// 讀 src/data/site.json。程式不含任何客戶資料，版型與 core 都只透過這裡取值。

export interface SiteData {
  platform: { siteUrl: string; gaId: string | null; gscToken: string | null };
  fields: Record<string, string>;
  repeats: Record<string, Record<string, string>[]>;
  sections: Record<string, boolean>;
  images: Record<string, string>;
  author: { name: string; title: string; credentials: string[] };
}

export const site = data as unknown as SiteData;

/** 單一文字欄位；沒有值回空字串。 */
export function field(name: string): string {
  return site.fields[name] ?? '';
}

/** 重複群組的資料；max 有給就只取前 max 筆。 */
export function repeat(name: string, max?: number): Record<string, string>[] {
  const items = site.repeats[name] ?? [];
  return max === undefined ? items : items.slice(0, max);
}

/** 區塊是否輸出：沒有被關掉，而且它需要的重複群組至少有一筆。 */
export function sectionOn(id: string, requires?: string): boolean {
  if (site.sections[id] === false) return false;
  return requires === undefined || repeat(requires).length > 0;
}

/** 圖片位置用哪張圖：site.json 有指定就用，否則用版型的範例圖。 */
export function image(slot: string, fallback: string): string {
  return site.images[slot] || fallback;
}

/** 錨點連結：首頁是 #x，其他頁是 /#x。 */
export function navHref(anchor: string, isHome: boolean): string {
  return isHome ? `#${anchor}` : `/#${anchor}`;
}

/** 站內路徑 → 正式網址。 */
export function absoluteUrl(path: string): string {
  return new URL(path, site.platform.siteUrl).href;
}

const HTTPS = 'https:';

/** 只接受 https 網址；其他（含 javascript:、http:）回空字串。 */
export function httpsHref(value: string): string {
  try {
    const url = new URL(value.trim());
    return url.protocol === HTTPS ? url.href : '';
  } catch {
    return '';
  }
}

/** 聯絡方式 → 連結；值不合規回空字串（按鈕就不顯示）。 */
export type ContactKind = 'tel' | 'https' | 'mailto' | 'line';
export const CONTACT_LINKS: { name: string; kind: ContactKind }[] = [
  { name: 'contact.phone', kind: 'tel' },
  { name: 'contact.line', kind: 'line' },
  { name: 'contact.email', kind: 'mailto' },
  { name: 'contact.mapUrl', kind: 'https' },
];

const LINE_ID = /^@?[A-Za-z0-9._-]+$/;
const LINE_OFFICIAL_URL = 'https://line.me/R/ti/p/';
const LINE_PERSONAL_URL = 'https://line.me/ti/p/~';

/** LINE：可以填加好友網址，或 LINE ID（@ 開頭是官方帳號）。 */
export function lineHref(value: string): string {
  if (!LINE_ID.test(value)) return httpsHref(value);
  return value.startsWith('@') ? `${LINE_OFFICIAL_URL}${encodeURIComponent(value)}` : `${LINE_PERSONAL_URL}${value}`;
}

export function contactHref(kind: ContactKind, value: string): string {
  const v = value.trim();
  if (v === '') return '';
  if (kind === 'https') return httpsHref(v);
  if (kind === 'line') return lineHref(v);
  if (kind === 'mailto') return /^[^\s@<>"']+@[^\s@<>"']+$/.test(v) ? `mailto:${v}` : '';
  // 電話：分機（# 之後）不放進連結
  const digits = v.split('#')[0]!.replace(/[^\d+]/g, '');
  return digits === '' ? '' : `tel:${digits}`;
}
