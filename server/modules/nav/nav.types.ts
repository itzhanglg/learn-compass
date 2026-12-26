import type { NavPlatform } from '@shared/api.interface';

/** 归一化之前的单条网盘记录。 */
export interface NavRawRecord {
  id: string;
  title: string;
  category: string;
  links: { platform: NavPlatform; url: string; code: string }[];
  postedAt: string;
  addedOn: string;
}

/** 一次同步得到的完整数据集（已按分类+标题合并）。 */
export interface NavSnapshotFile {
  generatedAt: string;
  resources: {
    id?: string;
    title?: string;
    category?: string;
    platforms?: string[];
    link?: string;
    code?: string;
    posted_at?: string;
    added_on?: string;
  }[];
}
