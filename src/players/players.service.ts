import { Injectable } from '@nestjs/common';
import { FlaskClientService } from '../common/flask-client.service';
import { PlayerAwards, PlayerInfo, PlayerStats } from 'src/common/interfaces/player.interface';

@Injectable()
export class PlayersService {
  constructor(private flaskClient: FlaskClientService) {}

  async searchPlayers(name: string) {
    return this.flaskClient.get<any>(`/players/search?name=${name}`);
  }

  async getPlayerInfo(playerId: number) {
    return this.flaskClient.get<PlayerInfo>(`/players/${playerId}/info`);
  }

  async getPlayerSeasons(playerId: number) {
    return this.flaskClient.get<any>(`/players/${playerId}/seasons`);
  }

  async getPlayerStats(playerId: number, season: string) {
    return this.flaskClient.get<PlayerStats>(`/players/${playerId}/stats?season=${season}`);
  }

  async getPlayerAwards(playerId: number) {
    return this.flaskClient.get<PlayerAwards>(`/players/${playerId}/awards`);
  }
}