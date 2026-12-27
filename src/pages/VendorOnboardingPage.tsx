import React, { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';

export const VendorOnboardingPage: React.FC = () => {
  const { vendorProfile, updateVendorProfile, navigate, showToast } = useNearby();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [form, setForm] = useState({
    storeName: vendorProfile.storeName,
    ownerName: vendorProfile.ownerName,
    category: vendorProfile.category,
    phone: vendorProfile.phone,
    gstin: vendorProfile.gstin,
    neighbourhood: vendorProfile.neighbourhood,
    openingHours: vendorProfile.openingHours,
    holdDuration: vendorProfile.holdDuration,
  });

  const handleLaunch = () => {
    updateVendorProfile(form);
    showToast(`${form.storeName} profile updated on NEARBY`);
    navigate('vendor-dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
          Local Store Onboarding & KYC
        </h1>
        <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
          Register your physical Chennai shop with zero commissions and verified local badges.
        </p>
      </div>

      {/* 3-Step Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { n: 1 as const, label: 'Vendor Registration' },
          { n: 2 as const, label: 'Business Verification (KYC)' },
          { n: 3 as const, label: 'Store Profile Setup' },
        ].map((item) => {
          const active = step === item.n;
          return (
            <button
              key={item.n}
              type="button"
              onClick={() => setStep(item.n)}
              className={`p-4 rounded-xl border text-left transition-colors ${
                active
                  ? 'border-[#183C35] dark:border-[#A6C5B3] bg-white dark:bg-[#1A211E]'
                  : 'border-[#E5E8E4] dark:border-[#303A34] bg-[#F1F2EE]/70 dark:bg-[#151C19]'
              }`}
            >
              <span
                className={`font-mono text-xs ${
                  active
                    ? 'text-[#183C35] dark:text-[#A6C5B3]'
                    : 'text-[#5D6460] dark:text-[#9AA69F]'
                }`}
              >
                Step {item.n}
              </span>
              <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">
                {item.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Step Card */}
      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 sm:p-8 flex flex-col gap-6">
        {step === 1 && (
          <>
            <div>
              <h2 className="font-headline text-xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
                Register your physical retail store
              </h2>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
                Zero commissions. Keep 100% of your store sales when customers reserve and pay at your counter.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Store Name
                </span>
                <input
                  type="text"
                  value={form.storeName}
                  onChange={(e) => setForm({ ...form, storeName: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Owner Full Name
                </span>
                <input
                  type="text"
                  value={form.ownerName}
                  onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Primary Category
                </span>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                >
                  <option>Electronics & Appliances</option>
                  <option>Stationery & Books</option>
                  <option>Clothing & Textiles</option>
                  <option>Hardware & Tools</option>
                  <option>Furniture</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Mobile Number (OTP Verified)
                </span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm tabular-nums focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
              >
                Continue to Business Verification
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <h2 className="font-headline text-xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
                Business Verification & Physical Address
              </h2>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
                We verify every shop's GSTIN or Udyam registration and storefront signboard to keep listings trustworthy.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  GSTIN / Udyam Number
                </span>
                <input
                  type="text"
                  value={form.gstin}
                  onChange={(e) => setForm({ ...form, gstin: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 font-mono text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Chennai Neighbourhood & Pincode
                </span>
                <input
                  type="text"
                  value={form.neighbourhood}
                  onChange={(e) => setForm({ ...form, neighbourhood: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
            </div>
            <div className="p-4 rounded-xl border border-dashed border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                  Storefront Signboard Photo
                </p>
                <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
                  Uploaded: usman_road_shopfront.jpg · Clear signboard visible
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#183C35] dark:text-[#A6C5B3]">
                <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                <span>Verified</span>
              </span>
            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] text-sm font-semibold"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
              >
                Continue to Store Profile
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <h2 className="font-headline text-xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
                Store Profile Setup
              </h2>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
                Set your opening hours and default reservation hold window for Chennai shoppers.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Opening Hours
                </span>
                <input
                  type="text"
                  value={form.openingHours}
                  onChange={(e) => setForm({ ...form, openingHours: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                  Default Reservation Hold
                </span>
                <select
                  value={form.holdDuration}
                  onChange={(e) => setForm({ ...form, holdDuration: e.target.value })}
                  className="h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3 text-sm focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                >
                  <option>2 Hours (Recommended)</option>
                  <option>4 Hours</option>
                  <option>Same Day Till Close</option>
                </select>
              </label>
            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] text-sm font-semibold"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleLaunch}
                className="px-6 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
              >
                Launch Store on NEARBY
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
};
