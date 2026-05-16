import type { RealismRules } from '../entities/save';
import type { SquadPlayer } from '../entities/player';
import type { TransferTarget } from '../entities/transfer';

export interface RealismEvaluation { isAllowed: boolean; scoreImpact: number; breaches: string[]; warnings: string[]; }
export function evaluateTransferTarget(target: TransferTarget, rules: RealismRules, squad: SquadPlayer[]): RealismEvaluation {
  const breaches: string[] = []; const warnings: string[] = [];
  if (rules.maxIncomingAge && target.age && target.age > rules.maxIncomingAge) breaches.push(`${target.name} is older than the configured incoming age cap of ${rules.maxIncomingAge}.`);
  if (rules.maxWageAmount && target.wage && target.wage.amount > rules.maxWageAmount) breaches.push(`${target.name}'s wage exceeds the save wage cap.`);
  if (rules.domesticPreferencePercent > 0 && target.nationality) {
    const domesticCount = squad.filter((p) => p.nationality && p.nationality === target.nationality).length;
    if (domesticCount === 0) warnings.push('Target does not currently reinforce an established domestic/national identity.');
  }
  if (target.potential && target.overall && target.potential - target.overall >= 8) warnings.push('Development upside supports a long-term squad-building rationale.');
  return { isAllowed: breaches.length === 0, scoreImpact: Math.max(0, 100 - breaches.length * 35 - warnings.length * 5), breaches, warnings };
}
export function calculateAverageSquadAge(squad: SquadPlayer[]): number { return squad.length ? Number((squad.reduce((sum,p)=>sum+p.age,0)/squad.length).toFixed(1)) : 0; }
export function getSquadAgeWarnings(squad: SquadPlayer[], rules: RealismRules): string[] {
  if (!rules.squadAgeTarget || squad.length === 0) return [];
  const avg = calculateAverageSquadAge(squad);
  if (avg < rules.squadAgeTarget.minAverageAge) return [`Average age ${avg} is below target; add experience or protect young-player minutes.`];
  if (avg > rules.squadAgeTarget.maxAverageAge) return [`Average age ${avg} is above target; plan succession and youth integration.`];
  return [];
}
