import { Module } from '@nestjs/common';
import { PlayersService } from './player.service';
import { PlayersController } from './player.controller';
import { PrismaService } from './prisma/prisma.service';

@Module({
  controllers: [PlayersController],
  providers: [PlayersService, PrismaService]
})
export class PlayerModule { }
