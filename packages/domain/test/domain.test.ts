import { describe, expect, it } from 'vitest';
import { InMemorySaveRepository, evaluateTransferTarget, getContractRisk, REALISM_PRESETS, recommendYouthAction, seedDemoSave } from '../src';

describe('Career Mode domain foundation', () => {
  it('seeds a manual-first guest save with core entities', async () => {
    const repo = new InMemorySaveRepository();
    const saveId = await seedDemoSave(repo);
    expect((await repo.listSaves())[0]?.id).toBe(saveId);
    expect(await repo.listSquadPlayers(saveId)).toHaveLength(4);
    expect(await repo.listMatches(saveId)).toHaveLength(1);
    expect(await repo.listYouthPlayers(saveId)).toHaveLength(1);
  });
  it('detects urgent contracts', () => {
    expect(getContractRisk({ id:'1', saveId:'s', playerId:'p', name:'A', normalizedName:'a', age:22, positions:['CM'], overall:70, contractUntilSeason:2027, morale:'neutral', form:'average', role:'rotation', injuryStatus:'fit', isProspect:false, isTransferListed:false, isLoanListed:false, isConfirmed:true, createdAt:'2026-01-01T00:00:00Z', updatedAt:'2026-01-01T00:00:00Z' }, 2026)).toBe('urgent');
  });
  it('flags unrealistic transfer targets', () => {
    const result = evaluateTransferTarget({ id:'t', saveId:'s', name:'Veteran Star', age:34, positions:['ST'], wage:{ amount:300000, currency:'EUR' }, preferredFoot:'right', fitReasons:[], status:'scouted', createdAt:'2026-01-01T00:00:00Z', updatedAt:'2026-01-01T00:00:00Z' }, { ...REALISM_PRESETS.strict_realism, maxWageAmount: 100000 }, []);
    expect(result.isAllowed).toBe(false);
    expect(result.breaches.length).toBeGreaterThanOrEqual(2);
  });
  it('recommends youth promotion when ready and high potential', () => {
    expect(recommendYouthAction({ id:'y', saveId:'s', name:'Prospect', overallRange:[64,70], potentialRange:[82,90], academyStatus:'academy', promotionReadiness:'ready', createdAt:'2026-01-01T00:00:00Z', updatedAt:'2026-01-01T00:00:00Z' })).toBe('promote');
  });
});
