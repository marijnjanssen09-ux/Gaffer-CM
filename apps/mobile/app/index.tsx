import { Link } from 'expo-router';
import { Card, PrimaryButton, Screen, Title, Body } from '@cmc/ui';
import { Disclaimer } from '../src/components/Disclaimer';
export default function Index() { return <Screen><Title>Career Mode Command Center</Title><Disclaimer /><Card><Body>Your local-first command center starts with fast manual save tracking. Create or open a guest save; cloud, AI, and scanner features remain opt-in later.</Body></Card><Link href="/(tabs)/dashboard" asChild><PrimaryButton label="Open Demo Save" /></Link><Link href="/saves/new" asChild><PrimaryButton label="Create Manual Save" /></Link></Screen>; }
