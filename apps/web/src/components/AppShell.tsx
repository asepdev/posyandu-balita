"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", badge: "Aktif" },
  { href: "/dashboard#posyandu", label: "Master Posyandu", badge: "Fase 4" },
  { href: "/dashboard#kader", label: "Manajemen Kader", badge: "Fase 4" },
  { href: "/dashboard#balita", label: "Data Balita & Wali", badge: "Fase 4" },
  { href: "/dashboard#pengukuran", label: "Pengukuran & Gizi", badge: "Fase 5" },
  { href: "/dashboard#imunisasi", label: "Imunisasi", badge: "Fase 5" },
  { href: "/dashboard#laporan", label: "Laporan", badge: "Fase 8" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-canvas text-text-primary">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-surface border-r border-border">
        <div className="h-16 px-5 flex items-center gap-3 border-b border-border">
          <div className="w-9 h-9 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-sm shadow-sm">
            PB
          </div>
          <div>
            <p className="font-bold text-sm text-text-primary leading-tight">
              Posyandu Balita
            </p>
            <p className="text-xs text-text-muted">Panel Administrasi</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-soft text-primary border-l-3 border-primary"
                    : "text-text-secondary hover:bg-maroon-50 hover:text-primary"
                }`}
              >
                <span>{item.label}</span>
                {!isActive && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-surface-subtle text-text-muted">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <Link
            href="/login"
            className="w-full inline-flex items-center justify-center px-3 py-2 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-maroon-50 transition-colors"
          >
            Halaman Login
          </Link>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-surface border-b border-border px-4 lg:px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden px-3 py-1.5 rounded-lg border border-border text-sm font-medium text-text-primary hover:bg-maroon-50"
              aria-label="Buka navigasi"
            >
              Menu
            </button>
            <div>
              <h1 className="text-base font-bold text-text-primary">
                Sistem Posyandu Balita
              </h1>
              <p className="text-xs text-text-muted hidden sm:block">
                Monorepo Web · Next.js App Router · Tema Merah Marun
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-soft text-primary">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Fase 1 · Dev
            </span>
          </div>
        </header>

        {mobileOpen && (
          <div className="lg:hidden bg-surface border-b border-border px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:bg-maroon-50 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-primary"
            >
              Halaman Login
            </Link>
          </div>
        )}

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
