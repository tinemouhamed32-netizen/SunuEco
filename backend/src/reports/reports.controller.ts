import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ReportsService, ReportStatus } from './reports.service';

class CreateReportDto {
  citizenId: string;
  title: string;
  description: string;
  category?: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  priority?: number;
  image?: string;
}

class UpdateStatusDto {
  status: ReportStatus;
}

@ApiTags('reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les signalements' })
  @ApiResponse({ status: 200, description: 'Liste des signalements' })
  getAll() {
    return this.reportsService.findAll();
  }

  @Get('my')
  @ApiOperation({ summary: 'Signalements d’un citoyen' })
  @ApiQuery({ name: 'citizenId', required: true })
  getMy(@Query('citizenId') citizenId: string) {
    return this.reportsService.findByCitizen(citizenId);
  }

  @Post()
  @ApiOperation({ summary: 'Créer un signalement' })
  @ApiBody({ type: CreateReportDto })
  create(@Body() dto: CreateReportDto) {
    return this.reportsService.create(dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Mettre à jour le statut d’un signalement' })
  @ApiBody({ type: UpdateStatusDto })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.reportsService.updateStatus(id, dto.status);
  }
}
