import { Controller, Get, Query } from '@nestjs/common';

import type { NavOverview, NavResourceList } from '@shared/api.interface';

import { NavResourceQueryDto } from './nav.dto';
import { NavService } from './nav.service';

@Controller('api/nav')
export class NavController {
  constructor(private readonly navService: NavService) {}

  @Get('overview')
  async getOverview(): Promise<NavOverview> {
    return this.navService.getOverview();
  }

  @Get('resources')
  async listResources(
    @Query() query: NavResourceQueryDto,
  ): Promise<NavResourceList> {
    return this.navService.listResources(query);
  }
}
