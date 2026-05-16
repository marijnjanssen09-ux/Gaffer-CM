import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { Card, Muted, Pill, Screen, SectionTitle, Title, Body } from '@cmc/ui';
import { getActiveSaveId, getRepository } from '../../src/data/mobileRepository';
import { recommendYouthAction, type YouthPlayer } from '@cmc/domain';
export default function Youth() { const [players,setPlayers]=useState<YouthPlayer[]>([]); useEffect(()=>{ void (async()=>{ const repo=await getRepository(); setPlayers(await repo.listYouthPlayers(await getActiveSaveId())); })(); }, []); return <Screen><Title>Youth Academy</Title><Muted>Track scout region, ranges, readiness, and expiring decisions.</Muted><FlatList data={players} keyExtractor={(p)=>p.id} renderItem={({item})=><Card><SectionTitle>{item.name}</SectionTitle><Body>{item.bestPosition ?? 'Position TBD'} · OVR {item.overallRange.join('-')} · POT {item.potentialRange.join('-')}</Body><Pill tone={recommendYouthAction(item)==='promote'?'success':'default'}>{recommendYouthAction(item)}</Pill><Muted>{item.scoutRegion} {item.country ? `· ${item.country}`:''}</Muted></Card>} /></Screen>; }
