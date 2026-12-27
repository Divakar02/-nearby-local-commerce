import React, { useState } from 'react';
import { Heart, MapPin, Moon, Sun } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export const ProfilePage: React.FC = () => {
  const {
    neighbourhood,
    theme,
    toggleTheme,
    products,
    shops,
    savedProductIds,
    savedShopIds,
    toggleSavedProduct,
    reservations,
    navigate,
  } = useNearby();
  const [tab, setTab] = useState<'saved' | 'reservations'>('saved');

  const savedProducts = products.filter((p) => savedProductIds.includes(p.id));
  const savedShops = shops.filter((s) => savedShopIds.includes(s.id));

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            Profile & Favourites
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
            Saved local products, favourite Chennai stores, and active pickup holds.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('onboarding')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-xs font-semibold hover:opacity-90"
        >
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Change Area</span>
        </button>
      </div>

      {/* Customer Identity + Theme Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <section className="md:col-span-7 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] font-headline text-lg font-bold flex items-center justify-center shrink-0">
            KS
          </div>
          <div className="min-w-0">
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
              Karthik Subramanian
            </h2>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] truncate tabular-nums">
              +91 98401 44210 · {neighbourhood.shortName}
            </p>
          </div>
        </section>

        <section className="md:col-span-5 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-lg bg-[#F5EFE4] dark:bg-[#332B1D] text-[#B99A68] dark:text-[#C5A879] flex items-center justify-center shrink-0">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Sun className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">Appearance</p>
              <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] truncate">
                {theme === 'dark' ? 'Deep Forest (Dark)' : 'Warm Ivory (Light)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="px-3.5 py-2 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] shrink-0"
          >
            Switch
          </button>
        </section>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E5E8E4] dark:border-[#303A34] gap-8">
        <button
          type="button"
          onClick={() => setTab('saved')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'saved'
              ? 'border-[#183C35] dark:border-[#A6C5B3] text-[#171A1C] dark:text-[#F4F1E9]'
              : 'border-transparent text-[#5D6460] dark:text-[#9AA69F]'
          }`}
        >
          Saved Items & Shops ({savedProducts.length + savedShops.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('reservations')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'reservations'
              ? 'border-[#183C35] dark:border-[#A6C5B3] text-[#171A1C] dark:text-[#F4F1E9]'
              : 'border-transparent text-[#5D6460] dark:text-[#9AA69F]'
          }`}
        >
          Reservations ({reservations.length})
        </button>
      </div>

      {tab === 'saved' ? (
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Saved Products
            </h3>
            {savedProducts.length === 0 ? (
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] rounded-xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6">
                No saved products yet. Save items while browsing or comparing to track local INR prices here.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedProducts.map((p) => {
                  const minP = Math.min(...p.offers.map((o) => o.price));
                  return (
                    <article
                      key={p.id}
                      onClick={() => navigate('compare', { productId: p.id })}
                      className="cursor-pointer rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-4 flex items-center gap-4 hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
                    >
                      <SafeImage
                        src={p.image}
                        alt={p.title}
                        fallbackTitle={p.title}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
                          {p.title}
                        </h4>
                        <p className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
                          {p.offers.length} shops nearby · {p.category}
                        </p>
                        <p className="font-headline text-sm font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums mt-0.5">
                          From {formatINR(minP)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSavedProduct(p.id);
                        }}
                        aria-label={`Remove ${p.title} from favourites`}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-[#B99A68] dark:text-[#C5A879] hover:bg-[#F5EFE4] dark:hover:bg-[#332B1D] shrink-0"
                      >
                        <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          <section className="flex flex-col gap-3">
            <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Favourite Chennai Stores
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedShops.map((shop) => (
                <button
                  key={shop.id}
                  type="button"
                  onClick={() => navigate('storefront', { shopId: shop.id })}
                  className="text-left rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-4 flex items-center justify-between gap-4 hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
                >
                  <div>
                    <h4 className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                      {shop.name}
                    </h4>
                    <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
                      {shop.address.split(',')[1]?.trim() || shop.neighbourhood} · {shop.distanceLabel}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#183C35] dark:text-[#A6C5B3] whitespace-nowrap">
                    {shop.isOpen ? 'Open' : 'Closed'}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reservations.map((res) => (
            <article
              key={res.id}
              className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-2.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-[#183C35] dark:text-[#A6C5B3]">
                  {res.code}
                </span>
                <span className="font-semibold text-[#5C4724] dark:text-[#C5A879]">
                  {res.status}
                </span>
              </div>
              <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                {res.productTitle}
              </h3>
              <p className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
                {res.shopName} · Pickup {res.pickupWindow}
              </p>
              <p className="font-headline text-base font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums pt-2 border-t border-[#E5E8E4] dark:border-[#303A34]">
                Pay {formatINR(res.price)} at counter
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
