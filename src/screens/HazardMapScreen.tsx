import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const HAZARDS = [
  { id: '1', type: 'Earthquake', severity: 'medium', region: 'North India', lat: 28.6, lng: 77.2 },
  { id: '2', type: 'Forest Fire', severity: 'high', region: 'Central', lat: 22.5, lng: 77.5 },
  { id: '3', type: 'Flash Flood', severity: 'low', region: 'East', lat: 25.4, lng: 85.1 },
];

export default function HazardMapScreen() {
  const [selectedState, setSelectedState] = useState('Bihar');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>3D Hazard Map</Text>
        <Text style={styles.subtitle}>Global real-time threat visualization</Text>
      </View>

      <View style={styles.mapPlaceholder}>
        <View style={styles.mapOverlay}>
          <Text style={styles.mapTitle}>Interactive Map</Text>
          <Text style={styles.mapHint}>Integrates with international hazard databases</Text>
          <Text style={styles.mapHint}>Earthquake • Cyclone • Storm • Fire • Flood • Tsunami</Text>
        </View>
      </View>

      <View style={styles.stateSelector}>
        <Text style={styles.selectorLabel}>State / Region</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stateScroll}>
          {['Bihar', 'UP', 'Maharashtra', 'Delhi', 'Kerala', 'Gujarat'].map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.stateChip, selectedState === s && styles.stateChipActive]}
              onPress={() => setSelectedState(s)}
            >
              <Text style={[styles.stateChipText, selectedState === s && styles.stateChipTextActive]}>
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.hazardList}>
        <Text style={styles.sectionTitle}>Active Hazards</Text>
        {HAZARDS.map((h) => (
          <View
            key={h.id}
            style={[
              styles.hazardCard,
              h.severity === 'high' && styles.severityHigh,
              h.severity === 'medium' && styles.severityMedium,
              h.severity === 'low' && styles.severityLow,
            ]}
          >
            <View style={styles.hazardHeader}>
              <Text style={styles.hazardType}>{h.type}</Text>
              <View
                style={[
                  styles.severityBadge,
                  h.severity === 'high' && styles.badgeHigh,
                  h.severity === 'medium' && styles.badgeMedium,
                  h.severity === 'low' && styles.badgeLow,
                ]}
              >
                <Text style={styles.severityText}>{h.severity}</Text>
              </View>
            </View>
            <Text style={styles.hazardRegion}>{h.region}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background.primary },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text.primary },
  subtitle: { fontSize: 12, color: colors.text.muted, marginTop: 4 },
  mapPlaceholder: {
    height: 220,
    backgroundColor: colors.background.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    overflow: 'hidden',
    marginBottom: 20,
  },
  mapOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  mapTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary, marginBottom: 8 },
  mapHint: { fontSize: 12, color: colors.text.muted },
  stateSelector: { marginBottom: 24 },
  selectorLabel: { fontSize: 14, fontWeight: '600', color: colors.text.secondary, marginBottom: 8 },
  stateScroll: { flexDirection: 'row', gap: 8 },
  stateChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.background.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border.subtle,
  },
  stateChipActive: {
    backgroundColor: colors.accent.primary + '30',
    borderColor: colors.accent.primary,
  },
  stateChipText: { color: colors.text.secondary, fontWeight: '600' },
  stateChipTextActive: { color: colors.accent.secondary },
  hazardList: {},
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary, marginBottom: 12 },
  hazardCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  severityMedium: { borderColor: colors.alert.warning, backgroundColor: colors.alert.warning + '15' },
  severityHigh: { borderColor: colors.alert.danger, backgroundColor: colors.alert.danger + '15' },
  severityLow: { borderColor: colors.safe.primary, backgroundColor: colors.safe.primary + '15' },
  hazardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  hazardType: { fontSize: 16, fontWeight: '700', color: colors.text.primary },
  severityBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  badgeMedium: { backgroundColor: colors.alert.warning },
  badgeHigh: { backgroundColor: colors.alert.danger },
  badgeLow: { backgroundColor: colors.safe.primary },
  severityText: { fontSize: 12, color: colors.text.inverse, fontWeight: '700', textTransform: 'capitalize' },
  hazardRegion: { fontSize: 13, color: colors.text.muted, marginTop: 4 },
});
