import { Transform } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

import {
  NAV_PLATFORMS,
  NAV_SORTS,
  type NavResourceQuery,
} from '@shared/api.interface';

function dropEmptyString(obj: Record<string, unknown>, key: string): boolean {
  const raw = obj[key];
  if (raw === undefined || raw === null) return true;
  if (typeof raw === 'string') return raw.trim() === '';
  if (Array.isArray(raw)) return raw.length === 0;
  return false;
}

export class NavResourceQueryDto implements NavResourceQuery {
  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsString()
  @MaxLength(40)
  category?: string;

  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsString()
  @MaxLength(80)
  keyword?: string;

  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsIn(NAV_PLATFORMS)
  platform?: '夸克网盘' | '百度网盘';

  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsIn(NAV_SORTS)
  sort?: 'newest' | 'oldest' | 'title';

  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Transform(
    ({ obj, key, value }: { obj: Record<string, unknown>; key: string; value: unknown }) =>
      dropEmptyString(obj, key) ? undefined : value,
  )
  @IsInt()
  @Min(1)
  @Max(60)
  pageSize?: number;
}
