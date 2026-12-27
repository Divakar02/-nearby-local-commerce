import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  MapPin,
  Star,
  Store,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import type { CategoryName } from '../types';

type MapFilter = 'All Verified' | 'Electronics' | 'Stationery' | 'Home & Kitchen';

export const MapPage: React.FC = () => {
  const { shops, products, neighbourhood, navigate, selectedShopId } = useNearby();
  const [filter, setFilter] = useState<MapFilter>('All Verified');
  const [activeShopId, setActiveShopId] = useState<string>(selectedShopId || shops[0].id);
  const [zoom, setZoom] = useState<number>(1);

  const visibleShops = useMemo(() => {
    return shops.filter((shop) => {
      if (filter === 'All Verified') return shop.verified;
      return shop.categories.includes(filter as CategoryName);
    });
  }, [shops, filter]);

  const activeShop =
    visibleShops.find((s) => s.id === activeShopId) ||
    shops.find((s) => s.id === activeShopId) ||
    visibleShops[0] ||
    shops[0];

  const featuredOfferForShop = (shopId: string) => {
    for (const p of products) {
      const o = p.offers.find((off) => off.shopId === shopId);
      if (o) return { product: p, offer: o };
    }
    return null;
  };

  const activePair = featuredOfferForShop(activeShop.id);

  return (
    <div className="flex flex-col gap-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
              Nearby Shops Map
            </h1>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{neighbourhood.shortName} · {neighbourhood.radiusKm} km radius</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(['All Verified', 'Electronics', 'Stationery', 'Home & Kitchen'] as MapFilter[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  filter === tab
                    ? 'bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614]'
                    : 'bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>
      </div>

      {/* Desktop Split: Interactive Map + Selected Store Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Vector Neighbourhood Map */}
        <div className="lg:col-span-8 relative map-grid-surface rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] overflow-hidden min-h-[420px] sm:min-h-[500px]">
          <div
            className="absolute inset-0 transition-transform duration-200 origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            {/* Stylized Chennai Arterial Roads */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 800 500"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M360 0 L340 500"
                className="stroke-white dark:stroke-[#26302B]"
                strokeWidth="20"
              />
              <path
                d="M0 210 L800 180"
                className="stroke-white dark:stroke-[#26302B]"
                strokeWidth="16"
              />
              <path
                d="M90 380 L760 320"
                className="stroke-white dark:stroke-[#26302B]"
                strokeWidth="12"
              />
              <path
                d="M170 0 L220 500"
                className="stroke-white/75 dark:stroke-[#222C27]"
                strokeWidth="8"
              />
              <path
                d="M570 0 L520 500"
                className="stroke-white/75 dark:stroke-[#222C27]"
                strokeWidth="8"
              />
              <circle
                cx="350"
                cy="195"
                r="48"
                className="fill-[#E4ECE9] dark:fill-[#22322B] stroke-white dark:stroke-[#26302B]"
                strokeWidth="8"
              />
            </svg>

            {/* Landmark Labels */}
            <span className="absolute top-[37%] left-[40%] text-xs font-semibold text-[#183C35] dark:text-[#D8EAE0] bg-[#E4ECE9]/90 dark:bg-[#22322B]/90 px-2.5 py-1 rounded-md pointer-events-none">
              Panagal Park
            </span>
            <span className="absolute top-[28%] right-[12%] text-xs font-medium text-[#5D6460] dark:text-[#9AA69F] pointer-events-none">
              Pondy Bazaar
            </span>
            <span className="absolute bottom-[20%] left-[8%] text-xs font-medium text-[#5D6460] dark:text-[#9AA69F] pointer-events-none">
              Usman Road
            </span>
            <span className="absolute bottom-[10%] right-[18%] text-xs font-medium text-[#5D6460] dark:text-[#9AA69F] pointer-events-none">
              LB Road · Adyar
            </span>

            {/* Shop Pins */}
            {visibleShops.map((shop) => {
              const selected = shop.id === activeShop.id;
              const pair = featuredOfferForShop(shop.id);
              const label = pair ? formatINR(pair.offer.price) : shop.name.split(' ')[0];

              return (
                <button
                  key={shop.id}
                  type="button"
                  onClick={() => setActiveShopId(shop.id)}
                  style={{ left: `${shop.mapX}%`, top: `${shop.mapY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tabular-nums shadow-md transition-all whitespace-nowrap ${
                    selected
                      ? 'z-20 bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] scale-105'
                      : shop.sponsored
                      ? 'z-10 bg-[#F3EDE2] dark:bg-[#332B1D] border border-[#B99A68] dark:border-[#C5A879] text-[#5C4724] dark:text-[#EAD9BC] hover:scale-105'
                      : 'z-10 bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                  }`}
                >
                  <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* Map Zoom Controls */}
          <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in map"
              className="w-9 h-9 rounded-lg bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-center shadow-sm hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out map"
              className="w-9 h-9 rounded-lg bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-center shadow-sm hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset map zoom"
              className="w-9 h-9 rounded-lg bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-center shadow-sm hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Selected Shop Panel & Directory List */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Active Shop Preview */}
          <section className="rounded-2xl border border-[#183C35] dark:border-[#A6C5B3] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#5C4724] dark:text-[#C5A879]">
                  {activeShop.sponsored ? 'Sponsored partner' : 'Selected store'}
                </p>
                <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">
                  {activeShop.name}
                </h2>
                <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-1">
                  {activeShop.address} · {activeShop.distanceLabel}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                  activeShop.verified
                    ? 'text-[#183C35] dark:text-[#A6C5B3]'
                    : 'text-[#6B471A] dark:text-[#C5A879]'
                }`}
              >
                {activeShop.verified ? (
                  <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Clock className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{activeShop.verified ? 'Verified' : 'Unverified'}</span>
              </span>
            </div>

            {activePair && (
              <div className="pt-3 border-t border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-between gap-2 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-[#171A1C] dark:text-[#F4F1E9] truncate">
                    {activePair.product.title}
                  </p>
                  <p className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
                    Updated {activePair.offer.verifiedAgo} · {activePair.offer.stockQty} units
                  </p>
                </div>
                <span className="font-headline font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums shrink-0">
                  {formatINR(activePair.offer.price)}
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-[#5D6460] dark:text-[#9AA69F]">
              <Star className="w-3.5 h-3.5 text-[#B99A68] fill-[#B99A68]" aria-hidden="true" />
              <span className="tabular-nums font-medium text-[#171A1C] dark:text-[#F4F1E9]">
                {activeShop.rating} ({activeShop.reviewCount})
              </span>
              <span aria-hidden="true">·</span>
              <span>Open till {activeShop.openTill}</span>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() =>
                  navigate('reserve', {
                    productId: activePair?.product.id || products[0].id,
                    shopId: activeShop.id,
                  })
                }
                className="flex-1 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Reserve & Pickup
              </button>
              <button
                type="button"
                onClick={() => navigate('storefront', { shopId: activeShop.id })}
                className="px-4 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
              >
                Storefront
              </button>
            </div>
          </section>

          {/* Compact Store List */}
          <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] divide-y divide-[#E5E8E4] dark:divide-[#303A34] overflow-hidden">
            {visibleShops.map((shop) => {
              const selected = shop.id === activeShop.id;
              return (
                <button
                  key={shop.id}
                  type="button"
                  onClick={() => setActiveShopId(shop.id)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                    selected
                      ? 'bg-[#E4ECE9]/50 dark:bg-[#22322B]'
                      : 'hover:bg-[#F7F7F5] dark:hover:bg-[#1E2622]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
                      {shop.name}
                    </p>
                    <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] truncate">
                      {shop.neighbourhood.split(',')[0]} · {shop.distanceLabel} · Open till {shop.openTill}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#183C35] dark:text-[#A6C5B3] tabular-nums shrink-0">
                    {shop.rating}★
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
