import React, { useCallback, useState } from 'react';
import { ChevronUp, Layers } from 'lucide-react';

import {
  categoryColor,
  categoryIcon,
  categoryIntro,
} from '@client/src/components/nav/category-meta';
import { Skeleton } from '@client/src/components/ui/skeleton';
import type { NavCategoryStat } from '@shared/api.interface';

interface TopCategoryBrowseProps {
  categories: NavCategoryStat[];
  total: number;
  activeCategory: string;
  loading: boolean;
  onSelect: (category: string) => void;
  onBrowseAll: () => void;
}

const TopCategoryBrowse = ({
  categories,
  total,
  activeCategory,
  loading,
  onSelect,
  onBrowseAll,
}: TopCategoryBrowseProps) => {
  const [expanded, setExpanded] = useState(true);

  const handleToggle = useCallback(() => {
    setExpanded((previous: boolean) => !previous);
  }, []);

  return (
    <section className="rise pt-8" aria-labelledby="top-category-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="top-category-heading"
            className="flex items-center gap-2 font-display text-lg text-foreground"
          >
            <Layers className="size-4 text-muted-foreground" aria-hidden />
            按分类浏览
          </h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            共 {total} 项资源，先挑分类再挑资源
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBrowseAll}
            className="text-[13px] font-medium text-primary transition-opacity hover:opacity-80"
          >
            浏览全部分类
          </button>
          <button
            type="button"
            onClick={handleToggle}
            aria-expanded={expanded}
            aria-controls="top-category-grid"
            className="inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
          >
            {expanded ? '收起' : '展开'}
            <ChevronUp
              className={`size-3.5 transition-transform ${expanded ? '' : 'rotate-180'}`}
              aria-hidden
            />
          </button>
        </div>
      </div>

      {expanded ? (
        <div
          id="top-category-grid"
          className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {loading
            ? Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Skeleton className="size-9 rounded-md" />
                    <Skeleton className="h-[18px] w-12 rounded-sm" />
                  </div>
                  <Skeleton className="mt-3 h-4 w-20" />
                  <Skeleton className="mt-2 h-3 w-full" />
                </div>
              ))
            : categories.map((item: NavCategoryStat) => {
                const active = activeCategory === item.name;
                const Icon = categoryIcon(item.name);
                const color = categoryColor(item.name);
                const intro = categoryIntro(item.name);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelect(item.name)}
                    aria-pressed={active}
                    className={`flex flex-col items-start gap-2.5 rounded-lg border bg-card p-4 text-left transition-colors ${
                      active
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/40 hover:bg-primary/5'
                    }`}
                  >
                    <span className="flex w-full items-start justify-between gap-2">
                      <span
                        className="flex size-9 items-center justify-center rounded-md"
                        style={{
                          backgroundColor: color.soft,
                          color: color.solid,
                        }}
                        aria-hidden
                      >
                        <Icon className="size-[18px]" strokeWidth={1.75} />
                      </span>
                      <span
                        className="tnum rounded-sm px-1.5 py-0.5 text-[11px]"
                        style={{
                          backgroundColor: color.soft,
                          color: color.solid,
                        }}
                      >
                        {item.count} 个
                      </span>
                    </span>
                    <span className="text-[14px] font-semibold text-foreground">
                      {item.name}
                    </span>
                    {intro ? (
                      <span className="text-[12px] leading-relaxed text-muted-foreground">
                        {intro}
                      </span>
                    ) : null}
                  </button>
                );
              })}
        </div>
      ) : null}
    </section>
  );
};

export default TopCategoryBrowse;
