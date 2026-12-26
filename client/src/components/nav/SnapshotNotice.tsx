import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

import { Button } from '@client/src/components/ui/button';

interface SnapshotNoticeProps {
  syncedAt: string;
  onRetry?: () => void;
}

function formatMoment(iso: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${pick('year')}-${pick('month')}-${pick('day')} ${pick('hour')}:${pick('minute')}`;
}

const SnapshotNotice = ({ syncedAt, onRetry }: SnapshotNoticeProps) => {
  return (
    <div className="border-b border-warning/25 bg-warning/10">
      <div className="mx-auto flex w-full max-w-[1200px] flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 text-[12px] md:px-6">
        <AlertTriangle className="size-3.5 shrink-0 text-warning" aria-hidden />
        <span className="text-foreground">
          当前展示的是快照数据
          {syncedAt ? `（导出于 ${formatMoment(syncedAt)}）` : ''}
          ，实时读取暂未启用，表格后续更新需要重新同步后才会体现在这里。
        </span>
        {onRetry ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ml-auto h-6 px-2 text-[12px] text-primary"
            onClick={onRetry}
          >
            <RefreshCw className="size-3" aria-hidden />
            重新同步
          </Button>
        ) : null}
      </div>
    </div>
  );
};

export default SnapshotNotice;
