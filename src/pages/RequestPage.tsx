import React, { useState } from 'react';
import { ArrowLeft, BadgeCheck, CheckCircle2, Send } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { CATEGORIES, formatINR } from '../data/seedData';
import type { CategoryName } from '../types';

export const RequestPage: React.FC = () => {
  const { neighbourhood, requests, createRequest, navigate } = useNearby();
  const [itemName, setItemName] = useState('Logitech MX Master 3S (Graphite)');
  const [category, setCategory] = useState<CategoryName>('Electronics');
  const [budget, setBudget] = useState('₹9,500');
  const [customerNote, setCustomerNote] = useState('');
  const [sentCode, setSentCode] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim()) return;
    const req = createRequest({ itemName, category, budget, customerNote });
    setSentCode(req.code);
    setItemName('');
    setCustomerNote('');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('home')}
          aria-label="Back to home"
          className="w-10 h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] flex items-center justify-center hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <div>
          <h1 className="font-headline text-2xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            Request Nearby Stores
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
            Can't find an item in search? Send a quick check to verified shops within 3 km of {neighbourhood.shortName}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Request Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4"
        >
          <h2 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            Broadcast availability check
          </h2>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
              What are you looking for?
            </span>
            <input
              type="text"
              required
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., Bose QuietComfort Ultra or Parker Jotters"
              className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryName)}
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Max Budget (INR)
              </span>
              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="₹5,000"
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm tabular-nums text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
              Extra details (colour, size, sealed pack)
            </span>
            <textarea
              rows={2}
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
              placeholder="e.g., Need sealed box with GST invoice today"
              className="w-full rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 py-2.5 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Broadcast to 14 Nearby Stores</span>
          </button>

          {sentCode && (
            <div className="p-3.5 rounded-xl bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Request <strong>{sentCode}</strong> sent! Stores typically reply within 10 minutes. Also visible in the Vendor Dashboard.
              </span>
            </div>
          )}
        </form>

        {/* Live Store Replies */}
        <section className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Your requests & vendor replies
            </h2>
            <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
              {requests.length} total
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {requests.map((req) => (
              <article
                key={req.id}
                className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F]">
                      {req.code} · {req.category} · Budget {req.budget}
                    </p>
                    <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">
                      {req.itemName}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] shrink-0">
                    {req.createdAgo}
                  </span>
                </div>

                {req.reply ? (
                  <div className="rounded-xl bg-[#E8F0EC] dark:bg-[#1F2E27] p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#183C35] dark:text-[#D8EAE0] inline-flex items-center gap-1">
                        <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        {req.reply.shopName}
                      </span>
                      <span className="font-mono text-[#5D6460] dark:text-[#9AA69F]">
                        {req.reply.repliedAgo}
                      </span>
                    </div>
                    <p className="text-xs text-[#171A1C] dark:text-[#F4F1E9] leading-relaxed">
                      "{req.reply.message}"
                    </p>
                    {req.reply.available && (
                      <button
                        type="button"
                        onClick={() => navigate('reserve', { shopId: 'sri-murugan' })}
                        className="mt-1 self-start px-4 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90"
                      >
                        {req.reply.price > 0
                          ? `Reserve at ${formatINR(req.reply.price)}`
                          : 'Reserve at Store'}
                      </button>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-[#6B471A] dark:text-[#C5A879]">
                    Awaiting replies from verified stores in {req.neighbourhood}.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
