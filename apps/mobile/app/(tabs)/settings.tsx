import { useEffect, useState } from 'react';
import { Card, Muted, Pill, Screen, SectionTitle, Title, Body } from '@cmc/ui';
import { getActiveSaveId, getRepository } from '../../src/data/mobileRepository';
import type { SaveSettings } from '@cmc/domain';
import { Disclaimer } from '../../src/components/Disclaimer';
export default function Settings() { const [settings,setSettings]=useState<SaveSettings>(); useEffect(()=>{ void (async()=>{ const repo=await getRepository(); setSettings(await repo.getSettings(await getActiveSaveId())); })(); }, []); const rules=settings?.realismRules; return <Screen><Title>Settings & Realism</Title><Disclaimer /><Card><SectionTitle>Realism profile</SectionTitle><Body>{rules?.preset ?? 'Not configured'}</Body><Muted>Incoming cap {rules?.maxIncomingTransfersPerSeason}; outgoing cap {rules?.maxOutgoingTransfersPerSeason}; youth promotions {rules?.mustPromoteYouthPerSeason}/season.</Muted><Pill>Manual-first MVP</Pill></Card><Card><SectionTitle>Privacy defaults</SectionTitle><Muted>Cloud backup, analytics, and cloud OCR default off. Guest saves remain migratable to account later.</Muted></Card></Screen>; }
