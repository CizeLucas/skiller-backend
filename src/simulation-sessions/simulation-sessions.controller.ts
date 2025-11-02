import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { SimulationSessionsService } from './simulation-sessions.service';
import { CreateSimulationSessionDto } from './dto/create-simulation-session.dto';
import { UpdateSimulationSessionDto } from './dto/update-simulation-session.dto';

@Controller('simulation-sessions')
export class SimulationSessionsController {
  constructor(
    private readonly simulationSessionsService: SimulationSessionsService,
  ) {}

  @Post()
  create(@Body() createSimulationSessionDto: CreateSimulationSessionDto) {
    return this.simulationSessionsService.create(createSimulationSessionDto);
  }

  @Get()
  findAll() {
    return this.simulationSessionsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.simulationSessionsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateSimulationSessionDto: UpdateSimulationSessionDto,
  ) {
    return this.simulationSessionsService.update(
      +id,
      updateSimulationSessionDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.simulationSessionsService.remove(+id);
  }
}
