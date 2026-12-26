import React from 'react';
import { ListFilter, SearchX, X } from 'lucide-react';

import ResourceCard from '@client/src/components/nav/ResourceCard';
import { Button } from '@client/src/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@client/src/components/ui/select';
import { Skeleton } from '@client/src/components/ui/skeleton';
import {
  NAV_PLATFORMS,
  NAV_SORTS,
  NAV_SORT_LABELS,
  type NavPlatform,
  type NavResourceItem,
  type NavSort,
} from '@shared/api.interface';

interface ResourceBrowseProps {
  items: NavResourceItem[];
  total: number;
  overviewTotal: number;
  category: string;
  keyword: string;
  platform: NavPlatform | '';
  sort: NavSort;
  loading: boolean;
  error: boolean;
  hasMore: boolean;
  loadingMore: boolean;
  onPlatformChange: (platform: NavPlatform | '') => void;
  onSortChange: (sort: NavSort) => void;
  onClearCategory: () => void;
  onClearKeyword: () => void;
  onReset: () => void;
  onLoadMore: () => void;
  onRetry: () => void;
  onCategoryClick: (category: string) => void;
}

const ResourceBrowse = ({
  items,
  total,
  overviewTotal,
  category,
  keyword,
  platform,
  sort,
  loading,
  error,
  hasMore,
  loadingMore,
  onPlatformChange,
  onSortChange,
  onClearCategory,
  onClearKeyword,
  onReset,
  onLoadMore,
  onRetry,
  onCategoryClick,
}: ResourceBrowseProps) => {
  const filtered = Boolean(category || keyword || platform);
  const shown = items.length;

  return (
    <section
      id="browse"
      className="scroll-mt-[60px] pt-10"
      aria-labelledby="browse-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="browse-heading"
            className="flex items-center gap-2 font-display text-lg text-foreground"
          >
            <ListFilter className="size-4 text-muted-foreground" aria-hidden />
            全部资源
          </h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            同一资源的夸克、百度等多个网盘入口已合并到一张卡片
          </p>
        </div>
        <span className="text-[12px] text-muted-foreground">
          全站共{' '}
          <span className="tnum font-medium text-foreground">
            {overviewTotal}
          </span>{' '}
          项
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5">
        <div
          className="flex flex-wrap items-center gap-1"
          role="group"
          aria-label="按网盘平台筛选"
        >
          <button
            type="button"
            onClick={() => onPlatformChange('')}
            aria-pressed={platform === ''}
            className={`h-7 rounded-sm px-2.5 text-[12px] transition-colors ${
              platform === ''
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            }`}
          >
            全部平台
          </button>
          {NAV_PLATFORMS.map((item: NavPlatform) => (
            <button
              key={item}
              type="button"
              onClick={() => onPlatformChange(item)}
              aria-pressed={platform === item}
              className={`h-7 rounded-sm px-2.5 text-[12px] transition-colors ${
                platform === item
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {filtered ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-[12px] text-muted-foreground"
              onClick={onReset}
            >
              重置筛选
            </Button>
          ) : null}
          <Select
            value={sort}
            onValueChange={(value: string) => onSortChange(value as NavSort)}
          >
            <SelectTrigger
              size="sm"
              aria-label="排序方式"
              className="h-7 w-[124px] text-[12px]"
            >
              <SelectValue placeholder="排序方式" />
            </SelectTrigger>
            <SelectContent>
              {NAV_SORTS.map((item: NavSort) => (
                <SelectItem key={item} value={item}>
                  {NAV_SORT_LABELS[item]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {filtered ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {category ? (
            <button
              type="button"
              onClick={onClearCategory}
              className="inline-flex h-6 items-center gap-1 rounded-sm border border-border bg-card px-2 text-[11px] text-foreground transition-colors hover:border-primary/50"
            >
              分类：{category}
              <X className="size-3" aria-hidden />
            </button>
          ) : null}
          {keyword ? (
            <button
              type="button"
              onClick={onClearKeyword}
              className="inline-flex h-6 items-center gap-1 rounded-sm border border-border bg-card px-2 text-[11px] text-foreground transition-colors hover:border-primary/50"
            >
              关键词：{keyword}
              <X className="size-3" aria-hidden />
            </button>
          ) : null}
          <span className="tnum text-[11px] text-muted-foreground">
            命中 {total} 项
          </span>
        </div>
      ) : null}

      {error ? (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="text-[13px] text-foreground">资源列表加载失败</p>
          <p className="text-[12px] text-muted-foreground">
            请检查网络后重试，或稍后再回来。
          </p>
          <Button type="button" size="sm" variant="outline" onClick={onRetry}>
            重新加载
          </Button>
        </div>
      ) : loading ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start gap-3">
                <Skeleton className="size-9 shrink-0 rounded-md" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-3/4" />
                  <Skeleton className="mt-2 h-3 w-1/2" />
                </div>
              </div>
              <Skeleton className="mt-4 h-8 w-full" />
              <Skeleton className="mt-2 h-3 w-1/3" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-4 flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center">
          <SearchX className="size-8 text-muted-foreground" aria-hidden />
          <p className="text-[13px] font-medium text-foreground">
            当前筛选下没有资源
          </p>
          <p className="text-[12px] text-muted-foreground">
            换个关键词，或清除分类与平台筛选再试一次。
          </p>
          <Button type="button" size="sm" variant="outline" onClick={onReset}>
            清除全部筛选
          </Button>
        </div>
      ) : (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item: NavResourceItem) => (
              <ResourceCard
                key={item.id || `${item.category}-${item.title}`}
                item={item}
                onCategoryClick={onCategoryClick}
              />
            ))}
          </div>
          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="text-[12px] text-muted-foreground">
              已显示 <span className="tnum text-foreground">{shown}</span> /{' '}
              <span className="tnum">{total}</span> 项
            </span>
            {hasMore ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onLoadMore}
                disabled={loadingMore}
                className="h-8 px-4 text-[12px]"
              >
                {loadingMore ? '加载中…' : '加载更多'}
              </Button>
            ) : (
              <span className="text-[12px] text-muted-foreground">
                已经到底了
              </span>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default ResourceBrowse;
