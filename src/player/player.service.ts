import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { Player } from 'generated/prisma';

@Injectable()
export class PlayersService {
  constructor(private prisma: PrismaService) { }

  async create(data: { name: string; class: string; race: string; level: number }): Promise<Player> {
    return this.prisma.player.create({ data });
  }


  async findAll(): Promise<Player[]> {
    return this.prisma.player.findMany();
  }

  async findOne(id: number): Promise<Player> {
    return this.prisma.player.findUnique({ where: { id } });
  }

  async update(id: number, data: { name?: string }): Promise<Player> {
    return this.prisma.player.update({ where: { id }, data });
  }

  async remove(id: number): Promise<Player> {
    return this.prisma.player.delete({ where: { id } });
  }
}
