/** 网盘平台。平台标签与筛选都用这一份取值。 */
export const NAV_PLATFORMS = ['夸克网盘', '百度网盘'] as const;
export type NavPlatform = (typeof NAV_PLATFORMS)[number];
export const isNavPlatform = (value: string): value is NavPlatform =>
  (NAV_PLATFORMS as readonly string[]).includes(value);
export const NAV_PLATFORM_LABELS: Record<NavPlatform, string> = {
  夸克网盘: '夸克网盘',
  百度网盘: '百度网盘',
};

/** 资源列表排序。 */
export const NAV_SORTS = ['newest', 'oldest', 'title'] as const;
export type NavSort = (typeof NAV_SORTS)[number];
export const isNavSort = (value: string): value is NavSort =>
  (NAV_SORTS as readonly string[]).includes(value);
export const NAV_SORT_LABELS: Record<NavSort, string> = {
  newest: '最新收录',
  oldest: '最早收录',
  title: '按标题排序',
};

/** live = 运行时从多维表格读取；snapshot = 内置快照兜底。 */
export type NavDataSource = 'live' | 'snapshot';

/** 同一资源在同一网盘下的分享链接。code 为空串表示无需提取码。 */
export interface NavResourceLink {
  platform: NavPlatform;
  url: string;
  code: string;
}

/** 一条资源（同一「分类 + 标题」下的多个网盘链接已合并）。 */
export interface NavResourceItem {
  id: string;
  title: string;
  category: string;
  links: NavResourceLink[];
  /** 发帖时间，格式 YYYY-MM-DD HH:mm:ss，可能为空串 */
  postedAt: string;
  /** 收录日期，格式 YYYY-MM-DD，可能为空串 */
  addedOn: string;
}

export interface NavCategoryStat {
  name: string;
  /** 合并后的资源条数 */
  count: number;
  /** 含夸克网盘链接的条数 */
  quark: number;
  /** 含百度网盘链接的条数 */
  baidu: number;
  /** 占全部资源的百分比，保留两位小数 */
  ratio: number;
}

export interface NavOverview {
  source: NavDataSource;
  /** 数据同步时间（live 为最近一次拉取，snapshot 为快照导出时间），ISO 字符串 */
  syncedAt: string;
  total: number;
  categoryCount: number;
  platformCounts: Record<NavPlatform, number>;
  categories: NavCategoryStat[];
  /** 新近收录的精选资源 */
  latest: NavResourceItem[];
  /** 最近一条收录日期，可能为空串 */
  latestAddedOn: string;
}

export interface NavResourceList {
  items: NavResourceItem[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  source: NavDataSource;
  syncedAt: string;
}

export interface NavResourceQuery {
  category?: string;
  keyword?: string;
  platform?: NavPlatform;
  sort?: NavSort;
  page?: number;
  pageSize?: number;
}
