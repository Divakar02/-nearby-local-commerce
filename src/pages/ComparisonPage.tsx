import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  Heart,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

type SortKey = 'price' | 'distance' | 'verified';

export const ComparisonPage: React.FC = () => {
  const {
    products,
    shops,
    selectedProductId,
    setSelectedProductId,
    savedProductIds,
    toggleSavedProduct,
    navigate,
    showToast,
  } = useNearby();

  const [sortBy, setSortBy] = useState<SortKey>('price');

  const product = products.find((p) => p.id === selectedProductId) || products[0];
  const isSaved = savedProductIds.includes(product.id);

  const sortedOffers = useMemo(() => {
    const entries = product.offers
      .map((offer) => ({
        offer,
        shop: shops.find((s) => s.id === offer.shopId),
      }))
      .filter((e) => Boolean(e.shop));

    return entries.sort((a, b) => {
      if (sortBy === 'distance') return a.shop!.distanceKm - b.shop!.distanceKm;
      if (sortBy === 'verified') {
        if (a.offer.verified !== b.offer.verified) return a.offer.verified ? -1 : 1;
        return a.offer.price - b.offer.price;
      }
      return a.offer.price - b.offer.price;
    });
  }, [product, shops, sortBy]);

  const prices = sortedOffers.map((e) => e.offer.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const nearestShopId = [...sortedOffers].sort(
    (a, b) => a.shop!.distanceKm - b.shop!.distanceKm
  )[0]?.shop?.id;

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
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
              Compare Nearby Shops
            </h1>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
              Side-by-side INR pricing, stock freshness, and pickup distance.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleSavedProduct(product.id)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
            isSaved
              ? 'border-[#B42318] dark:border-[#F2B8B5] bg-[#FEE4E2]/70 dark:bg-[#4A1815] text-[#B42318] dark:text-[#F2B8B5]'
              : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{isSaved ? 'Saved' : 'Save Product'}</span>
        </button>
      </div>

      {/* Interactive Product Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {products.map((p) => {
          const active = p.id === product.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedProductId(p.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614]'
                  : 'bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]'
              }`}
            >
              {p.title}
            </button>
          );
        })}
      </div>

      {/* Product Summary Banner */}
      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col sm:flex-row sm:items-center gap-5">
        <SafeImage
          src={product.image}
          alt={product.title}
          fallbackTitle={product.title}
          className="w-28 h-24 rounded-xl object-cover bg-[#F1F2EE] dark:bg-[#151C19] shrink-0"
        />
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          <p className="text-xs font-medium text-[#5C4724] dark:text-[#C5A879]">
            {product.category} · {product.subcategory}
          </p>
          <h2 className="font-headline text-xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            {product.title}
          </h2>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">{product.subtitle}</p>
          <p className="font-headline text-base font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums mt-1">
            {sortedOffers.length} Chennai {sortedOffers.length === 1 ? 'store' : 'stores'} ·{' '}
            {minPrice === maxPrice ? formatINR(minPrice) : `${formatINR(minPrice)} – ${formatINR(maxPrice)}`}
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex flex-col gap-2 sm:items-end shrink-0">
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F]">Sort offers by</span>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#F1F2EE] dark:bg-[#151C19] border border-[#E5E8E4] dark:border-[#303A34]">
            {[
              { id: 'price' as SortKey, label: 'Lowest price' },
              { id: 'distance' as SortKey, label: 'Nearest' },
              { id: 'verified' as SortKey, label: 'Verified' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSortBy(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                  sortBy === tab.id
                    ? 'bg-white dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] shadow-xs'
                    : 'text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Offers Comparison Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sortedOffers.map(({ offer, shop }) => {
          if (!shop) return null;
          const isLowest = offer.price === minPrice;
          const isNearest = shop.id === nearestShopId;

          return (
            <article
              key={`${product.id}-${shop.id}`}
              className={`rounded-2xl border bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4 transition-colors ${
                isNearest && offer.verified
                  ? 'border-[#183C35] dark:border-[#A6C5B3]'
                  : 'border-[#E5E8E4] dark:border-[#303A34]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#5C4724] dark:text-[#C5A879] mb-1">
                    {offer.sponsored
                      ? 'Sponsored'
                      : isLowest
                      ? 'Lowest local price'
                      : isNearest
                      ? 'Nearest store'
                      : 'Verified listing'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('storefront', { shopId: shop.id })}
                    className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9] hover:underline text-left"
                  >
                    {shop.name}
                  </button>
                  <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-1 flex flex-wrap items-center gap-1.5">
                    <span>{shop.address.split(',')[1]?.trim() || shop.neighbourhood}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{shop.distanceLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-0.5 tabular-nums">
                      <Star className="w-3 h-3 text-[#B99A68] fill-[#B99A68]" aria-hidden="true" />
                      {shop.rating} ({shop.reviewCount})
                    </span>
                  </p>
                </div>

                <span className="font-headline text-2xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums shrink-0">
                  {formatINR(offer.price)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs pt-3 border-t border-[#E5E8E4] dark:border-[#303A34]">
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    offer.verified
                      ? 'text-[#183C35] dark:text-[#A6C5B3]'
                      : 'text-[#6B471A] dark:text-[#C5A879]'
                  }`}
                >
                  {offer.verified ? (
                    <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{offer.verified ? `Verified ${offer.verifiedAgo}` : `Unverified · ${offer.verifiedAgo}`}</span>
                </span>
                <span aria-hidden="true" className="text-[#E5E8E4] dark:text-[#303A34]">|</span>
                <span className="font-mono text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
                  {offer.stockQty} units in stock
                </span>
                {offer.note && (
                  <>
                    <span aria-hidden="true" className="text-[#E5E8E4] dark:text-[#303A34]">|</span>
                    <span className="text-[#5D6460] dark:text-[#9AA69F]">{offer.note}</span>
                  </>
                )}
              </div>

              <div className="mt-auto flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('reserve', { productId: product.id, shopId: shop.id })}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-opacity ${
                    offer.verified
                      ? 'bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] hover:opacity-90'
                      : 'border border-[#E5E8E4] dark:border-[#303A34] bg-[#F1F2EE] dark:bg-[#22322B] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                  }`}
                >
                  {offer.verified ? 'Reserve at Store' : 'Ask Availability'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('map', { shopId: shop.id })}
                  aria-label={`View ${shop.name} on map`}
                  className="px-3.5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3] inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast(`Calling ${shop.name}: ${shop.phone}`)}
                  aria-label={`Call ${shop.name}`}
                  className="px-3.5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3] inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
