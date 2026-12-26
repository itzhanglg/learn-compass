import {
  NAV_PLATFORMS,
  type NavPlatform,
  type NavResourceItem,
} from '@shared/api.interface';

import type { NavRawRecord } from './nav.types';

interface PlatformHint {
  keyword: string;
  host: string;
  platform: NavPlatform;
}

const PLATFORM_HINTS: PlatformHint[] = [
  { keyword: '夸克', host: 'pan.quark.cn', platform: '夸克网盘' },
  { keyword: '百度', host: 'pan.baidu.com', platform: '百度网盘' },
];

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** 多维表格字段可能是字符串、数字、富文本片段数组或对象，统一取可读文本。 */
export function toPlainText(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return '';
  if (Array.isArray(value)) {
    return value
      .map((item: unknown) => toPlainText(item))
      .filter((item: string) => item.length > 0)
      .join(' ')
      .trim();
  }
  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    for (const key of ['text', 'name', 'value', 'link', 'url']) {
      const nested = record[key];
      if (typeof nested === 'string' && nested.trim()) return nested.trim();
    }
  }
  return '';
}

/** 从纯链接或 Markdown 链接 [url](url) 中取出 URL。 */
export function extractUrl(raw: string): string {
  const trimmed = raw.trim();
  const markdown = /\]\(\s*(https?:\/\/[^\s)]+)\s*\)/.exec(trimmed);
  const matched = markdown
    ? markdown[1]
    : (/https?:\/\/[^\s]+/.exec(trimmed)?.[0] ?? '');
  return matched.replace(/[),.;，。]+$/u, '');
}

export function normalizePlatform(
  raw: string,
  url: string,
): NavPlatform | null {
  for (const hint of PLATFORM_HINTS) {
    if (url.includes(hint.host)) return hint.platform;
  }
  for (const hint of PLATFORM_HINTS) {
    if (raw.includes(hint.keyword)) return hint.platform;
  }
  return null;
}

export function normalizeDate(raw: string): string {
  const text = raw.trim();
  if (/^\d{10,13}$/u.test(text)) {
    const ms = Number(text) < 1e12 ? Number(text) * 1000 : Number(text);
    return formatShanghaiDate(new Date(ms));
  }
  const matched = /(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/u.exec(text);
  if (!matched) return '';
  return `${matched[1]}-${pad(Number(matched[2]))}-${pad(Number(matched[3]))}`;
}

export function normalizeDateTime(raw: string): string {
  const date = normalizeDate(raw);
  if (!date) return '';
  const time = /(\d{1,2}):(\d{2})(?::(\d{2}))?/u.exec(raw);
  if (!time) return `${date} 00:00:00`;
  return `${date} ${pad(Number(time[1]))}:${time[2]}:${time[3] ?? '00'}`;
}

export function formatShanghaiDate(date: Date): string {
  const shifted = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}`;
}

export function formatShanghaiDateTime(date: Date): string {
  const shifted = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  return `${formatShanghaiDate(date)} ${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}`;
}

function sortLinks(item: NavResourceItem): void {
  item.links.sort(
    (left, right) =>
      NAV_PLATFORMS.indexOf(left.platform) -
      NAV_PLATFORMS.indexOf(right.platform),
  );
}

/** 同一「分类 + 标题」的多条网盘记录合并为一条资源。 */
export function mergeRawRecords(records: NavRawRecord[]): NavResourceItem[] {
  const merged = new Map<string, NavResourceItem>();
  for (const record of records) {
    const title = record.title.replace(/\s+/gu, ' ').trim();
    if (!title || record.links.length === 0) continue;
    const key = `${record.category}\u0000${title}`;
    const existing = merged.get(key);
    if (!existing) {
      merged.set(key, {
        id: record.id,
        title,
        category: record.category,
        links: record.links.map((link) => ({ ...link })),
        postedAt: record.postedAt,
        addedOn: record.addedOn,
      });
      continue;
    }
    for (const link of record.links) {
      const samePlatform = existing.links.find(
        (item: { platform: NavPlatform }) => item.platform === link.platform,
      );
      if (!samePlatform) {
        existing.links.push({ ...link });
      } else if (!samePlatform.code && link.code) {
        samePlatform.code = link.code;
        samePlatform.url = link.url;
      }
    }
    if (record.postedAt > existing.postedAt) existing.postedAt = record.postedAt;
    if (record.addedOn > existing.addedOn) existing.addedOn = record.addedOn;
  }
  const items = [...merged.values()];
  items.forEach(sortLinks);
  return items;
}
