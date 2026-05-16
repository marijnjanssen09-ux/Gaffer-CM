import { useState } from 'react';
import { router } from 'expo-router';
import { TextInput } from 'react-native';
import { Card, PrimaryButton, Screen, Title, Body, colors } from '@cmc/ui';
import { createId, inferResult } from '@cmc/domain';
import { getActiveSaveId, getRepository } from '../../src/data/mobileRepository';
export default function NewMatch() { const [opponent,setOpponent]=useState(''); async function logMatch(){ const repo=await getRepository(); const saveId=await getActiveSaveId(); const now=new Date().toISOString(); await repo.addMatch({ id:createId('match'), saveId, playedAt:now, competition:'League', opponent:opponent || 'Manual Opponent', venue:'home', goalsFor:1, goalsAgainst:0, result:inferResult(1,0), cleanSheet:true, notes:'Quick template: 1-0 home win.', createdAt:now, updatedAt:now }, []); router.replace('/(tabs)/dashboard'); } return <Screen><Title>Fast Match Logger</Title><Card><Body>Phase 1 quick template logs a confirmed match locally. Detailed scorer/assist/cards flow comes next.</Body><TextInput value={opponent} onChangeText={setOpponent} placeholder="Opponent" placeholderTextColor={colors.muted} style={{ color: colors.ink, borderColor: colors.line, borderWidth: 1, borderRadius: 12, padding: 12 }} /></Card><PrimaryButton label="Log 1-0 Home Win" onPress={logMatch} /></Screen>; }
