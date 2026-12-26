import React from 'react';
import { LibraryBig } from 'lucide-react';

interface SiteFooterProps {
  total: number;
  categoryCount: number;
  syncedAt: string;
  onBrowseAll: () => void;
  onBrowseLatest: () => void;
}

function formatDay(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

const SiteFooter = ({
  total,
  categoryCount,
  syncedAt,
  onBrowseAll,
  onBrowseLatest,
}: SiteFooterProps) => {
  return (
    <footer className="mt-14 border-t border-border bg-card">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-8 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="max-w-[420px]">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
              <LibraryBig className="size-4" aria-hidden />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[14px] text-foreground">
                学海罗盘
              </span>
              <span className="text-[11px] tracking-wide text-muted-foreground">
                LearnCompass
              </span>
            </span>
          </div>
          <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
            汇总 {categoryCount} 个分类、{total} 项公开学习资源的网盘入口，按收录时间持续更新，便于检索与收藏。
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground">
            资源链接来自公开分享，版权归原作者所有；链接失效属正常情况，请以打开后的页面为准。
          </p>
        </div>

        <div className="flex flex-col gap-2 text-[12px] md:items-end">
          <button
            type="button"
            onClick={onBrowseLatest}
            className="text-left text-muted-foreground transition-colors hover:text-primary md:text-right"
          >
            新近收录
          </button>
          <button
            type="button"
            onClick={onBrowseAll}
            className="text-left text-muted-foreground transition-colors hover:text-primary md:text-right"
          >
            全部资源
          </button>
          <span className="mt-1 text-[11px] text-muted-foreground">
            数据更新于{' '}
            <span className="tnum">{formatDay(syncedAt) || '—'}</span>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
