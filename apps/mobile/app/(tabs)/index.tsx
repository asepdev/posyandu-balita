import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MobileApiError, mobileApi } from "@/src/services/api";
import { colors } from "@/src/theme/colors";
import type { HealthData } from "@/src/types/api";

export default function HomeScreen() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await mobileApi.health();
      setHealth(res.data);
    } catch (err) {
      setHealth(null);
      setError(
        err instanceof MobileApiError
          ? err.message
          : "Gagal memeriksa koneksi API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void checkHealth();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.heroCard}>
        <Text style={styles.heroEyebrow}>APLIKASI KADER · FASE 1</Text>
        <Text style={styles.heroTitle}>Sistem Posyandu Balita</Text>
        <Text style={styles.heroSubtitle}>
          Pencatatan kunjungan, pengukuran balita, pemeriksaan, dan imunisasi
          terhubung langsung ke Flask REST API.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Status Koneksi API</Text>
        <Text style={styles.endpointText}>{mobileApi.baseUrl}</Text>

        {loading ? (
          <View style={styles.statusRow}>
            <ActivityIndicator size="small" color={colors.primary} />
            <Text style={styles.mutedText}>Memeriksa koneksi...</Text>
          </View>
        ) : health ? (
          <View style={[styles.badge, { backgroundColor: colors.status.successBg }]}>
            <Text style={[styles.badgeText, { color: colors.status.success }]}>
              ● Terhubung ({health.service} · DB {health.database})
            </Text>
          </View>
        ) : (
          <View style={[styles.badge, { backgroundColor: colors.status.dangerBg }]}>
            <Text style={[styles.badgeText, { color: colors.status.danger }]}>
              ● {error}
            </Text>
          </View>
        )}

        <Pressable
          onPress={() => void checkHealth()}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && { backgroundColor: colors.primaryPressed },
          ]}
        >
          <Text style={styles.primaryButtonText}>Cek Ulang Koneksi</Text>
        </Pressable>
      </View>

      <View style={styles.grid}>
        {[
          { label: "Balita", value: "0", phase: "Fase 4" },
          { label: "Kunjungan", value: "0", phase: "Fase 4" },
          { label: "Pengukuran", value: "0", phase: "Fase 5" },
          { label: "Imunisasi", value: "0", phase: "Fase 5" },
        ].map((item) => (
          <View key={item.label} style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>{item.label}</Text>
            <Text style={styles.kpiValue}>{item.value}</Text>
            <Text style={styles.kpiPhase}>{item.phase}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    padding: 16,
    gap: 16,
  },
  heroCard: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 20,
    gap: 6,
  },
  heroEyebrow: {
    color: colors.maroon[200],
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  heroTitle: {
    color: colors.text.onPrimary,
    fontSize: 22,
    fontWeight: "700",
  },
  heroSubtitle: {
    color: colors.maroon[100],
    fontSize: 13,
    lineHeight: 20,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text.primary,
  },
  endpointText: {
    fontSize: 12,
    color: colors.text.muted,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  mutedText: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "600",
  },
  primaryButton: {
    minHeight: 48,
    backgroundColor: colors.primary,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  primaryButtonText: {
    color: colors.text.onPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  kpiCard: {
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 4,
    borderTopColor: colors.primary,
    padding: 14,
    gap: 4,
  },
  kpiLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: "500",
  },
  kpiValue: {
    fontSize: 26,
    fontWeight: "700",
    color: colors.text.primary,
    fontVariant: ["tabular-nums"],
  },
  kpiPhase: {
    fontSize: 11,
    color: colors.text.muted,
  },
});
