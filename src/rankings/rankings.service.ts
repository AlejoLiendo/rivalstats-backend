import { Injectable } from '@nestjs/common';
import { FlaskClientService } from '../common/flask-client.service';
import { StatRanking } from 'src/common/interfaces/player.interface';

@Injectable()
export class RankingsService {
  constructor(private flaskClient: FlaskClientService) {}

  async getPlayerRank(playerId: number, stat: string, season: string): Promise<StatRanking | null> {
    const year = parseInt(season.split('-')[0]);
    const data = await this.flaskClient.get<any>(`/seasons/${year}/leaders?stat=${stat}`);
    const leaders = data.leaders;

    const playerIndex = leaders.findIndex((p: any) => p.player_id === playerId);

    if (playerIndex === -1) return null;

    const rank = playerIndex + 1;

    if (rank > 100) return null;

    let label: string;

    if (rank <= 10) label = `#${rank}`;
    else if (rank <= 25) label = 'Elite';
    else if (rank <= 50) label = 'Very Good';
    else label = 'Above Average';

    return { rank, label };
  }
}