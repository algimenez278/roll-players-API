import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlayerModule } from './player/player.module';
import { PrismaService } from './player/prisma/prisma.service';

@Module({
  imports: [PlayerModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule { }


