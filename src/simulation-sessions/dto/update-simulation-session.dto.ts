import { PartialType } from '@nestjs/mapped-types';
import { CreateSimulationSessionDto } from './create-simulation-session.dto';

export class UpdateSimulationSessionDto extends PartialType(CreateSimulationSessionDto) {}
