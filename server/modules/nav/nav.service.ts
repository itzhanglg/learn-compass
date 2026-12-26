import { Injectable, Logger } from '@nestjs/common';

import type {
  NavCategoryStat,
  NavDataSource,
  NavOverview,
  NavPlatform,
  NavResourceItem,
  NavResourceList,
  NavResourceQuery,
  NavSort,
} from '@shared/api.interface';

import { NavBaseReader } from './nav-base.reader';
import { mergeRawRecords } from './nav-normalizer';
import { NavSnapshotLoader } from './nav-snapshot.loader';

const CACHE_TTL_MS = 60_000;
const DEFAULT_PAGE_SIZE = 18;
const MAX_PAGE_SIZE = 60;
const LATEST_COUNT = 6;

interface NavDataset {
  source: NavDataSource;
  syncedAt: string;
  items: NavResourceItem[];
  categories: NavCategoryStat[];
  platformCounts: Record<NavPlatform, number>;
  total: number;
  latestAddedOn: string;
}

function toIsoFromShanghai(value: string): string {
  if (!value) return new Date().toISOString();
  const parsed = new Date(`${value.replace(' ', 'T')}+08:00`);
  return Number.isNaN(parsed.getTime())
    ? new Date().toISOString()
    : parsed.toISOString();
}

function hasCode(item: NavResourceItem): number {
  return item.links.some((link: { code: string }) => link.code) ? 1 : 0;
}

function compareLatest(left: NavResourceItem, right: NavResourceItem): number {
  if (left.addedOn !== right.addedOn) {
    return left.addedOn < right.addedOn ? 1 : -1;
  }
  if (left.postedAt !== right.postedAt) {
    return left.postedAt < right.postedAt ? 1 : -1;
  }
  return hasCode(right) - hasCode(left);
}

function compareAsc(left: NavResourceItem, right: NavResourceItem): number {
  if (left.addedOn !== right.addedOn) {
    return left.addedOn < right.addedOn ? -1 : 1;
  }
  if (left.postedAt !== right.postedAt) {
    return left.postedAt < right.postedAt ? -1 : 1;
  }
  return 0;
}

@Injectable()
export class NavService {
  private readonly logger = new Logger(NavService.name);
  private cache: { dataset: NavDataset; at: number } | null = null;
  private inflight: Promise<NavDataset> | null = null;

  constructor(
    private readonly baseReader: NavBaseReader,
    private readonly snapshotLoader: NavSnapshotLoader,
  ) {}

  async getOverview(): Promise<NavOverview> {
    const dataset = await this.getDataset();
    const latest = [...dataset.items]
      .sort(compareLatest)
      .slice(0, LATEST_COUNT);
    return {
      source: dataset.source,
      syncedAt: dataset.syncedAt,
      total: dataset.total,
      categoryCount: dataset.categories.length,
      platformCounts: dataset.platformCounts,
      categories: dataset.categories,
      latest,
      latestAddedOn: dataset.latestAddedOn,
    };
  }

