import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { MobileApiError, mobileApi } from "@/src/services/api";
import { colors } from "@/src/theme/colors";

export default function AccountScreen() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setError(null);
    setFeedback(null);

    if (identifier.trim().length < 3 || password.length < 6) {
      setError("Isi email/username (min 3 karakter) dan kata sandi (min 6 karakter).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await mobileApi.login({
        identifier: identifier.trim(),
        password,
      });
      setFeedback(res.message);
    } catch (err) {
      setError(
        err instanceof MobileApiError
          ? err.message
          : "Gagal menghubungi server autentikasi."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.title}>Masuk Akun Kader</Text>
        <Text style={styles.subtitle}>
          Uji autentikasi API (`/api/v1/auth/login`) dan fallback non-biometrik.
        </Text>

        {error ? (
          <View style={[styles.alert, { backgroundColor: colors.status.dangerBg }]}>
            <Text style={{ color: colors.status.danger, fontSize: 13 }}>{error}</Text>
          </View>
        ) : null}

        {feedback ? (
          <View style={[styles.alert, { backgroundColor: colors.status.successBg }]}>
            <Text style={{ color: colors.status.success, fontSize: 13 }}>{feedback}</Text>
          </View>
        ) : null}

        <Text style={styles.label}>Email atau Username</Text>
        <TextInput
          value={identifier}
          onChangeText={setIdentifier}
          placeholder="kader@posyandu.id"
          placeholderTextColor={colors.text.muted}
          autoCapitalize="none"
          style={styles.input}
        />

        <Text style={styles.label}>Kata Sandi</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          placeholderTextColor={colors.text.muted}
          secureTextEntry
          style={styles.input}
        />

        <Pressable
          onPress={() => void handleLogin()}
          disabled={submitting}
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && { backgroundColor: colors.primaryPressed },
            submitting && { opacity: 0.6 },
          ]}
        >
          <Text style={styles.primaryButtonText}>
            {submitting ? "Memproses..." : "Masuk"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Persiapan Kamera & Face Recognition</Text>
        <Text style={styles.subtitle}>
          Izin kamera Android (`CAMERA`) dan iOS (`NSCameraUsageDescription`) telah
          dikonfigurasi pada `app.json`. Modul pengambilan wajah dan verifikasi ke
          backend akan diaktifkan pada Fase 3 & Fase 7.
        </Text>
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
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text.primary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 19,
  },
  alert: {
    padding: 12,
    borderRadius: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text.primary,
    marginTop: 4,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: colors.text.primary,
    backgroundColor: colors.surface,
  },
  primaryButton: {
    minHeight: 48,
    backgroundColor: colors.primary,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
  },
  primaryButtonText: {
    color: colors.text.onPrimary,
    fontSize: 14,
    fontWeight: "700",
  },
});
