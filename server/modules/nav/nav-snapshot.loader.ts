import { Injectable, Logger } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import {
  extractUrl,
  normalizeDate,
  normalizeDateTime,
  normalizePlatform,
} from './nav-normalizer';
import type { NavRawRecord, NavSnapshotFile } from './nav.types';

export interface NavSnapshot {
  generatedAt: string;
  records: NavRawRecord[];
}

function snapshotCandidates(): string[] {
  return [
    join(__dirname, 'data', 'snapshot.json'),
    join(process.cwd(), 'server', 'modules', 'nav', 'data', 'snapshot.json'),
  ];
}

function toRawRecords(file: NavSnapshotFile): NavRawRecord[] {
  const records: NavRawRecord[] = [];
  for (const resource of file.resources ?? []) {
    const url = extractUrl(resource.link ?? '');
    const title = (resource.title ?? '').trim();
    const category = (resource.category ?? '').trim();
    if (!url || !title || !category) continue;
    const platform = normalizePlatform(
      (resource.platforms ?? []).join(' '),
      url,
    );
    if (!platform) continue;
    records.push({
      id: resource.id ?? '',
      title,
      category,
      links: [
        {
          platform,
          url,
          code: (resource.code ?? '').trim(),
        },
      ],
      postedAt: normalizeDateTime(resource.posted_at ?? ''),
      addedOn: normalizeDate(resource.added_on ?? ''),
    });
  }
  return records;
}

@Injectable()
export class NavSnapshotLoader {
  private readonly logger = new Logger(NavSnapshotLoader.name);
  private cached: NavSnapshot | null = null;

  load(): NavSnapshot {
    if (this.cached) return this.cached;
    for (const path of snapshotCandidates()) {
      try {
        const file = JSON.parse(
          readFileSync(path, 'utf8'),
        ) as NavSnapshotFile;
        this.cached = {
          generatedAt: file.generatedAt ?? '',
          records: toRawRecords(file),
        };
        return this.cached;
      } catch (error) {
        this.logger.warn(
          `内置快照读取失败 ${path}: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    }
    return { generatedAt: '', records: [] };
  }
}
