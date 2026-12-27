import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Clock,
  MapPin,
  Search,
  Headphones,
  PenTool,
  ShoppingBasket,
  Shirt,
  Armchair,
  Wrench,
  Sparkles,
  Trophy,
  Utensils,
} from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { CATEGORIES, formatINR } from '../data/seedData';
import type { CategoryName } from '../types';
import { SafeImage } from '../components/SafeImage';
import { LocationModal } from '../components/LocationModal';

const CATEGORY_ICONS: Record<CategoryName, React.ElementType> = {
  Electronics: Headphones,
  Stationery: PenTool,
  'Home & Kitchen': Utensils,
  Clothing: Shirt,
  Groceries: ShoppingBasket,
  Furniture: Armchair,
  Hardware: Wrench,
  Beauty: Sparkles,
  Sports: Trophy,
};

export const HomePage: React.FC = () => {
  const {
    neighbourhood,
    products,
    shops,
    searchQuery,
    setSearchQuery,
    navigate,
  } = useNearby();
  const [locationOpen, setLocationOpen] = useState(false);

  const featuredShop = useMemo(
    () => shops.find((s) => s.id === 'adyar-audio') || shops[0],
    [shops]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.offers.some((o) => {
          const shop = shops.find((s) => s.id === o.shopId);
          return shop?.name.toLowerCase().includes(q) || shop?.neighbourhood.toLowerCase().includes(q);
        })
    );
  }, [products, searchQuery, shops]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('categories', { query: searchQuery });
  };

  return (
    <div className="flex flex-col gap-10 lg:gap-12">
      {/* Neighbourhood & Search Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E8E4] dark:border-[#303A34]">
        <button
          type="button"
          onClick={() => setLocationOpen(true)}
          className="flex items-center gap-3 text-left group w-fit"
        >
          <span className="w-10 h-10 rounded-lg bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#A6C5B3] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                {neighbourhood.shortName}
              </span>
              <ChevronDown className="w-4 h-4 text-[#5D6460] dark:text-[#9AA69F] group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
            </div>
            <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
              {neighbourhood.storeCount} verified stores · {neighbourhood.radiusKm} km radius
            </p>
          </div>
        </button>

        <form onSubmit={handleSearchSubmit} className="relative w-full lg:max-w-lg flex items-center">
          <Search className="w-4 h-4 text-[#5D6460] dark:text-[#9AA69F] absolute left-4 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, brands or Chennai shops..."
            className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] pl-11 pr-24 text-sm text-[#171A1C] dark:text-[#F4F1E9] placeholder:text-[#5D6460] dark:placeholder:text-[#9AA69F] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none focus:ring-1 focus:ring-[#183C35] dark:focus:ring-[#A6C5B3]"
          />
          <button
            type="button"
            onClick={() => navigate('map')}
            className="absolute right-2 px-3 py-1.5 rounded-md bg-[#F1F2EE] dark:bg-[#26302B] text-xs font-semibold text-[#171A1C] dark:text-[#F4F1E9] hover:bg-[#E2E5DF] dark:hover:bg-[#303A34] transition-colors whitespace-nowrap"
          >
            Map View
          </button>
        </form>
      </div>

      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-medium tracking-wide text-[#5C4724] dark:text-[#C5A879]">
              Chennai Neighbourhoods · Independent Retail
            </p>
            <h1 className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-[#171A1C] dark:text-[#F4F1E9] max-w-xl">
              Your Neighbourhood. Digitally Connected.
            </h1>
            <p className="text-base text-[#5D6460] dark:text-[#9AA69F] leading-relaxed max-w-lg">
              Check real-time stock timestamps, compare local prices in INR, and reserve directly at verified physical shops within 3 km. Pay at the counter.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('categories', { category: 'All' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>Browse Nearby Stock</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('request')}
              className="px-6 py-3 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-[#171A1C] dark:text-[#F4F1E9] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors whitespace-nowrap"
            >
              Request an Item
            </button>
          </div>
        </div>

        {/* Featured Local Store Card (Sponsored) */}
        <button
          type="button"
          onClick={() => navigate('storefront', { shopId: featuredShop.id })}
          className="lg:col-span-5 group text-left rounded-2xl overflow-hidden border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] hover:border-[#B99A68] dark:hover:border-[#C5A879] transition-colors flex flex-col"
        >
          <div className="relative h-56 lg:h-auto lg:flex-1 w-full overflow-hidden">
            <SafeImage
              src={featuredShop.image}
              alt={`${featuredShop.name} storefront in Chennai`}
              fallbackTitle={featuredShop.name}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
              <p className="text-xs font-medium text-[#EAD9BC] mb-1">
                Featured local store · Sponsored
              </p>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-headline text-xl font-semibold leading-snug">
                    {featuredShop.name}
                  </h2>
                  <p className="text-xs text-white/85 mt-1">
                    {featuredShop.address.split(',')[1]?.trim() || 'LB Road'} · {featuredShop.distanceLabel} · Open till {featuredShop.openTill}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-lg bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </button>
      </section>

      {/* Browse Categories Row */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-headline text-xl sm:text-2xl font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            Browse categories
          </h2>
          <button
            type="button"
            onClick={() => navigate('categories', { category: 'All' })}
            className="text-sm font-semibold text-[#183C35] dark:text-[#A6C5B3] hover:underline whitespace-nowrap"
          >
            All 9 categories →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.slice(0, 8).map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name];
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => navigate('categories', { category: cat.name, query: '' })}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
              >
                <Icon className="w-5 h-5 text-[#183C35] dark:text-[#A6C5B3]" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#171A1C] dark:text-[#F4F1E9] whitespace-nowrap">
                  {cat.name === 'Home & Kitchen' ? 'Kitchen' : cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Compare Nearby Stock Product Grid */}
      <section className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-headline text-xl sm:text-2xl font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Compare nearby stock
            </h2>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
              {searchQuery
                ? `Filtered by "${searchQuery}"`
                : `Live local prices across independent stores near ${neighbourhood.shortName}`}
            </p>
          </div>
          <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums whitespace-nowrap">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-10 text-center flex flex-col items-center gap-4">
            <p className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              No exact stock matches for "{searchQuery}"
            </p>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] max-w-md">
              Send a quick availability check to verified stores within 3 km of {neighbourhood.shortName}.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
              >
                Clear Search
              </button>
              <button
                type="button"
                onClick={() => navigate('request')}
                className="px-4 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Ask Nearby Stores
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const lowestPrice = Math.min(...product.offers.map((o) => o.price));
              const verifiedOffer = product.offers.find((o) => o.verified);
              const primaryOffer = verifiedOffer || product.offers[0];
              const isVerified = Boolean(primaryOffer?.verified);

              return (
                <article
                  key={product.id}
                  onClick={() => navigate('product', { productId: product.id })}
                  className="group cursor-pointer rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] overflow-hidden hover:border-[#183C35] dark:hover:border-[#A6C5B3] hover:-translate-y-0.5 transition-all duration-150 flex flex-col"
                >
                  <div className="aspect-[4/3] w-full bg-[#F1F2EE] dark:bg-[#151C19] overflow-hidden">
                    <SafeImage
                      src={product.image}
                      alt={product.title}
                      fallbackTitle={product.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5D6460] dark:text-[#9AA69F]">
                      <span>{product.category}</span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                          isVerified
                            ? 'text-[#183C35] dark:text-[#A6C5B3]'
                            : 'text-[#6B471A] dark:text-[#C5A879]'
                        }`}
                      >
                        {isVerified ? (
                          <BadgeCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        )}
                        <span>{isVerified ? primaryOffer.verifiedAgo : `Unverified · ${primaryOffer.verifiedAgo}`}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-1">
                        {product.offers.length} {product.offers.length === 1 ? 'shop' : 'shops'} nearby · {product.brand}
                      </p>
                    </div>

                    <div className="mt-auto pt-3 border-t border-[#E5E8E4] dark:border-[#303A34] flex items-center justify-between gap-2">
                      <span className="font-headline text-base font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
                        From {formatINR(lowestPrice)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('compare', { productId: product.id });
                        }}
                        className="text-xs font-semibold text-[#5C4724] dark:text-[#C5A879] hover:underline whitespace-nowrap"
                      >
                        Compare →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Request CTA Strip */}
      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-[#F1F2EE] dark:bg-[#1A211E] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            Looking for a specific item?
          </h2>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
            Broadcast a quick stock check to independent Chennai shops within 3 km. Replies typically arrive in under 10 minutes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('request')}
          className="px-6 py-3 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Request Nearby Stores
        </button>
      </section>

      <LocationModal open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  );
};
