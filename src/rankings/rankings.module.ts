import { Module } from '@nestjs/common';
import { RankingsService } from './rankings.service';
import { FlaskClientService } from '../common/flask-client.service';

@Module({
  providers: [RankingsService, FlaskClientService],
  exports: [RankingsService],
})
export class RankingsModule {}