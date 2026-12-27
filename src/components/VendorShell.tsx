import React, { useState } from 'react';
import {
  LayoutDashboard,
  Layers,
  PackageCheck,
  TrendingUp,
  UserCheck,
  Moon,
  Sun,
  Smartphone,
  Menu,
  X,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import type { RouteId } from '../types';

interface VendorShellProps {
  children: React.ReactNode;
}

const VENDOR_NAV: { label: string; route: RouteId; icon: React.ElementType }[] = [
  { label: 'Dashboard', route: 'vendor-dashboard', icon: LayoutDashboard },
  { label: 'Catalogue & Add', route: 'vendor-catalogue', icon: Layers },
  { label: 'Inventory & Pricing', route: 'vendor-inventory', icon: PackageCheck },
  { label: 'Offers & Analytics', route: 'vendor-growth', icon: TrendingUp },
  { label: 'Store KYC & Profile', route: 'vendor-onboarding', icon: UserCheck },
];

export const VendorShell: React.FC<VendorShellProps> = ({ children }) => {
  const {
    route,
    navigate,
    theme,
    toggleTheme,
    reservations,
    requests,
    vendorProfile,
  } = useNearby();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeHoldCount = reservations.filter((r) => r.status === 'Active Hold').length;
  const openRequestsCount = requests.filter((r) => !r.reply).length;

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-6 gap-8">
      <div className="flex flex-col gap-8">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate('vendor-dashboard')}
            className="text-left"
          >
            <span className="font-headline text-xl font-bold tracking-tight text-[#183C35] dark:text-[#A6C5B3] block">
              NEARBY
            </span>
            <span className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
              Vendor Partner · Verified
            </span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden w-8 h-8 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-center"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Vendor navigation" className="flex flex-col gap-1">
          {VENDOR_NAV.map((item) => {
            const Icon = item.icon;
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  navigate(item.route);
                  setDrawerOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0]'
                    : 'text-[#5D6460] dark:text-[#9AA69F] hover:bg-[#F1F2EE] dark:hover:bg-[#1E2622] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </span>
                {item.route === 'vendor-dashboard' && (activeHoldCount + openRequestsCount > 0) && (
                  <span className="font-mono text-xs tabular-nums opacity-80">
                    {activeHoldCount + openRequestsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-[#E5E8E4] dark:border-[#303A34] text-xs text-[#5D6460] dark:text-[#9AA69F] flex flex-col gap-1">
          <p className="font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
            {vendorProfile.storeName}
          </p>
          <p className="font-mono truncate">{vendorProfile.gstin}</p>
          <p className="mt-1">
            {activeHoldCount} active holds · {openRequestsCount} open enquiries
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-5 border-t border-[#E5E8E4] dark:border-[#303A34]">
        <button
          type="button"
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
        >
          <span className="flex items-center gap-2">
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C5A879]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#B99A68]" aria-hidden="true" />
            )}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </span>
          <span className="font-mono text-[#5D6460] dark:text-[#9AA69F]">Theme</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          <Smartphone className="w-4 h-4" aria-hidden="true" />
          <span>Switch to Customer App</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F7F7F5] dark:bg-[#101614] text-[#171A1C] dark:text-[#F4F1E9] transition-colors duration-200">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-[#1A211E] border-r border-[#E5E8E4] dark:border-[#303A34] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 flex"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-white dark:bg-[#1A211E] h-full border-r border-[#E5E8E4] dark:border-[#303A34]"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 bg-white/95 dark:bg-[#1A211E]/95 backdrop-blur-md border-b border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open vendor menu"
              className="w-9 h-9 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-center"
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-headline text-base font-bold text-[#183C35] dark:text-[#A6C5B3]">
              NEARBY Vendor
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="text-xs font-semibold text-[#183C35] dark:text-[#A6C5B3] whitespace-nowrap"
          >
            Customer App →
          </button>
        </header>

        <main className="flex-1 w-full max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
