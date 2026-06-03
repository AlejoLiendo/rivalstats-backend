import { Controller, Get, Param, Query } from '@nestjs/common';
import { PlayersService } from './players.service';

@Controller('players')
export class PlayersController {
  constructor(private playersService: PlayersService) {}

  @Get('search')
  searchPlayers(@Query('name') name: string) {
    return this.playersService.searchPlayers(name);
  }

  @Get(':id/seasons')
  getPlayerSeasons(@Param('id') id: string) {
    return this.playersService.getPlayerSeasons(+id);
  }

  @Get(':id/awards')
  getPlayerAwards(@Param('id') id: string) {
    return this.playersService.getPlayerAwards(+id);
  }
}