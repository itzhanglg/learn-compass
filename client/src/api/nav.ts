import { logger } from '@lark-apaas/client-toolkit/logger';
import { axiosForBackend } from '@lark-apaas/client-toolkit/utils/getAxiosForBackend';

import type {
  NavOverview,
  NavResourceList,
  NavResourceQuery,
} from '@shared/api.interface';

export async function fetchNavOverview(): Promise<NavOverview> {
  try {
    const response = await axiosForBackend<NavOverview>({
      url: '/api/nav/overview',
      method: 'GET',
    });
    if (response.status === 403) {
      throw new Error('当前没有访问资源目录的权限');
    }
    return response.data;
  } catch (error) {
    logger.error('获取资源概览失败', error);
    throw error;
  }
}

export async function fetchNavResources(
  query: NavResourceQuery,
): Promise<NavResourceList> {
  const params: Record<string, string | number> = {};
  if (query.category) params.category = query.category;
  if (query.keyword) params.keyword = query.keyword;
  if (query.platform) params.platform = query.platform;
  if (query.sort) params.sort = query.sort;
  if (query.page) params.page = query.page;
  if (query.pageSize) params.pageSize = query.pageSize;

  try {
    const response = await axiosForBackend<NavResourceList>({
      url: '/api/nav/resources',
      method: 'GET',
      params,
    });
    if (response.status === 403) {
      throw new Error('当前没有访问资源目录的权限');
    }
    return response.data;
  } catch (error) {
    logger.error('获取资源列表失败', error);
    throw error;
  }
}
