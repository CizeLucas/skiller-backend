import { Injectable } from '@nestjs/common';
import { CreateSimulationSessionDto } from './dto/create-simulation-session.dto';
import { UpdateSimulationSessionDto } from './dto/update-simulation-session.dto';

@Injectable()
export class SimulationSessionsService {
  create(createSimulationSessionDto: CreateSimulationSessionDto) {
    return 'This action adds a new simulationSession';
  }

  findAll() {
    return `This action returns all simulationSessions`;
  }

  findOne(id: number) {
    return `This action returns a #${id} simulationSession`;
  }

  update(id: number, updateSimulationSessionDto: UpdateSimulationSessionDto) {
    return `This action updates a #${id} simulationSession`;
  }

  remove(id: number) {
    return `This action removes a #${id} simulationSession`;
  }
}
