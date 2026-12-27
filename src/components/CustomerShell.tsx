import React from 'react';
import {
  Compass,
  GitCompareArrows,
  Home,
  Moon,
  Sun,
  User,
  Store,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import type { RouteId } from '../types';

interface CustomerShellProps {
  children: React.ReactNode;
}

const NAV_LINKS: { label: string; route: RouteId; match: RouteId[] }[] = [
  { label: 'Discover', route: 'home', match: ['home', 'onboarding'] },
  { label: 'Categories', route: 'categories', match: ['categories', 'product', 'storefront'] },
  { label: 'Map', route: 'map', match: ['map'] },
  { label: 'Compare', route: 'compare', match: ['compare', 'reserve'] },
  { label: 'Saved', route: 'profile', match: ['profile', 'request'] },
];

export const CustomerShell: React.FC<CustomerShellProps> = ({ children }) => {
  const { route, navigate, theme, toggleTheme } = useNearby();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] dark:bg-[#101614] text-[#171A1C] dark:text-[#F4F1E9] transition-colors duration-200">
      {/* 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 h-16 bg-[#F7F7F5]/95 dark:bg-[#101614]/95 backdrop-blur-md border-b border-[#E5E8E4] dark:border-[#303A34]">
        <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-headline text-xl font-bold tracking-tight text-[#183C35] dark:text-[#A6C5B3] whitespace-nowrap shrink-0"
          >
            NEARBY
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_LINKS.map((item) => {
              const active = item.match.includes(route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-[#183C35] dark:text-[#A6C5B3] font-semibold'
                      : 'text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#183C35] dark:bg-[#A6C5B3]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + compact theme switch */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-10 h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#B99A68] dark:text-[#C5A879] flex items-center justify-center hover:border-[#B99A68] dark:hover:border-[#C5A879] transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('vendor-dashboard')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <Store className="w-4 h-4" aria-hidden="true" />
              <span>Vendor Portal</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 md:pb-12">
        {children}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="hidden md:block border-t border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#151C19]">
        <div className="max-w-[1200px] mx-auto px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#5D6460] dark:text-[#9AA69F]">
          <div className="flex items-center gap-3">
            <span className="font-headline font-bold text-[#183C35] dark:text-[#A6C5B3]">NEARBY</span>
            <span aria-hidden="true">·</span>
            <span>Zero delivery fees · Zero dark stores · Local Chennai retail</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('request')}
              className="hover:text-[#183C35] dark:hover:text-[#A6C5B3] transition-colors whitespace-nowrap"
            >
              Request an Item
            </button>
            <button
              type="button"
              onClick={() => navigate('onboarding')}
              className="hover:text-[#183C35] dark:hover:text-[#A6C5B3] transition-colors whitespace-nowrap"
            >
              Change Area
            </button>
            <button
              type="button"
              onClick={() => navigate('vendor-onboarding')}
              className="hover:text-[#183C35] dark:hover:text-[#A6C5B3] transition-colors whitespace-nowrap"
            >
              Register a Store
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation (compact <= 64px) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#151C19]/95 backdrop-blur-md border-t border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-around px-2"
      >
        {[
          { label: 'Discover', route: 'home' as RouteId, icon: Home, match: ['home', 'categories', 'product', 'storefront', 'onboarding'] },
          { label: 'Map', route: 'map' as RouteId, icon: Compass, match: ['map'] },
          { label: 'Compare', route: 'compare' as RouteId, icon: GitCompareArrows, match: ['compare', 'reserve'] },
          { label: 'Saved', route: 'profile' as RouteId, icon: User, match: ['profile', 'request'] },
        ].map((item) => {
          const Icon = item.icon;
          const active = item.match.includes(route);
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => navigate(item.route)}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] h-12 rounded-lg text-xs font-medium transition-colors ${
                active
                  ? 'text-[#183C35] dark:text-[#A6C5B3]'
                  : 'text-[#5D6460] dark:text-[#9AA69F]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
