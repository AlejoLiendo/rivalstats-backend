import { Controller, Get, Query } from '@nestjs/common';
import { ComparisonService } from './comparison.service';

@Controller('comparison')
export class ComparisonController {
  constructor(private comparisonService: ComparisonService) {}

  @Get()
  compareBySeasons(
    @Query('player1Id') player1Id: string,
    @Query('season1') season1: string,
    @Query('player2Id') player2Id: string,
    @Query('season2') season2: string,
  ) {
    return this.comparisonService.compareBySeasons(
      +player1Id,
      season1,
      +player2Id,
      season2,
    );
  }
}