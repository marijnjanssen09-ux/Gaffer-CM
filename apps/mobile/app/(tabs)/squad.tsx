import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import { Link } from 'expo-router';
import { Card, Muted, Pill, Screen, SectionTitle, Title, Body } from '@cmc/ui';
import { getActiveSaveId, getRepository } from '../../src/data/mobileRepository';
import { getAgingRisk, getContractRisk, type SquadPlayer } from '@cmc/domain';
export default function Squad() { const [players,setPlayers]=useState<SquadPlayer[]>([]); useEffect(()=>{ void (async()=>{ const repo=await getRepository(); setPlayers(await repo.listSquadPlayers(await getActiveSaveId())); })(); }, []); return <Screen><Title>Squad Hub</Title><Muted>Confirmed save-specific squad state. Generic reference data stays separate.</Muted><FlatList data={players} keyExtractor={(p)=>p.id} renderItem={({item})=><Link href={`/player/${item.id}`} asChild><Card><SectionTitle>{item.name}</SectionTitle><Body>{item.positions.join('/')} · OVR {item.overall}{item.potential ? ` · POT ${item.potential}`:''}</Body><Muted>Age {item.age} · Contract {item.contractUntilSeason ?? 'unknown'} · {item.role}</Muted><Pill tone={getContractRisk(item,2026)==='urgent'?'warning':getAgingRisk(item)==='high'?'danger':'default'}>{getContractRisk(item,2026)} contract · {getAgingRisk(item)} age risk</Pill></Card></Link>} /> </Screen>; }
