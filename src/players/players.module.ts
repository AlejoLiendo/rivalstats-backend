import { Module } from '@nestjs/common';
import { FlaskClientService } from '../common/flask-client.service';
import { PlayersService } from './players.service';
import { PlayersController } from './players.controller';

@Module({
  controllers: [PlayersController],
  providers: [PlayersService, FlaskClientService],
  exports: [PlayersService],
})
export class PlayersModule {}