import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const HAZARD_TYPES = [
  { id: 'fire', name: 'Forest Fire', icon: '🔥' },
  { id: 'earthquake', name: 'Earthquake', icon: '🌍' },
  { id: 'flood', name: 'Flash Flood', icon: '🌊' },
  { id: 'cyclone', name: 'Cyclone', icon: '🌀' },
];

export default function SimulationScreen() {
  const [selectedHazard, setSelectedHazard] = useState<string | null>(null);
  const [simulationActive, setSimulationActive] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Simulation Mode</Text>
        <Text style={styles.subtitle}>Practice hazard response in a safe environment</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Select Hazard</Text>
        <View style={styles.hazardGrid}>
          {HAZARD_TYPES.map((h) => (
            <TouchableOpacity
              key={h.id}
              style={[
                styles.hazardCard,
                selectedHazard === h.id && styles.hazardCardActive,
              ]}
              onPress={() => setSelectedHazard(h.id)}
            >
              <Text style={styles.hazardIcon}>{h.icon}</Text>
              <Text style={styles.hazardName}>{h.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Simulation Control</Text>
        <View style={styles.controlPanel}>
          <TouchableOpacity
            style={[
              styles.controlBtn,
              simulationActive ? styles.controlBtnStop : styles.controlBtnStart,
            ]}
            onPress={() => setSimulationActive(!simulationActive)}
          >
            <Text style={styles.controlBtnText}>
              {simulationActive ? 'Stop Simulation' : 'Start Simulation'}
            </Text>
          </TouchableOpacity>
          {simulationActive && (
            <View style={styles.guidanceBox}>
              <Text style={styles.guidanceTitle}>📍 Active Guidance</Text>
              <Text style={styles.guidanceText}>
                Map-based navigation to nearest safety zone enabled. Follow the route for evacuation.
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.drillSection}>
        <Text style={styles.sectionTitle}>Emergency Drill</Text>
        <Text style={styles.drillHint}>Tap falling hazards to score. Streaks multiply!</Text>
        <View style={styles.drillCard}>
          <Text style={styles.drillPlaceholder}>Drill game area</Text>
          <Text style={styles.drillSubtext}>30s timer • Best score tracking</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 28 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.muted, marginTop: 4 },
  section: { marginBottom: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary, marginBottom: 14 },
  hazardGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  hazardCard: {
    width: '47%',
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border.subtle,
  },
  hazardCardActive: {
    borderColor: colors.accent.primary,
    backgroundColor: colors.accent.primary + '15',
  },
  hazardIcon: { fontSize: 36, marginBottom: 8 },
  hazardName: { fontSize: 14, fontWeight: '600', color: colors.text.secondary },
  controlPanel: {},
  controlBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  controlBtnStart: { backgroundColor: colors.safe.primary },
  controlBtnStop: { backgroundColor: colors.alert.danger },
  controlBtnText: { color: colors.text.inverse, fontWeight: '700', fontSize: 16 },
  guidanceBox: {
    marginTop: 16,
    padding: 16,
    backgroundColor: colors.accent.primary + '20',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.accent.primary + '50',
  },
  guidanceTitle: { color: colors.accent.secondary, fontWeight: '700', marginBottom: 8 },
  guidanceText: { color: colors.text.secondary, fontSize: 14 },
  drillSection: {},
  drillHint: { fontSize: 12, color: colors.text.muted, marginBottom: 12 },
  drillCard: {
    height: 140,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    justifyContent: 'center',
    alignItems: 'center',
  },
  drillPlaceholder: { fontSize: 16, color: colors.text.muted },
  drillSubtext: { fontSize: 12, color: colors.text.muted, marginTop: 8 },
});
