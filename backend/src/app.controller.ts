import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';

@ApiTags('health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Vérifier l’état du backend' })
  @ApiResponse({ status: 200, description: 'Backend en ligne' })
  getHello(): string {
    return this.appService.getHello();
  }
}
