import * as SQLite from 'expo-sqlite';
import {
  matchEventSchema,
  matchSchema,
  saveSchema,
  saveSettingsSchema,
  squadPlayerSchema,
  transferTargetSchema,
  youthPlayerSchema,
  type CareerSave,
  type Match,
  type MatchEvent,
  type SaveRepository,
  type SaveSettings,
  type SquadPlayer,
  type TransferTarget,
  type YouthPlayer
} from '@cmc/domain';
import { LOCAL_SCHEMA_SQL } from './localSchema';

type Db = Awaited<ReturnType<typeof SQLite.openDatabaseAsync>>;
type JsonRow = { payload_json: string };

function parseJson<T>(schema: { parse: (value: unknown) => T }, value: string): T {
  return schema.parse(JSON.parse(value));
}

export class ExpoSqliteSaveRepository implements SaveRepository {
  constructor(private readonly db: Db) {}

  async migrate(): Promise<void> {
    await this.db.execAsync(LOCAL_SCHEMA_SQL);
  }

  async listSaves(): Promise<CareerSave[]> {
    const rows = await this.db.getAllAsync<{
      id: string; owner_user_id: string | null; title: string; club_name: string; manager_name: string | null; fc_title: string; current_season: number; is_guest: number; created_at: string; updated_at: string;
    }>('select * from saves order by updated_at desc');
    return rows.map((row) => saveSchema.parse({ id: row.id, ownerUserId: row.owner_user_id ?? undefined, title: row.title, clubName: row.club_name, managerName: row.manager_name ?? undefined, fcTitle: row.fc_title, currentSeason: row.current_season, isGuest: row.is_guest === 1, createdAt: row.created_at, updatedAt: row.updated_at }));
  }

  async getSave(saveId: string): Promise<CareerSave | undefined> {
    return (await this.listSaves()).find((save) => save.id === saveId);
  }

  async upsertSave(save: CareerSave): Promise<void> {
    await this.db.runAsync('insert into saves (id, owner_user_id, title, club_name, manager_name, fc_title, current_season, is_guest, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) on conflict(id) do update set owner_user_id=excluded.owner_user_id, title=excluded.title, club_name=excluded.club_name, manager_name=excluded.manager_name, fc_title=excluded.fc_title, current_season=excluded.current_season, is_guest=excluded.is_guest, updated_at=excluded.updated_at', save.id, save.ownerUserId ?? null, save.title, save.clubName, save.managerName ?? null, save.fcTitle, save.currentSeason, save.isGuest ? 1 : 0, save.createdAt, save.updatedAt);
  }

  async getSettings(saveId: string): Promise<SaveSettings | undefined> {
    const row = await this.db.getFirstAsync<JsonRow>('select json_object(\'id\', id, \'saveId\', save_id, \'realismRules\', json(realism_rules_json), \'privacy\', json(privacy_json), \'createdAt\', created_at, \'updatedAt\', updated_at) as payload_json from save_settings where save_id = ?', saveId);
    return row ? parseJson(saveSettingsSchema, row.payload_json) : undefined;
  }

  async upsertSettings(settings: SaveSettings): Promise<void> {
    await this.db.runAsync('insert into save_settings (id, save_id, realism_rules_json, privacy_json, created_at, updated_at) values (?, ?, ?, ?, ?, ?) on conflict(id) do update set realism_rules_json=excluded.realism_rules_json, privacy_json=excluded.privacy_json, updated_at=excluded.updated_at', settings.id, settings.saveId, JSON.stringify(settings.realismRules), JSON.stringify(settings.privacy), settings.createdAt, settings.updatedAt);
  }

  async listSquadPlayers(saveId: string): Promise<SquadPlayer[]> {
    const rows = await this.db.getAllAsync<JsonRow>('select payload_json from squad_players where save_id = ? order by json_extract(payload_json, \'$.overall\') desc', saveId);
    return rows.map((row) => parseJson(squadPlayerSchema, row.payload_json));
  }

  async upsertSquadPlayer(player: SquadPlayer): Promise<void> {
    await this.db.runAsync('insert into squad_players (id, save_id, player_id, name, normalized_name, payload_json, created_at, updated_at) values (?, ?, ?, ?, ?, ?, ?, ?) on conflict(id) do update set name=excluded.name, normalized_name=excluded.normalized_name, payload_json=excluded.payload_json, updated_at=excluded.updated_at', player.id, player.saveId, player.playerId, player.name, player.normalizedName, JSON.stringify(player), player.createdAt, player.updatedAt);
  }

  async getSquadPlayer(id: string): Promise<SquadPlayer | undefined> {
    const row = await this.db.getFirstAsync<JsonRow>('select payload_json from squad_players where id = ?', id);
    return row ? parseJson(squadPlayerSchema, row.payload_json) : undefined;
  }

  async listMatches(saveId: string): Promise<Match[]> {
    const rows = await this.db.getAllAsync<JsonRow>('select payload_json from matches where save_id = ? order by played_at desc', saveId);
    return rows.map((row) => parseJson(matchSchema, row.payload_json));
  }

  async addMatch(match: Match, events: MatchEvent[]): Promise<void> {
    await this.db.runAsync('insert into matches (id, save_id, played_at, payload_json, created_at, updated_at) values (?, ?, ?, ?, ?, ?)', match.id, match.saveId, match.playedAt, JSON.stringify(match), match.createdAt, match.updatedAt);
    for (const event of events) await this.db.runAsync('insert into match_events (id, match_id, save_id, payload_json, created_at) values (?, ?, ?, ?, ?)', event.id, event.matchId, event.saveId, JSON.stringify(matchEventSchema.parse(event)), event.createdAt);
  }

  async listYouthPlayers(saveId: string): Promise<YouthPlayer[]> {
    const rows = await this.db.getAllAsync<JsonRow>('select payload_json from youth_players where save_id = ? order by updated_at desc', saveId);
    return rows.map((row) => parseJson(youthPlayerSchema, row.payload_json));
  }

  async upsertYouthPlayer(player: YouthPlayer): Promise<void> {
    await this.db.runAsync('insert into youth_players (id, save_id, name, payload_json, created_at, updated_at) values (?, ?, ?, ?, ?, ?) on conflict(id) do update set name=excluded.name, payload_json=excluded.payload_json, updated_at=excluded.updated_at', player.id, player.saveId, player.name, JSON.stringify(player), player.createdAt, player.updatedAt);
  }

  async listTransferTargets(saveId: string): Promise<TransferTarget[]> {
    const rows = await this.db.getAllAsync<JsonRow>('select payload_json from transfer_targets where save_id = ? order by json_extract(payload_json, \'$.fitScore\') desc', saveId);
    return rows.map((row) => parseJson(transferTargetSchema, row.payload_json));
  }

  async upsertTransferTarget(target: TransferTarget): Promise<void> {
    await this.db.runAsync('insert into transfer_targets (id, save_id, name, payload_json, created_at, updated_at) values (?, ?, ?, ?, ?, ?) on conflict(id) do update set name=excluded.name, payload_json=excluded.payload_json, updated_at=excluded.updated_at', target.id, target.saveId, target.name, JSON.stringify(target), target.createdAt, target.updatedAt);
  }
}

export async function createExpoSqliteSaveRepository(): Promise<ExpoSqliteSaveRepository> {
  const db = await SQLite.openDatabaseAsync('career_mode_command_center.db');
  const repository = new ExpoSqliteSaveRepository(db);
  await repository.migrate();
  return repository;
}
