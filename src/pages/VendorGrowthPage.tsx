import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { WEEKLY_ANALYTICS, formatINR } from '../data/seedData';

export const VendorGrowthPage: React.FC = () => {
  const { vendorOffers, addVendorOffer, vendorProfile } = useNearby();
  const [showNewForm, setShowNewForm] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('Valid in T. Nagar · Counter pickup only');
  const [kind, setKind] = useState<'Active' | 'Sponsored'>('Active');

  const maxViews = Math.max(...WEEKLY_ANALYTICS.map((d) => d.views));

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addVendorOffer({
      title,
      subtitle,
      kind,
      budget: kind === 'Sponsored' ? '₹500/week' : undefined,
    });
    setTitle('');
    setShowNewForm(false);
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            Offers, Analytics & Plan
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
            Track neighbourhood search impressions, manage store promotions, and view your zero-commission plan.
          </p>
        </div>
        <span className="text-xs font-semibold text-[#5C4724] dark:text-[#EAD9BC] bg-[#F5EFE4] dark:bg-[#332B1D] px-3.5 py-2 rounded-lg tabular-nums self-start sm:self-auto whitespace-nowrap">
          Growth Plan · {formatINR(vendorProfile.planPrice)}/mo
        </span>
      </header>

      {/* 3-Column Metrics */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Direction Taps (30d)
          </span>
          <span className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
            318
          </span>
          <span className="text-xs text-[#244D44] dark:text-[#8EB29D]">
            +24% vs last month
          </span>
        </div>

        <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Store Reservations (30d)
          </span>
          <span className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
            64
          </span>
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            86% pickup completion
          </span>
        </div>

        <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Estimated Walk-in GMV
          </span>
          <span className="font-headline text-3xl font-bold text-[#5C4724] dark:text-[#C5A879] tabular-nums">
            ₹4,82,900
          </span>
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
            ₹0 platform commission paid
          </span>
        </div>
      </section>

      {/* Clean Bar Chart */}
      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            Weekly Storefront Views
          </h2>
          <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            1,842 views · 64 holds
          </span>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
          {WEEKLY_ANALYTICS.map((entry) => {
            const pct = Math.round((entry.views / maxViews) * 100);
            return (
              <div key={entry.day} className="flex flex-col items-center gap-2 h-full justify-end">
                <span className="font-mono text-[11px] text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
                  {entry.views}
                </span>
                <div className="w-full max-w-[44px] h-full flex items-end bg-[#F1F2EE] dark:bg-[#151C19] rounded-md overflow-hidden">
                  <div
                    className="w-full bg-[#183C35] dark:bg-[#A6C5B3] rounded-t-md transition-all"
                    style={{ height: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-[#5D6460] dark:text-[#9AA69F]">
                  {entry.day}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offers & Plan Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <section className="lg:col-span-7 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Active Offers & Sponsored Boosts
            </h2>
            <button
              type="button"
              onClick={() => setShowNewForm((s) => !s)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>New Offer</span>
            </button>
          </div>

          {showNewForm && (
            <form
              onSubmit={handleCreateOffer}
              className="p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#151C19] border border-[#E5E8E4] dark:border-[#303A34] flex flex-col gap-3"
            >
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Offer title (e.g., 5% Off Preethi Appliances this Weekend)"
                className="w-full h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] px-3 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="flex-1 min-w-[180px] h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] px-3 text-xs focus:outline-none"
                />
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as 'Active' | 'Sponsored')}
                  className="h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] px-3 text-xs"
                >
                  <option value="Active">Store Offer</option>
                  <option value="Sponsored">Sponsored Boost</option>
                </select>
                <button
                  type="submit"
                  className="px-4 h-10 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold"
                >
                  Publish
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-col gap-3">
            {vendorOffers.map((offer) => (
              <div
                key={offer.id}
                className="p-4 rounded-xl border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                    {offer.title}
                  </p>
                  <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5 tabular-nums">
                    {offer.subtitle} · {offer.viewsToday} views today
                    {offer.budget ? ` · ${offer.budget}` : ''}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#183C35] dark:text-[#A6C5B3] whitespace-nowrap">
                  {offer.kind}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-[#B99A68]/60 dark:border-[#C5A879]/60 bg-white dark:bg-[#1A211E] p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-[#5C4724] dark:text-[#C5A879]">
              Subscription
            </p>
            <h2 className="font-headline text-xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
              {vendorProfile.planName}
            </h2>
            <p className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums mt-1">
              {formatINR(vendorProfile.planPrice)} <span className="text-sm font-normal text-[#5D6460] dark:text-[#9AA69F]">/ month</span>
            </p>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] leading-relaxed mt-2">
              Unlimited SKUs, bulk CSV sync from Tally or Marg, instant Customer Request alerts, and 0% commission on every walk-in sale.
            </p>
          </div>

          <p className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] pt-4 border-t border-[#E5E8E4] dark:border-[#303A34]">
            Next renewal: {vendorProfile.renewalDate}
          </p>
        </section>
      </div>
    </div>
  );
};
