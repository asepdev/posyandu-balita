"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ApiError, apiClient } from "@/services/api";

interface FieldErrors {
  identifier?: string;
  password?: string;
}

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    if (identifier.trim().length < 3) {
      nextErrors.identifier = "Masukkan email atau username minimal 3 karakter.";
    }
    if (password.length < 6) {
      nextErrors.password = "Kata sandi minimal 6 karakter.";
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setSuccessMessage(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await apiClient.login({
        identifier: identifier.trim(),
        password,
      });
      setSuccessMessage(response.message);
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
      } else {
        setServerError("Terjadi kesalahan tak terduga saat mencoba masuk.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-canvas">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-maroon-800 via-maroon-900 to-maroon-950 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center font-bold">
            PB
          </div>
          <span className="font-bold text-lg">Sistem Posyandu Balita</span>
        </div>

        <div className="space-y-4 max-w-md">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/15 text-maroon-100">
            Terintegrasi Web & Mobile
          </span>
          <h1 className="text-3xl font-bold leading-tight">
            Pantau Tumbuh Kembang & Layanan Kesehatan Balita Secara Terpusat
          </h1>
          <p className="text-sm text-maroon-100 leading-relaxed">
            Satu backend API dan satu basis data terpusat untuk pencatatan
            kunjungan posyandu, pengukuran antropometri, pemeriksaan kesehatan,
            dan riwayat imunisasi.
          </p>
        </div>

        <p className="text-xs text-maroon-200">
          © 2026 Sistem Posyandu Balita · Autentikasi Token & Face Recognition
        </p>
      </div>

      {/* Right Login Form */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-surface border border-border rounded-2xl p-8 shadow-sm space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Masuk Akun Petugas
            </p>
            <h2 className="text-2xl font-bold text-text-primary mt-1">
              Selamat Datang Kembali
            </h2>
            <p className="text-sm text-text-secondary mt-1">
              Gunakan email/username dan kata sandi, atau verifikasi wajah pada
              Fase 3.
            </p>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] px-4 py-3 text-sm"
            >
              {serverError}
            </div>
          )}

          {successMessage && (
            <div
              role="status"
              className="rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] px-4 py-3 text-sm"
            >
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="identifier"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                Email atau Username
              </label>
              <input
                id="identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="kader@posyandu.id"
                className="w-full h-11 px-3.5 rounded-lg border border-border bg-surface text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20"
              />
              {fieldErrors.identifier && (
                <p className="text-xs text-[#DC2626] mt-1">
                  {fieldErrors.identifier}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-text-primary mb-1.5"
              >
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 px-3.5 rounded-lg border border-border bg-surface text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20"
              />
              {fieldErrors.password && (
                <p className="text-xs text-[#DC2626] mt-1">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover active:bg-primary-active disabled:opacity-60 transition-colors"
            >
              {submitting ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-surface px-3 text-text-muted">atau</span>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="w-full h-11 rounded-lg border border-primary/40 text-primary/70 text-sm font-medium bg-maroon-50/50 cursor-not-allowed"
          >
            Verifikasi Wajah (Tersedia di Fase 3)
          </button>

          <div className="text-center">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-primary hover:underline"
            >
              ← Kembali ke Dashboard Awal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
