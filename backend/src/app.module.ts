import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ReportsModule } from './reports/reports.module';
import { CollectionsModule } from './collections/collections.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { RoutesModule } from './routes/routes.module';

@Module({
  imports: [AuthModule, ReportsModule, CollectionsModule, DashboardModule, RoutesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
