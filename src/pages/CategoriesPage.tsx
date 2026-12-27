import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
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

export const CategoriesPage: React.FC = () => {
  const {
    products,
    shops,
    neighbourhood,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    navigate,
  } = useNearby();
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (verifiedOnly && !p.offers.some((o) => o.verified)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
      );
    });
  }, [products, activeCategory, verifiedOnly, searchQuery]);

  return (
    <div className="flex flex-col gap-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-5">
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
                Categories & Search
              </h1>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
                Verified stock results in {neighbourhood.shortName}
              </p>
            </div>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#5D6460] dark:text-[#9AA69F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Sony, Casio, Preethi..."
              className="w-full h-10 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] pl-10 pr-4 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['All', ...CATEGORIES.map((c) => c.name)] as const).map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614]'
                      : 'bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setVerifiedOnly((v) => !v)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
              verifiedOnly
                ? 'border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0]'
                : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-[#5D6460] dark:text-[#9AA69F]'
            }`}
          >
            {verifiedOnly ? 'Verified Stock Only: On' : 'Filter: Verified Only'}
          </button>
        </div>
      </div>

      {/* Directory Grid */}
      <section className="flex flex-col gap-4">
        <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
          Neighbourhood categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.name];
            const active = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveCategory(cat.name)}
                className={`text-left p-4 rounded-xl border flex flex-col gap-1.5 transition-colors ${
                  active
                    ? 'border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9]/50 dark:bg-[#22322B]'
                    : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                }`}
              >
                <Icon className="w-5 h-5 text-[#183C35] dark:text-[#A6C5B3]" aria-hidden="true" />
                <span className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                  {cat.name}
                </span>
                <span className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
                  {cat.shopCount} shops
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Search Results */}
      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            {activeCategory === 'All' ? 'All local matches' : `${activeCategory} in ${neighbourhood.shortName}`}
          </h2>
          <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'match' : 'matches'}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-10 text-center flex flex-col items-center gap-3">
            <p className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              No matching products listed in {activeCategory}
            </p>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F]">
              Try resetting filters or send a product request to local Chennai stores.
            </p>
            <div className="flex gap-3 mt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                  setVerifiedOnly(false);
                }}
                className="px-4 py-2 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] text-sm font-semibold"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => navigate('request')}
                className="px-4 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold"
              >
                Request Item
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.map((product) => {
              const prices = product.offers.map((o) => o.price);
              const minP = Math.min(...prices);
              const maxP = Math.max(...prices);
              const sponsored = product.offers.some((o) => o.sponsored);
              const verified = product.offers.some((o) => o.verified);
              const leadOffer = product.offers.find((o) => o.verified) || product.offers[0];
              const leadShop = shops.find((s) => s.id === leadOffer.shopId);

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
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover bg-[#F1F2EE] dark:bg-[#151C19] shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-[#5D6460] dark:text-[#9AA69F]">
                        {sponsored ? 'Sponsored · ' : ''}
                        {product.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium whitespace-nowrap ${
                          verified
                            ? 'text-[#183C35] dark:text-[#A6C5B3]'
                            : 'text-[#6B471A] dark:text-[#C5A879]'
                        }`}
                      >
                        {verified ? (
                          <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        {verified ? `Verified ${leadOffer.verifiedAgo}` : `Unverified · ${leadOffer.verifiedAgo}`}
                      </span>
                    </div>

                    <h3 className="font-headline text-base font-semibold text-[#171A1C] dark:text-[#F4F1E9] truncate">
                      {product.title}
                    </h3>

                    <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] truncate">
                      {leadShop?.name}
                      {product.offers.length > 1 ? ` + ${product.offers.length - 1} more shops` : ''}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="font-headline text-base font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
                        {minP === maxP ? formatINR(minP) : `${formatINR(minP)} – ${formatINR(maxP)}`}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('storefront', { shopId: leadOffer.shopId });
                        }}
                        className="text-xs font-semibold text-[#5C4724] dark:text-[#C5A879] hover:underline whitespace-nowrap"
                      >
                        View Shop →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
