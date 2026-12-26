import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import { fetchNavOverview, fetchNavResources } from '@client/src/api/nav';
import type {
  NavPlatform,
  NavResourceQuery,
  NavSort,
} from '@shared/api.interface';

const PAGE_SIZE = 18;
const REFRESH_INTERVAL_MS = 60_000;
const MAX_READ_RETRIES = 3;

function readHttpStatus(error: unknown): number | null {
  if (typeof error !== 'object' || error === null) return null;
  if ('response' in error) {
    const response = error.response;
    if (
      typeof response === 'object' &&
      response !== null &&
      'status' in response &&
      typeof response.status === 'number'
    ) {
      return response.status;
    }
  }
  if ('status' in error && typeof error.status === 'number') {
    return error.status;
  }
  return null;
}

/** 网关重启、瞬时 5xx 与网络中断重试几次；4xx 与已重试到上限的直接抛给界面。 */
function shouldRetryRead(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_READ_RETRIES) return false;
  const status = readHttpStatus(error);
  if (status === null) return true;
  return status >= 500 || status === 429;
}

function readRetryDelay(attemptIndex: number): number {
  return Math.min(1000 * 2 ** attemptIndex, 4000);
}

export interface NavListFilters {
  category: string;
  keyword: string;
  platform: NavPlatform | '';
  sort: NavSort;
}

export function useNavOverview() {
  return useQuery({
    queryKey: ['nav', 'overview'],
    queryFn: fetchNavOverview,
    staleTime: REFRESH_INTERVAL_MS,
    refetchInterval: REFRESH_INTERVAL_MS,
    retry: shouldRetryRead,
    retryDelay: readRetryDelay,
  });
}

export function useNavResources(filters: NavListFilters) {
  return useInfiniteQuery({
    queryKey: [
      'nav',
      'resources',
      filters.category,
      filters.keyword,
      filters.platform,
      filters.sort,
    ],
    queryFn: ({ pageParam }) => {
      const query: NavResourceQuery = {
        category: filters.category || undefined,
        keyword: filters.keyword || undefined,
        platform: filters.platform || undefined,
        sort: filters.sort,
        page: pageParam,
        pageSize: PAGE_SIZE,
      };
      return fetchNavResources(query);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    retry: shouldRetryRead,
    retryDelay: readRetryDelay,
  });
}

export { PAGE_SIZE };
