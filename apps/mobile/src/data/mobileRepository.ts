import { seedDemoSave, type SaveRepository } from '@cmc/domain';
import { createExpoSqliteSaveRepository } from './expoSqliteSaveRepository';

let repository: SaveRepository | undefined;
let activeSaveId: string | undefined;

export async function getRepository(): Promise<SaveRepository> {
  if (!repository) {
    repository = await createExpoSqliteSaveRepository();
    const saves = await repository.listSaves();
    activeSaveId = saves[0]?.id;
    if (!activeSaveId) activeSaveId = await seedDemoSave(repository);
  }
  return repository;
}

export async function getActiveSaveId(): Promise<string> {
  await getRepository();
  if (!activeSaveId) throw new Error('No active save available');
  return activeSaveId;
}

export async function setActiveSaveId(saveId: string): Promise<void> {
  activeSaveId = saveId;
}
