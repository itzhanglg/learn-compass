import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, LibraryBig, Search } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';
import { Input } from '@client/src/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@client/src/components/ui/select';
import type { NavCategoryStat } from '@shared/api.interface';

const ALL_CATEGORIES = 'all';

interface SiteHeaderProps {
  categories: NavCategoryStat[];
  total: number;
  onSearch: (keyword: string, category: string) => void;
  onBrowseAll: () => void;
}

const SiteHeader = ({
  categories,
  total,
  onSearch,
  onBrowseAll,
}: SiteHeaderProps) => {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(keyword.trim(), category === ALL_CATEGORIES ? '' : category);
  };

  const handleCategoryChange = useCallback((value: string) => {
    setCategory(value);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 md:h-[60px] md:flex-nowrap md:px-6 md:py-0">
        <button
          type="button"
          onClick={handleScrollTop}
          className="flex shrink-0 items-center gap-2.5 text-left"
          aria-label="回到页面顶部"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-foreground text-background">
            <LibraryBig className="size-[18px]" aria-hidden />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[15px] text-foreground">
              学海罗盘
            </span>
            <span className="text-[11px] tracking-wide text-muted-foreground">
              LearnCompass
            </span>
          </span>
        </button>

        <form
          onSubmit={handleSubmit}
          role="search"
          className="order-3 w-full md:order-none md:ml-2 md:w-auto md:max-w-[460px] md:flex-1"
        >
          <div className="flex h-9 items-center gap-1 rounded-md border border-border bg-background pl-1 pr-1 transition-shadow focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/15">
            <Select value={category} onValueChange={handleCategoryChange}>
              <SelectTrigger
                size="sm"
                aria-label="选择搜索分类"
                className="h-7 w-[96px] shrink-0 border-0 bg-transparent px-2 text-[12px] shadow-none focus-visible:ring-0 md:w-[110px]"
              >
                <SelectValue placeholder="全部分类" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={ALL_CATEGORIES}>全部分类</SelectItem>
                {categories.map((item: NavCategoryStat) => (
                  <SelectItem key={item.name} value={item.name}>
                    {item.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="h-4 w-px shrink-0 bg-border" aria-hidden />
            <Search
              className="ml-0.5 size-3.5 shrink-0 text-muted-foreground"
              aria-hidden
            />
            <Input
              ref={inputRef}
              value={keyword}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setKeyword(event.target.value)
              }
              placeholder="搜索资源标题，如 Python、考研英语"
              aria-label="搜索资源标题"
              className="h-7 flex-1 border-0 bg-transparent px-1 text-[13px] shadow-none focus-visible:ring-0"
            />
            <Button type="submit" size="sm" className="h-7 px-3 text-[12px]">
              搜索
            </Button>
          </div>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={onBrowseAll}
            className="hidden text-[13px] text-muted-foreground transition-colors hover:text-primary sm:block"
          >
            全部资源
          </button>
          <span className="hidden items-center gap-1 text-[12px] text-muted-foreground md:flex">
            <span className="tnum font-medium text-foreground">{total}</span>
            条资源
          </span>
          <Button
            size="sm"
            className="h-8"
            onClick={onBrowseAll}
            aria-label="浏览全部资源"
          >
            开始浏览
            <ArrowRight className="size-3.5" aria-hidden />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
