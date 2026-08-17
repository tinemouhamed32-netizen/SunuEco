import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RoutesService } from './routes.service';

@ApiTags('routes')
@Controller('routes')
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Get('optimize')
  @ApiOperation({ summary: 'Optimiser une tournée de collecte' })
  @ApiResponse({ status: 200, description: 'Tournée optimisée' })
  optimize() {
    return this.routesService.optimize();
  }
}
