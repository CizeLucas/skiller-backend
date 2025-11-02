import { Module } from '@nestjs/common';
import { UserController } from './users/users.controller';
import { UserService } from './users/users.service';
import { BadgesModule } from './badges/badges.module';

@Module({
  imports: [BadgesModule],
  controllers: [UserController],
  providers: [UserService],
})
export class AppModule {}
