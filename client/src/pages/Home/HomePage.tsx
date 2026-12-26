import React, { useCallback, useMemo, useRef, useState } from 'react';

import CategoryBrowse from '@client/src/components/nav/CategoryBrowse';
import FeaturedSection from '@client/src/components/nav/FeaturedSection';
import ResourceBrowse from '@client/src/components/nav/ResourceBrowse';
import SiteFooter from '@client/src/components/nav/SiteFooter';
import SiteHeader from '@client/src/components/nav/SiteHeader';
import SnapshotNotice from '@client/src/components/nav/SnapshotNotice';
import TopCategoryBrowse from '@client/src/components/nav/TopCategoryBrowse';
import { Button } from '@client/src/components/ui/button';
import { useNavOverview, useNavResources } from '@client/src/hooks/use-nav';
import type {
  NavPlatform,
  NavResourceItem,
  NavSort,
} from '@shared/api.interface';

const HomePage: React.FC = () => {
  const [category, setCategory] = useState('');
  const [keyword, setKeyword] = useState('');
  const [platform, setPlatform] = useState<NavPlatform | ''>('');
  const [sort, setSort] = useState<NavSort>('newest');
  const browseRef = useRef<HTMLDivElement>(null);

  const overviewQuery = useNavOverview();
  const listQuery = useNavResources({ category, keyword, platform, sort });

  const overview = overviewQuery.data;

  const items: NavResourceItem[] = useMemo(
    () =>
      listQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [listQuery.data],
  );

  const scrollToBrowse = useCallback(() => {
    browseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSearch = useCallback(
    (nextKeyword: string, nextCategory: string) => {
      setKeyword(nextKeyword);
      setCategory(nextCategory);
      scrollToBrowse();
    },
    [scrollToBrowse],
  );

  const handleCategorySelect = useCallback(
    (nextCategory: string) => {
      setCategory(nextCategory);
      setPlatform('');
      scrollToBrowse();
    },
    [scrollToBrowse],
  );

  const handleBrowseAll = useCallback(() => {
    setCategory('');
    setKeyword('');
    setPlatform('');
    scrollToBrowse();
  }, [scrollToBrowse]);

  const handleBrowseLatest = useCallback(() => {
    document
      .getElementById('featured-heading')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleClearCategory = useCallback(() => {
    setCategory('');
  }, []);

  const handleBrowseAllCategories = useCallback(() => {
    setCategory('');
    scrollToBrowse();
  }, [scrollToBrowse]);

  const handleClearKeyword = useCallback(() => {
    setKeyword('');
  }, []);

  const handleReset = useCallback(() => {
    setCategory('');
    setKeyword('');
    setPlatform('');
  }, []);

  const handleLoadMore = useCallback(() => {
    if (listQuery.hasNextPage && !listQuery.isFetchingNextPage) {
      void listQuery.fetchNextPage();
    }
  }, [listQuery]);

  const handleRetry = useCallback(() => {
    void listQuery.refetch();
  }, [listQuery]);

  const handleRefreshSource = useCallback(() => {
    void overviewQuery.refetch();
    void listQuery.refetch();
  }, [listQuery, overviewQuery]);

  const source = listQuery.data?.pages[0]?.source ?? overview?.source;
  const syncedAt =
    listQuery.data?.pages[0]?.syncedAt ?? overview?.syncedAt ?? '';
  const total = listQuery.data?.pages[0]?.total ?? 0;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader
        categories={overview?.categories ?? []}
        total={overview?.total ?? 0}
        onSearch={handleSearch}
        onBrowseAll={handleBrowseAll}
      />

      {source === 'snapshot' ? (
        <SnapshotNotice syncedAt={syncedAt} onRetry={handleRefreshSource} />
      ) : null}

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 md:px-6">
        {overviewQuery.isError && !overview ? (
          <div className="mt-10 flex flex-col items-center gap-3 rounded-lg border border-dashed border-border bg-card px-6 py-14 text-center">
            <p className="text-[14px] font-medium text-foreground">
              资源目录加载失败
            </p>
            <p className="text-[12px] text-muted-foreground">
              请稍后重试，或刷新页面重新获取。
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void overviewQuery.refetch()}
            >
              重新加载
            </Button>
          </div>
        ) : (
          <>
            <TopCategoryBrowse
              categories={overview?.categories ?? []}
              total={overview?.total ?? 0}
              activeCategory={category}
              loading={overviewQuery.isLoading}
              onSelect={handleCategorySelect}
              onBrowseAll={handleBrowseAllCategories}
            />

            <FeaturedSection
              items={overview?.latest ?? []}
              latestAddedOn={overview?.latestAddedOn ?? ''}
              loading={overviewQuery.isLoading}
              onCategoryClick={handleCategorySelect}
              onBrowseAll={handleBrowseAll}
            />

            <CategoryBrowse
              categories={overview?.categories ?? []}
              total={overview?.total ?? 0}
              activeCategory={category}
              loading={overviewQuery.isLoading}
              onSelect={handleCategorySelect}
            />

            <div ref={browseRef} className="scroll-mt-[60px]">
              <ResourceBrowse
                items={items}
                total={total}
                overviewTotal={overview?.total ?? 0}
                category={category}
                keyword={keyword}
                platform={platform}
                sort={sort}
                loading={listQuery.isLoading}
                error={listQuery.isError && items.length === 0}
                hasMore={listQuery.hasNextPage}
                loadingMore={listQuery.isFetchingNextPage}
                onPlatformChange={setPlatform}
                onSortChange={setSort}
                onClearCategory={handleClearCategory}
                onClearKeyword={handleClearKeyword}
                onReset={handleReset}
                onLoadMore={handleLoadMore}
                onRetry={handleRetry}
                onCategoryClick={handleCategorySelect}
              />
            </div>
          </>
        )}
      </main>

      <SiteFooter
        total={overview?.total ?? 0}
        categoryCount={overview?.categoryCount ?? 0}
        syncedAt={syncedAt}
        onBrowseAll={handleBrowseAll}
        onBrowseLatest={handleBrowseLatest}
      />
    </div>
  );
};

export default HomePage;
