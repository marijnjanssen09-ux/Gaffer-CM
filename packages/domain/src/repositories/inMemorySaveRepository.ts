import type { SaveRepository } from './saveRepository';
import type { CareerSave, SaveSettings } from '../entities/save';
import type { SquadPlayer } from '../entities/player';
import type { Match, MatchEvent } from '../entities/match';
import type { YouthPlayer } from '../entities/youth';
import type { TransferTarget } from '../entities/transfer';
export class InMemorySaveRepository implements SaveRepository {
  private saves = new Map<string, CareerSave>(); private settings = new Map<string, SaveSettings>(); private squad = new Map<string, SquadPlayer>(); private matches = new Map<string, Match>(); private events = new Map<string, MatchEvent[]>(); private youth = new Map<string, YouthPlayer>(); private targets = new Map<string, TransferTarget>();
  async listSaves() { return [...this.saves.values()].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)); }
  async getSave(saveId: string) { return this.saves.get(saveId); }
  async upsertSave(save: CareerSave) { this.saves.set(save.id, save); }
  async getSettings(saveId: string) { return [...this.settings.values()].find((s)=>s.saveId===saveId); }
  async upsertSettings(settings: SaveSettings) { this.settings.set(settings.id, settings); }
  async listSquadPlayers(saveId: string) { return [...this.squad.values()].filter((p)=>p.saveId===saveId).sort((a,b)=>b.overall-a.overall); }
  async upsertSquadPlayer(player: SquadPlayer) { this.squad.set(player.id, player); }
  async getSquadPlayer(id: string) { return this.squad.get(id); }
  async listMatches(saveId: string) { return [...this.matches.values()].filter((m)=>m.saveId===saveId).sort((a,b)=>b.playedAt.localeCompare(a.playedAt)); }
  async addMatch(match: Match, events: MatchEvent[]) { this.matches.set(match.id, match); this.events.set(match.id, events); }
  async listYouthPlayers(saveId: string) { return [...this.youth.values()].filter((p)=>p.saveId===saveId); }
  async upsertYouthPlayer(player: YouthPlayer) { this.youth.set(player.id, player); }
  async listTransferTargets(saveId: string) { return [...this.targets.values()].filter((t)=>t.saveId===saveId).sort((a,b)=>(b.fitScore??0)-(a.fitScore??0)); }
  async upsertTransferTarget(target: TransferTarget) { this.targets.set(target.id, target); }
}
