import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  Heart,
  MapPin,
  MessageSquare,
  Phone,
  Star,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';

export const StorefrontPage: React.FC = () => {
  const {
    shops,
    products,
    selectedShopId,
    savedShopIds,
    toggleSavedShop,
    navigate,
    showToast,
  } = useNearby();
  const [tab, setTab] = useState<'catalogue' | 'info'>('catalogue');

  const shop = shops.find((s) => s.id === selectedShopId) || shops[0];
  const isSaved = savedShopIds.includes(shop.id);

  const shopItems = products
    .map((product) => ({
      product,
      offer: product.offers.find((o) => o.shopId === shop.id),
    }))
    .filter((entry) => Boolean(entry.offer));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to discover</span>
        </button>

        <button
          type="button"
          onClick={() => toggleSavedShop(shop.id)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
            isSaved
              ? 'border-[#B42318] dark:border-[#F2B8B5] bg-[#FEE4E2]/70 dark:bg-[#4A1815] text-[#B42318] dark:text-[#F2B8B5]'
              : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#171A1C] dark:text-[#F4F1E9]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          <span>{isSaved ? 'Saved Shop' : 'Save Shop'}</span>
        </button>
      </div>

      {/* Storefront Hero Banner */}
      <section className="rounded-2xl overflow-hidden border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E]">
        <div className="relative h-56 sm:h-64 w-full overflow-hidden">
          <SafeImage
            src={shop.image}
            alt={`${shop.name} interior`}
            fallbackTitle={shop.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#EAD9BC] flex items-center gap-1.5 mb-1">
                {shop.verified && <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>
                  {shop.verified ? 'Verified Local Partner' : 'Independent Local Store'} · Est. {shop.established}
                </span>
              </p>
              <h1 className="font-headline text-2xl sm:text-3xl font-bold">{shop.name}</h1>
              <p className="text-xs sm:text-sm text-white/85 mt-1">
                {shop.address} · Open till {shop.openTill}
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold tabular-nums">
              <Star className="w-4 h-4 text-[#C5A879] fill-[#C5A879]" aria-hidden="true" />
              <span>
                {shop.rating} ({shop.reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>

        {/* Contact Action Row */}
        <div className="p-4 sm:p-5 flex flex-wrap items-center gap-3 border-t border-[#E5E8E4] dark:border-[#303A34]">
          <button
            type="button"
            onClick={() => showToast(`Calling ${shop.name}: ${shop.phone}`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Store</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('request')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-sm font-semibold hover:opacity-90"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Message Store</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('map', { shopId: shop.id })}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#1A211E] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Directions</span>
          </button>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex border-b border-[#E5E8E4] dark:border-[#303A34] gap-8">
        <button
          type="button"
          onClick={() => setTab('catalogue')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'catalogue'
              ? 'border-[#183C35] dark:border-[#A6C5B3] text-[#171A1C] dark:text-[#F4F1E9]'
              : 'border-transparent text-[#5D6460] dark:text-[#9AA69F]'
          }`}
        >
          Catalogue ({shopItems.length} listed)
        </button>
        <button
          type="button"
          onClick={() => setTab('info')}
          className={`pb-3 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap ${
            tab === 'info'
              ? 'border-[#183C35] dark:border-[#A6C5B3] text-[#171A1C] dark:text-[#F4F1E9]'
              : 'border-transparent text-[#5D6460] dark:text-[#9AA69F]'
          }`}
        >
          Store Info
        </button>
      </div>

      {tab === 'catalogue' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {shopItems.map(({ product, offer }) => {
            if (!offer) return null;
            return (
              <article
                key={product.id}
                onClick={() => navigate('product', { productId: product.id })}
                className="cursor-pointer rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-4 flex gap-4 items-center hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
              >
                <SafeImage
                  src={product.image}
                  alt={product.title}
                  fallbackTitle={product.title}
                  className="w-20 h-20 rounded-xl object-cover bg-[#F1F2EE] dark:bg-[#151C19] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h3 className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
                    {product.title}
                  </h3>
                  <p
                    className={`text-xs inline-flex items-center gap-1 ${
                      offer.verified
                        ? 'text-[#183C35] dark:text-[#A6C5B3]'
                        : 'text-[#6B471A] dark:text-[#C5A879]'
                    }`}
                  >
                    {offer.verified ? (
                      <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {offer.verified ? offer.verifiedAgo : 'Unverified'} · {offer.stockQty} units
                    </span>
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-headline text-base font-semibold tabular-nums text-[#171A1C] dark:text-[#F4F1E9]">
                      {formatINR(offer.price)}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('reserve', { productId: product.id, shopId: shop.id });
                      }}
                      className="px-3 py-1 rounded-md bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90"
                    >
                      {offer.verified ? 'Reserve' : 'Ask'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 sm:p-8 max-w-2xl flex flex-col gap-4">
          <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            About {shop.name}
          </h2>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] leading-relaxed">
            {shop.description}
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E5E8E4] dark:border-[#303A34] text-sm">
            <div>
              <dt className="text-xs text-[#5D6460] dark:text-[#9AA69F]">Address</dt>
              <dd className="font-medium text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">{shop.address}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D6460] dark:text-[#9AA69F]">Phone</dt>
              <dd className="font-mono text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">{shop.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D6460] dark:text-[#9AA69F]">GSTIN</dt>
              <dd className="font-mono text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">{shop.gstin}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5D6460] dark:text-[#9AA69F]">Hours</dt>
              <dd className="font-medium text-[#171A1C] dark:text-[#F4F1E9] mt-0.5">
                Open daily till {shop.openTill}
              </dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
};
