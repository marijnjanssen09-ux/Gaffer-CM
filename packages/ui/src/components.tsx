import type { PropsWithChildren, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radii, spacing, typography } from './theme';

export function Screen({ children }: PropsWithChildren) { return <View style={styles.screen}>{children}</View>; }
export function Card({ children }: PropsWithChildren) { return <View style={styles.card}>{children}</View>; }
export function Title({ children }: PropsWithChildren) { return <Text style={styles.title}>{children}</Text>; }
export function SectionTitle({ children }: PropsWithChildren) { return <Text style={styles.sectionTitle}>{children}</Text>; }
export function Body({ children }: PropsWithChildren) { return <Text style={styles.body}>{children}</Text>; }
export function Muted({ children }: PropsWithChildren) { return <Text style={styles.muted}>{children}</Text>; }
export function Pill({ children, tone = 'default' }: PropsWithChildren<{ tone?: 'default' | 'success' | 'warning' | 'danger' }>) { return <View style={[styles.pill, tone === 'success' && styles.successPill, tone === 'warning' && styles.warningPill, tone === 'danger' && styles.dangerPill]}><Text style={styles.pillText}>{children}</Text></View>; }
export function PrimaryButton({ label, onPress, icon }: { label: string; onPress?: () => void; icon?: ReactNode }) { return <Pressable accessibilityRole="button" style={styles.button} onPress={onPress}>{icon}<Text style={styles.buttonText}>{label}</Text></Pressable>; }
export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.lg, gap: spacing.lg },
  card: { backgroundColor: colors.panel, borderColor: colors.line, borderWidth: 1, borderRadius: radii.lg, padding: spacing.lg, gap: spacing.sm },
  title: { color: colors.ink, fontSize: typography.title, fontWeight: '800' },
  sectionTitle: { color: colors.ink, fontSize: typography.h3, fontWeight: '700' },
  body: { color: colors.ink, fontSize: typography.body, lineHeight: 21 },
  muted: { color: colors.muted, fontSize: typography.caption, lineHeight: 18 },
  pill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, backgroundColor: colors.panelAlt, borderColor: colors.line, borderWidth: 1 },
  successPill: { backgroundColor: '#123B2B', borderColor: colors.accent }, warningPill: { backgroundColor: '#3E3010', borderColor: colors.warning }, dangerPill: { backgroundColor: '#431B24', borderColor: colors.danger },
  pillText: { color: colors.ink, fontSize: typography.caption, fontWeight: '700' },
  button: { minHeight: 48, borderRadius: radii.md, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg },
  buttonText: { color: '#06100B', fontWeight: '800', fontSize: typography.body }
});
