"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { ApiError, apiClient } from "@/services/api";
import type { HealthData } from "@/types/api";

const KPI_CARDS = [
  { label: "Total Balita Terdaftar", value: "0", note: "Siap diisi pada Fase 4" },
  { label: "Posyandu Aktif", value: "0", note: "Master data Posyandu" },
  { label: "Kader Bertugas", value: "0", note: "Penugasan kader" },
  { label: "Kunjungan Bulan Ini", value: "0", note: "Pengukuran & imunisasi" },
];

export default function DashboardPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const checkHealth = async () => {
    setLoading(true);
    setHealthError(null);
    try {
      const res = await apiClient.health();
      setHealth(res.data);
    } catch (err) {
      setHealth(null);
      setHealthError(
        err instanceof ApiError
          ? err.message
          : "Gagal memeriksa status layanan API."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void checkHealth();
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <section className="rounded-xl bg-gradient-to-r from-maroon-800 to-maroon-900 text-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-maroon-200 font-semibold">
              Dashboard Operasional
            </p>
            <h2 className="text-2xl font-bold mt-1">
              Selamat Datang di Sistem Posyandu Balita
            </h2>
            <p className="text-sm text-maroon-100 mt-1 max-w-2xl">
              Fondasi aplikasi web Next.js telah terhubung dengan API Client
              terpusat menuju Flask REST API (`/api/v1`) dan tema Merah Marun.
            </p>
          </div>
          <Link
            href="/login"
            className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-white text-primary font-semibold text-sm hover:bg-maroon-50 transition-colors"
          >
            Uji Halaman Login
          </Link>
        </section>

        {/* Live API Health Card */}
        <section className="rounded-xl bg-surface border border-border p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-text-primary">
              Status Koneksi Backend Flask API & MySQL
            </h3>
            {loading ? (
              <p className="text-sm text-text-muted">
                Memeriksa koneksi ke `/api/v1/health`...
              </p>
            ) : health ? (
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F0FDF4] text-[#15803D]">
                  ● Terhubung
                </span>
                <span className="text-text-secondary">
                  Service: <strong className="font-mono">{health.service}</strong>{" "}
                  ({health.version}) · Database:{" "}
                  <strong className="font-mono">{health.database}</strong>
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FEF2F2] text-[#DC2626]">
                  ● Belum Terhubung
                </span>
                <span className="text-text-secondary">{healthError}</span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => void checkHealth()}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover active:bg-primary-active disabled:opacity-60 transition-colors"
          >
            {loading ? "Memeriksa..." : "Cek Ulang Koneksi"}
          </button>
        </section>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_CARDS.map((card) => (
            <div
              key={card.label}
              className="rounded-xl bg-surface border border-border p-5 border-t-4 border-t-primary"
            >
              <p className="text-xs font-medium text-text-secondary">
                {card.label}
              </p>
              <p className="text-3xl font-bold font-mono text-text-primary mt-2">
                {card.value}
              </p>
              <p className="text-xs text-text-muted mt-1">{card.note}</p>
            </div>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
