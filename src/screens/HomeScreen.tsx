import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const metrics = [
    { label: 'Temperature', value: '28°C', status: 'normal', icon: '🌡️' },
    { label: 'Gas Level', value: '42 ppm', status: 'safe', icon: '💨' },
    { label: 'Vibration', value: 'Low', status: 'normal', icon: '📳' },
    { label: 'Pressure', value: '1013 hPa', status: 'normal', icon: '📊' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>PREDATOR</Text>
        <Text style={styles.subtitle}>Millisecond Response to Save Lives</Text>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>All Systems Safe</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Real-Time Metrics</Text>
        <Text style={styles.sectionSubtitle}>State: Bihar • Updated &lt;20ms ago</Text>
        <View style={styles.metricsGrid}>
          {metrics.map((m, i) => (
            <View key={i} style={styles.metricCard}>
              <Text style={styles.metricIcon}>{m.icon}</Text>
              <Text style={styles.metricLabel}>{m.label}</Text>
              <Text style={styles.metricValue}>{m.value}</Text>
              <View style={[styles.metricBadge, m.status === 'safe' && styles.badgeSafe]}>
                <Text style={styles.metricBadgeText}>{m.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>🗺️</Text>
            <Text style={styles.actionLabel}>Hazard Map</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>🤖</Text>
            <Text style={styles.actionLabel}>AI Guide</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionIcon}>🎮</Text>
            <Text style={styles.actionLabel}>Simulation</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.edgeInfo}>
        <Text style={styles.edgeLabel}>⚡ Edge AI Processing</Text>
        <Text style={styles.edgeValue}>Response: &lt;20ms</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 24 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 12,
    color: colors.text.muted,
    marginTop: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: colors.safe.primary + '20',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.safe.primary,
    marginRight: 8,
  },
  statusText: { color: colors.safe.primary, fontWeight: '600', fontSize: 14 },
  section: { marginBottom: 28 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  sectionSubtitle: { fontSize: 12, color: colors.text.muted, marginBottom: 12 },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  metricCard: {
    width: (width - 52) / 2,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  metricIcon: { fontSize: 24, marginBottom: 8 },
  metricLabel: { fontSize: 12, color: colors.text.muted, marginBottom: 4 },
  metricValue: { fontSize: 18, fontWeight: '700', color: colors.text.primary },
  metricBadge: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: colors.background.tertiary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeSafe: { backgroundColor: colors.safe.primary + '30' },
  metricBadgeText: {
    fontSize: 11,
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },
  actionRow: { flexDirection: 'row', gap: 12 },
  actionCard: {
    flex: 1,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionLabel: { fontSize: 12, color: colors.text.secondary, fontWeight: '600' },
  edgeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.accent.primary + '15',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.accent.primary + '40',
  },
  edgeLabel: { color: colors.accent.secondary, fontWeight: '600' },
  edgeValue: { color: colors.accent.secondary, fontSize: 12 },
});
