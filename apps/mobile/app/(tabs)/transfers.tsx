import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { Card, Muted, Pill, Screen, SectionTitle, Title, Body } from '@cmc/ui';
import { getActiveSaveId, getRepository } from '../../src/data/mobileRepository';
import type { TransferTarget } from '@cmc/domain';
export default function Transfers() { const [targets,setTargets]=useState<TransferTarget[]>([]); useEffect(()=>{ void (async()=>{ const repo=await getRepository(); setTargets(await repo.listTransferTargets(await getActiveSaveId())); })(); }, []); return <Screen><Title>Transfer Scout</Title><Muted>Fit score uses squad weakness, age, wage, and realism constraints. Advanced scouting is Phase 2.</Muted><FlatList data={targets} keyExtractor={(t)=>t.id} renderItem={({item})=><Card><SectionTitle>{item.name}</SectionTitle><Body>{item.positions.join('/')} · Age {item.age ?? '—'} · OVR {item.overall ?? '—'} / POT {item.potential ?? '—'}</Body><Pill tone={(item.fitScore??0)>80?'success':'default'}>{item.fitScore ?? 0}% fit</Pill>{item.fitReasons.map((r)=><Muted key={r}>• {r}</Muted>)}</Card>} /></Screen>; }
