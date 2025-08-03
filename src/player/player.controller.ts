import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { PlayersService } from './player.service';
import { Player } from 'generated/prisma';

@Controller('players')
export class PlayersController {
  constructor(private readonly playersService: PlayersService) { }

  @Post()
  create(@Body() createPlayerDto: { name: string; class: string; race: string; level: number }): Promise<Player> {
    return this.playersService.create(createPlayerDto);
  }

  @Get()
  findAll() {
    return this.playersService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Player> {
    return this.playersService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updatePlayerDto: { name?: string }): Promise<Player> {
    return this.playersService.update(+id, updatePlayerDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<Player> {
    return this.playersService.remove(+id);
  }
}
