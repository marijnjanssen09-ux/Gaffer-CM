import type { CareerSave, SaveSettings } from '../entities/save';
import type { SquadPlayer } from '../entities/player';
import type { Match, MatchEvent } from '../entities/match';
import type { YouthPlayer } from '../entities/youth';
import type { TransferTarget } from '../entities/transfer';
export interface SaveRepository {
  listSaves(): Promise<CareerSave[]>; getSave(saveId: string): Promise<CareerSave | undefined>; upsertSave(save: CareerSave): Promise<void>; getSettings(saveId: string): Promise<SaveSettings | undefined>; upsertSettings(settings: SaveSettings): Promise<void>;
  listSquadPlayers(saveId: string): Promise<SquadPlayer[]>; upsertSquadPlayer(player: SquadPlayer): Promise<void>; getSquadPlayer(id: string): Promise<SquadPlayer | undefined>;
  listMatches(saveId: string): Promise<Match[]>; addMatch(match: Match, events: MatchEvent[]): Promise<void>;
  listYouthPlayers(saveId: string): Promise<YouthPlayer[]>; upsertYouthPlayer(player: YouthPlayer): Promise<void>;
  listTransferTargets(saveId: string): Promise<TransferTarget[]>; upsertTransferTarget(target: TransferTarget): Promise<void>;
}
