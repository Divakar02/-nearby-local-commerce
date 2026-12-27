import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import type { Reservation } from '../types';
import { SafeImage } from '../components/SafeImage';

const PICKUP_WINDOWS = [
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
  '8:00 PM – 9:30 PM',
];

export const ReservePage: React.FC = () => {
  const {
    products,
    shops,
    selectedProductId,
    selectedShopId,
    createReservation,
    navigate,
    showToast,
  } = useNearby();

  const product = products.find((p) => p.id === selectedProductId) || products[0];
  const offer =
    product.offers.find((o) => o.shopId === selectedShopId) || product.offers[0];
  const shop = shops.find((s) => s.id === (offer?.shopId || selectedShopId)) || shops[0];
  const price = offer?.price || product.mrp;

  const [pickupWindow, setPickupWindow] = useState(PICKUP_WINDOWS[0]);
  const [customerName, setCustomerName] = useState('Karthik Subramanian');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = createReservation({
      productId: product.id,
      shopId: shop.id,
      price,
      pickupWindow,
      customerName,
      note,
    });
    setConfirmed(res);
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('compare', { productId: product.id })}
          aria-label="Back to comparison"
          className="w-10 h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] flex items-center justify-center hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors shrink-0"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <div>
          <h1 className="font-headline text-2xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            Reserve at Store
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
            Free 2-hour counter hold. Pay directly when you pick up.
          </p>
        </div>
      </div>

      {/* Store & Product Summary */}
      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <SafeImage
            src={product.image}
            alt={product.title}
            fallbackTitle={product.title}
            className="w-20 h-20 rounded-xl object-cover bg-[#F1F2EE] dark:bg-[#151C19] shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
              {product.title}
            </h2>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] truncate">
              {shop.name} · {shop.neighbourhood.split(',')[0]}
            </p>
            <p className="font-headline text-xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums mt-0.5">
              {formatINR(price)}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[#E8F0EC] dark:bg-[#1F2E27] px-4 py-2.5 flex items-center gap-2 text-xs text-[#183C35] dark:text-[#CBE0D3]">
          <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Stock {offer?.verified ? `verified ${offer.verifiedAgo}` : `last checked ${offer?.verifiedAgo || 'recently'}`} · Hold free for 2 hours, pay at store
          </span>
        </div>
      </section>

      {confirmed ? (
        <section className="rounded-2xl border border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9]/70 dark:bg-[#22322B] p-6 sm:p-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#183C35] dark:text-[#D8EAE0]">
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h2 className="font-headline text-xl font-bold">
                Reserved · Code {confirmed.code}
              </h2>
            </div>
            <span className="font-mono text-xs font-semibold text-[#5C4724] dark:text-[#EAD9BC] bg-[#F5EFE4] dark:bg-[#332B1D] px-2.5 py-1 rounded-md">
              2h Hold Active
            </span>
          </div>

          <p className="text-sm text-[#183C35]/90 dark:text-[#D8EAE0]/90 leading-relaxed">
            Held for <strong>{confirmed.customerName}</strong> at <strong>{confirmed.shopName}</strong> ({confirmed.shopAddress}) for pickup between <strong>{confirmed.pickupWindow}</strong>. Pay <strong className="tabular-nums">{formatINR(confirmed.price)}</strong> directly at the counter.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="px-5 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
            >
              View in My Reservations
            </button>
            <button
              type="button"
              onClick={() => navigate('vendor-dashboard')}
              className="px-5 py-2.5 rounded-lg border border-[#183C35] dark:border-[#A6C5B3] text-[#183C35] dark:text-[#D8EAE0] text-sm font-semibold hover:bg-white/40 dark:hover:bg-black/20"
            >
              Preview in Vendor Dashboard
            </button>
          </div>
        </section>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Pickup Window Selection */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Select pickup window today
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PICKUP_WINDOWS.map((slot) => {
                const active = pickupWindow === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPickupWindow(slot)}
                    className={`py-3 px-3 rounded-xl border text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0]'
                        : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Contact Seller Form */}
          <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4">
            <h2 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Your details & note to seller
            </h2>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Your name
              </span>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Note to {shop.name} (optional)
              </span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Please keep a sealed box aside with GST invoice"
                className="w-full rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 py-2.5 text-sm text-[#171A1C] dark:text-[#F4F1E9] placeholder:text-[#5D6460]/70 dark:placeholder:text-[#9AA69F]/70 focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => showToast(`Calling ${shop.name}: ${shop.phone}`)}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call Store</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('map', { shopId: shop.id })}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Directions</span>
              </button>
            </div>
          </section>

          <button
            type="submit"
            className="w-full py-3.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Confirm Free Store Reservation
          </button>

          <p className="text-center text-xs text-[#5D6460] dark:text-[#9AA69F] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#183C35] dark:text-[#A6C5B3]" aria-hidden="true" />
            <span>No cancellation fee. Hold automatically releases after {pickupWindow}.</span>
          </p>
        </form>
      )}
    </div>
  );
};
