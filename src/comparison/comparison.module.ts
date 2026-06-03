import { Module } from '@nestjs/common';
import { ComparisonService } from './comparison.service';
import { PlayersModule } from '../players/players.module';
import { RankingsModule } from '../rankings/rankings.module';
import { ComparisonController } from './comparison.controller';

@Module({
  imports: [PlayersModule, RankingsModule],
  controllers: [ComparisonController],
  providers: [ComparisonService],
})
export class ComparisonModule {}