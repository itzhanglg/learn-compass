import { Module, type DynamicModule } from '@nestjs/common';
import { DataPaasModule } from '@lark-apaas/fullstack-nestjs-core';

import { NavBaseReader } from './nav-base.reader';
import { NavSnapshotLoader } from './nav-snapshot.loader';
import { NavController } from './nav.controller';
import { NavService } from './nav.service';

/**
 * 沙箱预览容器的 env 带 FORCE_FRAMEWORK_DISABLE_DATAPASS=true 时，
 * PlatformModule 会跳过 DataPaasModule，BASE_DATABASE 无法注入。
 * 这里按同一份数据源配置补注册一次，保证数据源读取能力可用。
 */
const needsLocalDataPaas: boolean =
  process.env.FORCE_FRAMEWORK_DISABLE_DATAPASS === 'true';

const dataPaasFallback: DynamicModule[] = needsLocalDataPaas
  ? [DataPaasModule.forRoot({ connectionString: '' })]
  : [];

@Module({
  imports: [...dataPaasFallback],
  controllers: [NavController],
  providers: [NavService, NavBaseReader, NavSnapshotLoader],
  exports: [NavService],
})
export class NavModule {}
