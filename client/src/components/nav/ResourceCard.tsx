import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { toast } from 'sonner';

import { categoryColor, categoryIcon } from '@client/src/components/nav/category-meta';
import type { NavResourceItem, NavResourceLink } from '@shared/api.interface';
import { UniversalLink } from '@lark-apaas/client-toolkit/components/UniversalLink';

interface CodeStubProps {
  code: string;
  platform: string;
}

const CodeStub = ({ code, platform }: CodeStubProps) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success(`已复制${platform}提取码`);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      toast.error('复制失败，请手动选中提取码');
    }
  }, [code, platform]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`复制${platform}提取码 ${code}`}
      className="code-stub inline-flex items-center gap-1 rounded-sm border border-dashed border-marker/45 bg-marker-soft px-1.5 py-[1px] text-[11px] font-medium text-marker transition-colors hover:border-marker"
    >
      {code}
      {copied ? (
        <Check className="size-3" aria-hidden />
      ) : (
        <Copy className="size-3 opacity-60" aria-hidden />
      )}
    </button>
  );
};

interface PlatformRowProps {
  link: NavResourceLink;
  title: string;
}

const PLATFORM_STYLES: Record<string, { color: string; background: string }> = {
  夸克网盘: {
    color: 'var(--platform-quark)',
    background: 'var(--platform-quark-soft)',
  },
  百度网盘: {
    color: 'var(--platform-baidu)',
    background: 'var(--platform-baidu-soft)',
  },
};

const PlatformRow = ({ link, title }: PlatformRowProps) => {
  const style = PLATFORM_STYLES[link.platform] ?? {
    color: 'var(--muted-foreground)',
    background: 'var(--secondary)',
  };
  return (
    <div className="flex items-center justify-between gap-2 rounded-md bg-secondary/60 px-2.5 py-1.5">
      <span
        className="inline-flex items-center gap-1.5 rounded-sm px-1.5 py-[1px] text-[11px] font-medium"
        style={{ color: style.color, backgroundColor: style.background }}
      >
        {link.platform}
      </span>
      <span className="flex items-center gap-1.5">
        {link.code ? (
          <CodeStub code={link.code} platform={link.platform} />
        ) : (
          <span className="text-[11px] text-muted-foreground">无需提取码</span>
        )}
        <UniversalLink
          to={link.url}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`在${link.platform}打开「${title}」`}
          className="inline-flex size-6 items-center justify-center rounded text-primary transition-colors hover:bg-primary/10"
        >
          <ArrowUpRight className="size-3.5" aria-hidden />
        </UniversalLink>
      </span>
    </div>
  );
};

interface ResourceCardProps {
  item: NavResourceItem;
  highlight?: boolean;
  onCategoryClick?: (category: string) => void;
}

const ResourceCard = ({
  item,
  highlight = false,
  onCategoryClick,
}: ResourceCardProps) => {
  const Icon = categoryIcon(item.category);
  const color = categoryColor(item.category);

  return (
    <article
      className={`card-lift flex h-full flex-col rounded-lg border bg-card ${
        highlight ? 'border-border p-5' : 'border-border p-4'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-md"
          style={{ backgroundColor: color.soft }}
        >
          <Icon className="size-[18px]" style={{ color: color.solid }} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="break-words text-[14px] font-semibold leading-[1.5] text-foreground">
            {item.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
            {onCategoryClick ? (
              <button
                type="button"
                onClick={() => onCategoryClick(item.category)}
                className="inline-flex items-center gap-1 rounded-sm transition-colors hover:text-primary"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: color.solid }}
                  aria-hidden
                />
                {item.category}
              </button>
            ) : (
              <span className="inline-flex items-center gap-1">
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: color.solid }}
                  aria-hidden
                />
                {item.category}
              </span>
            )}
            <span aria-hidden>·</span>
            <span className="tnum">
              {item.addedOn ? `收录 ${item.addedOn}` : '收录日期未知'}
            </span>
          </div>
        </div>
        {highlight ? (
          <span className="shrink-0 rounded-sm bg-marker-soft px-1.5 py-[1px] text-[11px] font-medium text-marker">
            新收录
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-col gap-1.5">
        {item.links.map((link: NavResourceLink) => (
          <PlatformRow
            key={`${link.platform}-${link.url}`}
            link={link}
            title={item.title}
          />
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2.5 text-[11px] text-muted-foreground">
        <span className="tnum truncate">
          {item.postedAt ? `发帖 ${item.postedAt}` : '发帖时间未知'}
        </span>
        <span className="shrink-0">
          {item.links.length > 1 ? `${item.links.length} 个网盘入口` : '单入口'}
        </span>
      </div>
    </article>
  );
};

export default ResourceCard;
