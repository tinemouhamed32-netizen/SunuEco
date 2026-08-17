import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CollectionsService, MissionStatus } from './collections.service';

class UpdateMissionDto {
  status: MissionStatus;
}

@ApiTags('collections')
@Controller('collections')
export class CollectionsController {
  constructor(private readonly collectionsService: CollectionsService) {}

  @Get('missions')
  @ApiOperation({ summary: 'Lister les missions d’une collecte' })
  @ApiResponse({ status: 200, description: 'Missions collectées' })
  getMissions() {
    return this.collectionsService.findMissions();
  }

  @Patch('missions/:id/status')
  @ApiOperation({ summary: 'Mettre à jour le statut d’une mission' })
  @ApiBody({ type: UpdateMissionDto })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateMissionDto) {
    return this.collectionsService.updateMissionStatus(id, dto.status);
  }
}
