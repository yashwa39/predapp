import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';

const ALERTS = [
  { id: '1', type: 'System Check', message: 'All sensors operational. No threats detected.', time: '2 min ago', status: 'safe' },
  { id: '2', type: 'Update', message: 'New hazard data synced for Bihar region.', time: '15 min ago', status: 'info' },
];

export default function AlertsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Alerts Center</Text>
        <Text style={styles.subtitle}>Personalized, multilingual emergency notifications</Text>
      </View>

      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <View style={styles.statusIndicator} />
          <Text style={styles.statusTitle}>No Active Alerts</Text>
        </View>
        <Text style={styles.statusText}>
          Your area is currently safe. Alerts will appear here instantly when hazards are detected (&lt;20ms).
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Recent Activity</Text>
      {ALERTS.map((a) => (
        <View key={a.id} style={[styles.alertCard, a.status === 'safe' && styles.alertCardSafe]}>
          <Text style={styles.alertType}>{a.type}</Text>
          <Text style={styles.alertMessage}>{a.message}</Text>
          <Text style={styles.alertTime}>{a.time}</Text>
        </View>
      ))}

      <View style={styles.twoWayBox}>
        <Text style={styles.twoWayTitle}>Two-Way Communication</Text>
        <Text style={styles.twoWayText}>
          During emergencies, send feedback and receive reassurance. Active listening and empathy-driven support.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.muted, marginTop: 4 },
  statusCard: {
    backgroundColor: colors.safe.primary + '15',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.safe.primary + '40',
    marginBottom: 24,
  },
  statusHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.safe.primary,
    marginRight: 10,
  },
  statusTitle: { fontSize: 18, fontWeight: '700', color: colors.safe.primary },
  statusText: { color: colors.text.secondary, fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary, marginBottom: 12 },
  alertCard: {
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  alertCardSafe: { borderLeftWidth: 4, borderLeftColor: colors.safe.primary },
  alertType: { fontSize: 14, fontWeight: '700', color: colors.text.primary },
  alertMessage: { fontSize: 14, color: colors.text.secondary, marginTop: 4 },
  alertTime: { fontSize: 12, color: colors.text.muted, marginTop: 8 },
  twoWayBox: {
    marginTop: 20,
    padding: 16,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  twoWayTitle: { fontSize: 16, fontWeight: '700', color: colors.text.primary, marginBottom: 8 },
  twoWayText: { fontSize: 14, color: colors.text.muted },
});
