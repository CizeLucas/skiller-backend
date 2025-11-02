import { Module } from '@nestjs/common';
import { SimulationSessionsService } from './simulation-sessions.service';
import { SimulationSessionsController } from './simulation-sessions.controller';

@Module({
  controllers: [SimulationSessionsController],
  providers: [SimulationSessionsService],
})
export class SimulationSessionsModule {}
