import { Inject, Injectable, Logger } from '@nestjs/common';
import {
  BASE_DATABASE,
  type BaseDatabase,
} from '@lark-apaas/fullstack-nestjs-core';
import { getTableColumns, getTableName, is } from 'drizzle-orm';
import { PgTable, type PgColumn } from 'drizzle-orm/pg-core';

import * as baseSchema from '../../database/base';

import {
  extractUrl,
  normalizeDate,
  normalizeDateTime,
  normalizePlatform,
  toPlainText,
} from './nav-normalizer';
import type { NavRawRecord } from './nav.types';

const TITLE_FIELD = '资源标题';
const PLATFORM_FIELD = '网盘平台';
const LINK_FIELD = '分享链接';
const CODE_FIELD = '提取码';
const POSTED_FIELD = '发帖时间';
const ADDED_FIELD = '收录日期';
const TYPE_FIELD = '资源类型';

/** 表 ID 与分类名对照；表里新增的分类表没有对照项时，回退用记录的「资源类型」值。 */
const CATEGORY_LABELS: Record<string, string> = {
  tblltTbETIxpIVC1: 'IT编程',
  tbl1pkVdljVKJOFu: '幼儿启蒙',
  tbl3wX27rTjP86pj: '中小学',
  tbl5bslVpf7C8sbx: '外语学习',
  tbl5Ff0F1stkLU63: '考研',
  tblTY5LnJbyvpRqp: '考公考编',
  tbl6xsdi7JYwVaQf: '考试考证',
  tbl1eGs2JvBQj3gw: '设计剪辑',
  tbl2t2SSL3F4WT2h: '职业技能',
  tbl6GNdvAznZp9pf: '商业财经',
  tbl4RVlNHfQ1PItH: '艺术音乐',
  tbl5wOAwfOasP6ER: '健康心理',
  tbl1dWwywKLKVopp: '电子书籍',
  tbl39G3Eti9boEwn: '纪录片百科',
  tbl6LXbCi5bNsNM0: '其他学习教育',
};

const RECORD_PAGE_SIZE = 500;
const MAX_RECORDS_PER_TABLE = 5000;
const TABLE_CONCURRENCY = 4;

interface ResourceColumns {
  id: PgColumn | null;
  title: PgColumn | null;
  platform: PgColumn | null;
  link: PgColumn | null;
  code: PgColumn | null;
  postedAt: PgColumn | null;
  addedOn: PgColumn | null;
  type: PgColumn | null;
}

interface ResourceTable {
  tableId: string;
  table: PgTable;
  columns: ResourceColumns;
}

interface BaseRow {
  id: unknown;
  title: unknown;
  platform: unknown;
  link: unknown;
  code: unknown;
  postedAt: unknown;
  addedOn: unknown;
  type: unknown;
}

function columnOf(table: PgTable, fieldName: string): PgColumn | null {
  const columns = getTableColumns(table);
  return (
    Object.values(columns).find((column) => column.name === fieldName) ?? null
  );
}

function toFieldText(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return toPlainText(value);
}

@Injectable()
export class NavBaseReader {
  private readonly logger = new Logger(NavBaseReader.name);

  constructor(@Inject(BASE_DATABASE) private readonly base: BaseDatabase) {}

  /** 遍历数据源中所有资源表读取明细；非资源表（无「分享链接」列）自动跳过。 */
  async load(): Promise<NavRawRecord[]> {
    const tables = this.listResourceTables();
    if (tables.length === 0) return [];

    const groups: NavRawRecord[][] = [];
    for (let index = 0; index < tables.length; index += TABLE_CONCURRENCY) {
      const batch = tables.slice(index, index + TABLE_CONCURRENCY);
      const settled = await Promise.allSettled(
        batch.map((entry: ResourceTable) => this.readTable(entry)),
      );
      for (const [batchIndex, result] of settled.entries()) {
        if (result.status === 'fulfilled') {
          groups.push(result.value);
          continue;
        }
        const failed = batch[batchIndex];
        this.logger.error(
          `分类表 ${failed.tableId} 读取失败：${
            result.reason instanceof Error
              ? result.reason.message
              : String(result.reason)
          }`,
        );
      }
    }
    return groups.flat();
  }

  private listResourceTables(): ResourceTable[] {
    const tables: ResourceTable[] = [];
    for (const value of Object.values(baseSchema)) {
      if (!is(value, PgTable)) continue;
      const tableId = getTableName(value);
      if (!tableId.startsWith('tbl')) continue;
      const shared: ResourceColumns = {
        id: columnOf(value, 'id') ?? null,
        title: columnOf(value, TITLE_FIELD) ?? null,
        platform: columnOf(value, PLATFORM_FIELD) ?? null,
        link: columnOf(value, LINK_FIELD) ?? null,
        code: columnOf(value, CODE_FIELD) ?? null,
        postedAt: columnOf(value, POSTED_FIELD) ?? null,
        addedOn: columnOf(value, ADDED_FIELD) ?? null,
        type: columnOf(value, TYPE_FIELD) ?? null,
      };
      if (!shared.title || !shared.link) continue;
      tables.push({ tableId, table: value, columns: shared });
    }
    return tables;
  }

  private async readTable(entry: ResourceTable): Promise<NavRawRecord[]> {
    const records: NavRawRecord[] = [];
    let category = CATEGORY_LABELS[entry.tableId] ?? '';
    let offset = 0;
    while (offset < MAX_RECORDS_PER_TABLE) {
      const rows = await this.selectPage(entry, offset);
      if (rows.length === 0) break;
      for (const row of rows) {
        if (!category && entry.columns.type) {
          category = toFieldText(row.type).trim();
        }
        const record = this.toRawRecord(row, category, entry.tableId);
        if (record) records.push(record);
      }
      if (rows.length < RECORD_PAGE_SIZE) break;
      offset += RECORD_PAGE_SIZE;
    }
    return records;
  }

  private async selectPage(
    entry: ResourceTable,
    offset: number,
  ): Promise<BaseRow[]> {
    const { columns } = entry;
    const rows: Record<string, unknown>[] = await this.base
      .select({
        id: columns.id,
        title: columns.title,
        platform: columns.platform,
        link: columns.link,
        code: columns.code,
        postedAt: columns.postedAt,
        addedOn: columns.addedOn,
        type: columns.type,
      })
      .from(entry.table)
      .limit(RECORD_PAGE_SIZE)
      .offset(offset);
    return rows.map((row: Record<string, unknown>): BaseRow => ({
      id: row.id,
      title: row.title,
      platform: row.platform,
      link: row.link,
      code: row.code,
      postedAt: row.postedAt,
      addedOn: row.addedOn,
      type: row.type,
    }));
  }

  private toRawRecord(
    row: BaseRow,
    category: string,
    tableId: string,
  ): NavRawRecord | null {
    const title = toFieldText(row.title).replace(/\s+/gu, ' ').trim();
    const url = extractUrl(toFieldText(row.link));
    if (!title || !url) return null;
    const platform = normalizePlatform(toFieldText(row.platform), url);
    if (!platform) return null;
    const resolvedCategory = category || '未分类';
    return {
      id: typeof row.id === 'string' && row.id ? row.id : `${tableId}-${url}`,
      title,
      category: resolvedCategory,
      links: [
        {
          platform,
          url,
          code: toFieldText(row.code).trim(),
        },
      ],
      postedAt: normalizeDateTime(toFieldText(row.postedAt)),
      addedOn: normalizeDate(toFieldText(row.addedOn)),
    };
  }
}