  async listResources(query: NavResourceQuery): Promise<NavResourceList> {
    const dataset = await this.getDataset();
    const keyword = (query.keyword ?? '').trim().toLowerCase();
    const category = (query.category ?? '').trim();
    const platform = query.platform;
    const page = Math.max(1, query.page ?? 1);
    const pageSize = Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, query.pageSize ?? DEFAULT_PAGE_SIZE),
    );

    let filtered = dataset.items;
    if (category) {
      filtered = filtered.filter(
        (item: NavResourceItem) => item.category === category,
      );
    }
    if (platform) {
      filtered = filtered.filter((item: NavResourceItem) =>
        item.links.some(
          (link: { platform: NavPlatform }) => link.platform === platform,
        ),
      );
    }
    if (keyword) {
      filtered = filtered.filter((item: NavResourceItem) =>
        item.title.toLowerCase().includes(keyword),
      );
    }

    const sorted = this.sortItems(filtered, query.sort ?? 'newest');
    const start = (page - 1) * pageSize;
    const items = sorted.slice(start, start + pageSize);
    return {
      items,
      total: sorted.length,
      page,
      pageSize,
      hasMore: start + items.length < sorted.length,
      source: dataset.source,
      syncedAt: dataset.syncedAt,
    };
  }

  private sortItems(items: NavResourceItem[], sort: NavSort): NavResourceItem[] {
    const copied = [...items];
    if (sort === 'title') {
      return copied.sort((left: NavResourceItem, right: NavResourceItem) =>
        left.title.localeCompare(right.title, 'zh-Hans-CN'),
      );
    }
    if (sort === 'oldest') {
      return copied.sort(compareAsc);
    }
    return copied.sort((left: NavResourceItem, right: NavResourceItem) =>
      compareLatest(left, right) === 0 ? compareAsc(left, right) : compareLatest(left, right),
    );
  }

  private async getDataset(): Promise<NavDataset> {
    const cached = this.cache;
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
      return cached.dataset;
    }
    if (!this.inflight) {
      this.inflight = (async () => {
        try {
          const dataset = await this.refreshDataset();
          this.cache = { dataset, at: Date.now() };
          return dataset;
        } finally {
          this.inflight = null;
        }
      })();
    }
    return this.inflight;
  }

  private async refreshDataset(): Promise<NavDataset> {
    try {
      const records = await this.baseReader.load();
      const items = mergeRawRecords(records);
      if (items.length > 0) {
        return this.buildDataset(
          'live',
          new Date().toISOString(),
          items,
        );
      }
      this.logger.warn('数据源未取到资源，回退到内置快照');
    } catch (error) {
      this.logger.warn(
        `数据源读取失败，回退到内置快照：${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
    const snapshot = this.snapshotLoader.load();
    if (snapshot.records.length === 0) {
      this.logger.error('内置快照为空，资源列表将无法展示');
    }
    return this.buildDataset(
      'snapshot',
      toIsoFromShanghai(snapshot.generatedAt),
      mergeRawRecords(snapshot.records),
    );
  }

  private buildDataset(
    source: NavDataSource,
    syncedAt: string,
    items: NavResourceItem[],
  ): NavDataset {
    const total = items.length;
    const platformCounts: Record<NavPlatform, number> = {
      夸克网盘: 0,
      百度网盘: 0,
    };
    const counters = new Map<
      string,
      { count: number; quark: number; baidu: number }
    >();
    let latestAddedOn = '';

    for (const item of items) {
      const hasQuark = item.links.some(
        (link: { platform: NavPlatform }) => link.platform === '夸克网盘',
      );
      const hasBaidu = item.links.some(
        (link: { platform: NavPlatform }) => link.platform === '百度网盘',
      );
      if (hasQuark) platformCounts['夸克网盘'] += 1;
      if (hasBaidu) platformCounts['百度网盘'] += 1;

      const counter = counters.get(item.category) ?? {
        count: 0,
        quark: 0,
        baidu: 0,
      };
      counter.count += 1;
      if (hasQuark) counter.quark += 1;
      if (hasBaidu) counter.baidu += 1;
      counters.set(item.category, counter);

      if (item.addedOn > latestAddedOn) latestAddedOn = item.addedOn;
    }

    const categories: NavCategoryStat[] = [...counters.entries()]
      .map(([name, counter]) => ({
        name,
        count: counter.count,
        quark: counter.quark,
        baidu: counter.baidu,
        ratio: total
          ? Math.round((counter.count / total) * 10000) / 100
          : 0,
      }))
      .sort(
        (left: NavCategoryStat, right: NavCategoryStat) =>
          right.count - left.count ||
          left.name.localeCompare(right.name, 'zh-Hans-CN'),
      );

    return {
      source,
      syncedAt,
      items,
      categories,
      platformCounts,
      total,
      latestAddedOn,
    };
  }
}
