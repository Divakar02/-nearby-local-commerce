import React from 'react';
import { ArrowLeft, BadgeCheck, Clock, Heart, MapPin, ShieldCheck } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export const ProductDetailsPage: React.FC = () => {
  const {
    products,
    shops,
    selectedProductId,
    savedProductIds,
    toggleSavedProduct,
    navigate,
  } = useNearby();

  const product = products.find((p) => p.id === selectedProductId) || products[0];
  const isSaved = savedProductIds.includes(product.id);

  const enrichedOffers = product.offers
    .map((offer) => ({
      offer,
      shop: shops.find((s) => s.id === offer.shopId),
    }))
    .filter((entry) => Boolean(entry.shop));

  const prices = enrichedOffers.map((e) => e.offer.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const nearestVerified =
    [...enrichedOffers]
      .filter((e) => e.offer.verified)
      .sort((a, b) => (a.shop!.distanceKm || 99) - (b.shop!.distanceKm || 99))[0] ||
    enrichedOffers[0];

  return (
    <div className="flex flex-col gap-8">
      {/* Contextual Bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('categories')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to results</span>
        </button>

        <button
          type="button"
          onClick={() => toggleSavedProduct(product.id)}
          aria-pressed={isSaved}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
            isSaved
              ? 'border-[#B42318] dark:border-[#F2B8B5] bg-[#FEE4E2]/70 dark:bg-[#4A1815] text-[#B42318] dark:text-[#F2B8B5]'
              : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{isSaved ? 'Saved' : 'Save Item'}</span>
        </button>
      </div>

      {/* Contiguous PDP Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="rounded-2xl overflow-hidden border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] aspect-[4/3]">
            <SafeImage
              src={product.image}
              alt={product.title}
              fallbackTitle={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-3 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Right: Contiguous Purchase / Reserve Module */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-[#5C4724] dark:text-[#C5A879]">
              {product.category} · {product.subcategory} · In {enrichedOffers.length}{' '}
              {enrichedOffers.length === 1 ? 'local shop' : 'local shops'}
            </p>
            <h1 className="font-headline text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
              {product.title}
            </h1>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">{product.subtitle}</p>
            <div className="flex flex-wrap items-baseline gap-2.5 pt-2">
              <span className="font-headline text-2xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
                {minPrice === maxPrice
                  ? formatINR(minPrice)
                  : `${formatINR(minPrice)} – ${formatINR(maxPrice)}`}
              </span>
              <span className="text-sm text-[#5D6460] dark:text-[#9AA69F] line-through tabular-nums">
                MRP {formatINR(product.mrp)}
              </span>
            </div>
          </div>

          {/* Nearest Verified Offer Card */}
          {nearestVerified && nearestVerified.shop && (
            <section className="rounded-2xl border border-[#183C35] dark:border-[#A6C5B3] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#5C4724] dark:text-[#C5A879]">
                    Nearest Verified Store
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('storefront', { shopId: nearestVerified.shop!.id })}
                    className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9] hover:underline text-left mt-0.5"
                  >
                    {nearestVerified.shop.name}
                  </button>
                  <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {nearestVerified.shop.address.split(',')[1]?.trim() ||
                        nearestVerified.shop.neighbourhood}{' '}
                      · {nearestVerified.shop.distanceLabel} · {nearestVerified.offer.stockQty} units in stock
                    </span>
                  </p>
                </div>
                <span className="font-headline text-xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums shrink-0">
                  {formatINR(nearestVerified.offer.price)}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-3 border-t border-[#E5E8E4] dark:border-[#303A34]">
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    nearestVerified.offer.verified
                      ? 'text-[#183C35] dark:text-[#A6C5B3]'
                      : 'text-[#6B471A] dark:text-[#C5A879]'
                  }`}
                >
                  {nearestVerified.offer.verified ? (
                    <BadgeCheck className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>
                    {nearestVerified.offer.verified
                      ? `Verified ${nearestVerified.offer.verifiedAgo}`
                      : `Unverified · ${nearestVerified.offer.verifiedAgo}`}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => navigate('compare', { productId: product.id })}
                  className="font-semibold text-[#183C35] dark:text-[#A6C5B3] hover:underline"
                >
                  Compare all {enrichedOffers.length} shops →
                </button>
              </div>
            </section>
          )}

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() =>
                navigate('reserve', {
                  productId: product.id,
                  shopId: nearestVerified?.shop?.id || shops[0].id,
                })
              }
              className="flex-1 py-3.5 px-6 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Reserve for Pickup (Free)
            </button>
            <button
              type="button"
              onClick={() => navigate('compare', { productId: product.id })}
              className="py-3.5 px-6 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
            >
              Compare Prices
            </button>
          </div>

          <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#183C35] dark:text-[#A6C5B3] shrink-0" aria-hidden="true" />
            <span>Zero online prepayment required. Inspect the sealed box and pay at the store counter.</span>
          </p>

          {/* Specifications */}
          <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-4">
            <h2 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Key Specifications
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm divide-y sm:divide-y-0 divide-[#E5E8E4] dark:divide-[#303A34]">
              {product.specs.map((spec) => (
                <div key={spec.label} className="pt-2 sm:pt-0 flex sm:flex-col justify-between gap-0.5">
                  <dt className="text-xs text-[#5D6460] dark:text-[#9AA69F]">{spec.label}</dt>
                  <dd className="font-semibold text-[#171A1C] dark:text-[#F4F1E9]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
};
