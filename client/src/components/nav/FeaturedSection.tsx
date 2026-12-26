import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

import ResourceCard from '@client/src/components/nav/ResourceCard';
import { Skeleton } from '@client/src/components/ui/skeleton';
import type { NavResourceItem } from '@shared/api.interface';

interface FeaturedSectionProps {
  items: NavResourceItem[];
  latestAddedOn: string;
  loading: boolean;
  onCategoryClick: (category: string) => void;
  onBrowseAll: () => void;
}

const FeaturedSection = ({
  items,
  latestAddedOn,
  loading,
  onCategoryClick,
  onBrowseAll,
}: FeaturedSectionProps) => {
  return (
    <section className="rise pt-8" aria-labelledby="featured-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="featured-heading"
            className="flex items-center gap-2 font-display text-lg text-foreground"
          >
            <Sparkles className="size-4 text-marker" aria-hidden />
            新近收录
          </h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            最近入库的资源，按收录日期倒序排列
            {latestAddedOn ? ` · 最新一批 ${latestAddedOn}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseAll}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-primary transition-opacity hover:opacity-80"
        >
          查看全部资源
          <ArrowRight className="size-3.5" aria-hidden />
        </button>
      </div>

      {loading ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-start gap-3">
                <Skeleton className="size-9 shrink-0 rounded-md" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-2/3" />
                  <Skeleton className="mt-2 h-3 w-1/2" />
                </div>
              </div>
              <Skeleton className="mt-4 h-8 w-full" />
              <Skeleton className="mt-2 h-8 w-full" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="mt-4 rounded-lg border border-dashed border-border bg-card px-6 py-10 text-center text-[13px] text-muted-foreground">
          暂时还没有新收录的资源，稍后再来看看。
        </div>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item: NavResourceItem) => (
            <ResourceCard
              key={item.id || `${item.category}-${item.title}`}
              item={item}
              highlight
              onCategoryClick={onCategoryClick}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedSection;
