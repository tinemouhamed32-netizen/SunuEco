import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('overview')
  @ApiOperation({ summary: 'Vue d’ensemble du dashboard' })
  @ApiResponse({ status: 200, description: 'Statistiques globales' })
  overview() {
    return this.dashboardService.getOverview();
  }

  @Get('map')
  @ApiOperation({ summary: 'Données cartographiques de supervision' })
  @ApiResponse({ status: 200, description: 'Hotspots et points de collecte' })
  map() {
    return this.dashboardService.getMapData();
  }
}
