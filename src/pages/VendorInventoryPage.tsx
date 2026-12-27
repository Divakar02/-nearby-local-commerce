import React from 'react';
import { BadgeCheck, Clock, Minus, Plus, ShieldCheck } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';

export const VendorInventoryPage: React.FC = () => {
  const {
    products,
    updateInventoryOffer,
    verifyAllVendorStock,
    showToast,
    navigate,
  } = useNearby();

  const rows = products
    .map((product) => ({
      product,
      offer: product.offers.find((o) => o.shopId === 'sri-murugan'),
    }))
    .filter((entry) => Boolean(entry.offer));

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            Inventory & Price Management
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
            Update INR prices, stock quantities, and verification timestamps. Changes sync immediately to customer comparison cards.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('vendor-catalogue')}
            className="px-4 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] whitespace-nowrap"
          >
            Bulk CSV Upload
          </button>
          <button
            type="button"
            onClick={verifyAllVendorStock}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Verify All Now</span>
          </button>
        </div>
      </header>

      <section className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead className="bg-[#F1F2EE] dark:bg-[#151C19] border-b border-[#E5E8E4] dark:border-[#303A34]">
            <tr className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
              <th className="py-3.5 px-5">Product & SKU</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Store Price (INR)</th>
              <th className="py-3.5 px-4">Stock Qty</th>
              <th className="py-3.5 px-4">Verification Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E8E4] dark:divide-[#303A34]">
            {rows.map(({ product, offer }) => {
              if (!offer) return null;
              return (
                <tr
                  key={product.id}
                  className="hover:bg-[#F7F7F5]/60 dark:hover:bg-[#1E2622]/60 transition-colors"
                >
                  <td className="py-4 px-5">
                    <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                      {product.title}
                    </p>
                    <p className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
                      {offer.sku}
                    </p>
                  </td>

                  <td className="py-4 px-4 text-xs text-[#5D6460] dark:text-[#9AA69F]">
                    {product.category}
                  </td>

                  <td className="py-4 px-4">
                    <div className="relative inline-flex items-center">
                      <span className="text-xs text-[#5D6460] dark:text-[#9AA69F] absolute left-2.5 pointer-events-none">
                        ₹
                      </span>
                      <input
                        type="number"
                        aria-label={`Price for ${product.title}`}
                        value={offer.price}
                        onChange={(e) => {
                          const val = Math.max(0, parseInt(e.target.value, 10) || 0);
                          updateInventoryOffer(product.id, 'sri-murugan', { price: val });
                        }}
                        className="w-28 h-9 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] pl-6 pr-2.5 text-sm font-semibold tabular-nums text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
                      />
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="inline-flex items-center gap-1.5 border border-[#E5E8E4] dark:border-[#303A34] rounded-lg p-1 bg-[#F7F7F5] dark:bg-[#151C19]">
                      <button
                        type="button"
                        aria-label={`Decrease stock for ${product.title}`}
                        onClick={() =>
                          updateInventoryOffer(product.id, 'sri-murugan', {
                            stockQty: Math.max(0, offer.stockQty - 1),
                          })
                        }
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-white dark:hover:bg-[#22322B]"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-7 text-center font-mono text-xs font-semibold tabular-nums">
                        {offer.stockQty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase stock for ${product.title}`}
                        onClick={() =>
                          updateInventoryOffer(product.id, 'sri-murugan', {
                            stockQty: offer.stockQty + 1,
                          })
                        }
                        className="w-6 h-6 rounded flex items-center justify-center hover:bg-white dark:hover:bg-[#22322B]"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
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
                      <span>
                        {offer.verified
                          ? `Verified ${offer.verifiedAgo}`
                          : `Unverified · ${offer.verifiedAgo}`}
                      </span>
                    </span>
                  </td>

                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        updateInventoryOffer(product.id, 'sri-murugan', {
                          verified: true,
                          verifiedAgo: 'Just now',
                        });
                        showToast(`${product.title} verified just now`);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                        offer.verified
                          ? 'border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-[#171A1C] dark:text-[#F4F1E9] hover:border-[#183C35] dark:hover:border-[#A6C5B3]'
                          : 'bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] hover:opacity-90'
                      }`}
                    >
                      {offer.verified ? 'Re-verify' : 'Verify Now'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
};
