import { createId } from '../entities/common';
import { REALISM_PRESETS } from '../entities/save';
import type { SaveRepository } from '../repositories/saveRepository';
import { buildSquadPlayer, type SquadPlayer } from '../entities/player';
import { inferResult } from '../entities/match';

const now = () => new Date().toISOString();
export async function seedDemoSave(repository: SaveRepository): Promise<string> {
  const saveId = createId('save'); const t = now();
  await repository.upsertSave({ id: saveId, title: 'FC 26 Manual MVP Demo', clubName: 'Northbridge FC', managerName: 'Guest Manager', fcTitle: 'FC 26', currentSeason: 2026, isGuest: true, createdAt: t, updatedAt: t });
  await repository.upsertSettings({ id: createId('settings'), saveId, realismRules: REALISM_PRESETS.moderate_realism, privacy: { cloudBackupEnabled: false, analyticsEnabled: false, cloudOcrEnabled: false }, createdAt: t, updatedAt: t });
  const players: Array<Pick<SquadPlayer, 'name' | 'age' | 'positions' | 'overall' | 'potential' | 'role'> & Partial<Pick<SquadPlayer, 'contractUntilSeason' | 'isProspect' | 'form'>>> = [
    { name: 'Luca Hart', age: 24, positions: ['GK'], overall: 76, potential: 80, role: 'important' as const, contractUntilSeason: 2028 },
    { name: 'Milo Grant', age: 31, positions: ['CB'], overall: 78, potential: 78, role: 'crucial' as const, contractUntilSeason: 2027 },
    { name: 'Noah Vale', age: 19, positions: ['CM','CAM'], overall: 68, potential: 84, role: 'prospect' as const, contractUntilSeason: 2029, isProspect: true },
    { name: 'Rafi Okafor', age: 22, positions: ['LW','ST'], overall: 74, potential: 82, role: 'important' as const, contractUntilSeason: 2026, form: 'excellent' as const }
  ];
  for (const p of players) await repository.upsertSquadPlayer(buildSquadPlayer({ id: createId('squad'), saveId, playerId: createId('player'), nationality: 'England', morale: 'neutral', form: 'average', injuryStatus: 'fit', isTransferListed: false, isLoanListed: false, isConfirmed: true, wage: { amount: 25000, currency: 'EUR' }, value: { amount: 5000000, currency: 'EUR' }, developmentPlan: 'Balanced', createdAt: t, updatedAt: t, ...p }));
  await repository.addMatch({ id: createId('match'), saveId, playedAt: t, competition: 'League', opponent: 'Riverside United', venue: 'home', goalsFor: 2, goalsAgainst: 1, result: inferResult(2,1), cleanSheet: false, notes: 'Fast manual logger seed fixture.', createdAt: t, updatedAt: t }, []);
  await repository.upsertYouthPlayer({ id: createId('youth'), saveId, name: 'Evan Cole', country: 'Wales', scoutRegion: 'UK & Ireland', playerType: 'Technically Gifted', overallRange: [55, 63], potentialRange: [78, 88], bestPosition: 'CAM', academyStatus: 'academy', promotionReadiness: 'monitor', createdAt: t, updatedAt: t });
  await repository.upsertTransferTarget({ id: createId('target'), saveId, name: 'Samir Diallo', age: 21, positions: ['CDM','CM'], nationality: 'France', league: 'Ligue 1', overall: 72, potential: 83, preferredFoot: 'right', fitScore: 84, fitReasons: ['Covers midfield depth', 'Age profile fits rebuild', 'Wage can fit moderate realism'], status: 'shortlisted', createdAt: t, updatedAt: t });
  return saveId;
}
