import { Injectable } from '@nestjs/common';
import { PlayersService } from 'src/players/players.service';
import { RankingsService } from 'src/rankings/rankings.service';
import { ComparisonResult } from '../common/interfaces/player.interface';

const STATS_TO_COMPARE = [
  'points',
  'rebounds',
  'assists',
  'steals',
  'blocks',
  'field_goal_percentage',
  'three_point_percentage',
  'free_throw_percentage',
];

const STAT_TO_FLASK = {
  points: 'PTS',
  rebounds: 'REB',
  assists: 'AST',
  steals: 'STL',
  blocks: 'BLK',
  field_goal_percentage: 'FG_PCT',
  three_point_percentage: '3P_PCT',
  free_throw_percentage: 'FT_PCT',
};

@Injectable()
export class ComparisonService {
  constructor(
    private playersService: PlayersService,
    private rankingsService: RankingsService,
  ) {}

  async compareBySeasons(
    player1Id: number,
    season1: string,
    player2Id: number,
    season2: string,
  ): Promise<ComparisonResult> {
    const [stats1, stats2, awards1, awards2, info1, info2] = await Promise.all([
      this.playersService.getPlayerStats(player1Id, season1),
      this.playersService.getPlayerStats(player2Id, season2),
      this.playersService.getPlayerAwards(player1Id),
      this.playersService.getPlayerAwards(player2Id),
      this.playersService.getPlayerInfo(player1Id),
      this.playersService.getPlayerInfo(player2Id),
    ]);

    const rankings1: Record<string, any> = {};
    const rankings2: Record<string, any> = {};

    for (const stat of STATS_TO_COMPARE) {
      const flaskStat = STAT_TO_FLASK[stat];
      const [rank1, rank2] = await Promise.all([
        this.rankingsService.getPlayerRank(player1Id, flaskStat, season1),
        this.rankingsService.getPlayerRank(player2Id, flaskStat, season2),
      ]);
      rankings1[stat] = rank1;
      rankings2[stat] = rank2;
    }

    const winners: Record<string, number> = {};
    let player1Wins = 0;
    let player2Wins = 0;

    for (const stat of STATS_TO_COMPARE) {
      const val1 = stats1[stat];
      const val2 = stats2[stat];
      if (val1 > val2) {
        winners[stat] = 1;
        player1Wins++;
      } else if (val2 > val1) {
        winners[stat] = 2;
        player2Wins++;
      } else {
        winners[stat] = 0;
      }
    }

    return {
      player1: {
        playerId: player1Id,
        playerName: info1.full_name,
        info: info1,
        stats: stats1,
        awards: awards1,
        rankings: rankings1,
        imageUrl: `https://cdn.nba.com/headshots/nba/latest/1040x760/${player1Id}.png`,
      },
      player2: {
        playerId: player2Id,
        playerName: info2.full_name,
        info: info2,
        stats: stats2,
        awards: awards2,
        rankings: rankings2,
        imageUrl: `https://cdn.nba.com/headshots/nba/latest/1040x760/${player2Id}.png`,
      },
      winners,
      totalWins: { player1: player1Wins, player2: player2Wins },
    };
  }
}