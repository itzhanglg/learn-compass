import React from 'react';
import { Layers } from 'lucide-react';

import { categoryColor } from '@client/src/components/nav/category-meta';
import { Skeleton } from '@client/src/components/ui/skeleton';
import type { NavCategoryStat } from '@shared/api.interface';

interface CategoryBrowseProps {
  categories: NavCategoryStat[];
  total: number;
  activeCategory: string;
  loading: boolean;
  onSelect: (category: string) => void;
}

const CategoryBrowse = ({
  categories,
  total,
  activeCategory,
  loading,
  onSelect,
}: CategoryBrowseProps) => {
  return (
    <section className="pt-10" aria-labelledby="category-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="category-heading"
            className="flex items-center gap-2 font-display text-lg text-foreground"
          >
            <Layers className="size-4 text-muted-foreground" aria-hidden />
            浏览分类
          </h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            共 {total} 项资源，分布在 {categories.length} 个分类
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelect('')}
          className="text-[13px] font-medium text-primary transition-opacity hover:opacity-80"
        >
          清除分类筛选
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {loading
          ? Array.from({ length: 10 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-[30px] w-[104px] rounded-md"
              />
            ))
          : (
            <>
              <button
                type="button"
                onClick={() => onSelect('')}
                aria-pressed={activeCategory === ''}
                className={`inline-flex h-[30px] items-center gap-1.5 rounded-md border px-2.5 text-[12px] transition-colors ${
                  activeCategory === ''
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5'
                }`}
              >
                全部
                <span className="tnum text-[11px] opacity-70">{total}</span>
              </button>
              {categories.map((item: NavCategoryStat) => {
                const active = activeCategory === item.name;
                const color = categoryColor(item.name);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => onSelect(item.name)}
                    aria-pressed={active}
                    className={`inline-flex h-[30px] items-center gap-1.5 rounded-md border px-2.5 text-[12px] transition-colors ${
                      active
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5'
                    }`}
                  >
                    <span
                      className="size-1.5 rounded-full"
                      style={{
                        backgroundColor: active
                          ? 'var(--background)'
                          : color.solid,
                      }}
                      aria-hidden
                    />
                    {item.name}
                    <span className="tnum text-[11px] opacity-70">
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </>
          )}
      </div>
    </section>
  );
};

export default CategoryBrowse;
