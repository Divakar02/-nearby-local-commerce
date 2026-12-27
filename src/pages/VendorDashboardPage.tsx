import React from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { formatINR } from '../data/seedData';

export const VendorDashboardPage: React.FC = () => {
  const {
    vendorProfile,
    products,
    reservations,
    updateReservationStatus,
    requests,
    replyToRequest,
    verifyAllVendorStock,
    navigate,
  } = useNearby();

  const sriOffers = products
    .map((p) => ({ product: p, offer: p.offers.find((o) => o.shopId === 'sri-murugan') }))
    .filter((entry) => Boolean(entry.offer));

  const verifiedCount = sriOffers.filter((e) => e.offer?.verified).length;
  const verifiedPercent = sriOffers.length
    ? Math.round((verifiedCount / sriOffers.length) * 100)
    : 100;

  const activeReservations = reservations.filter((r) => r.status === 'Active Hold');
  const activePickupValue = activeReservations.reduce((acc, r) => acc + r.price, 0);
  const openRequests = requests.filter((r) => !r.reply).length;

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
            {vendorProfile.storeName}
          </h1>
          <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
            {vendorProfile.neighbourhood} · GSTIN{' '}
            <span className="font-mono">{vendorProfile.gstin}</span> ·{' '}
            <span className="font-semibold text-[#5C4724] dark:text-[#C5A879]">
              {vendorProfile.planName}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={verifyAllVendorStock}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] whitespace-nowrap"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Verify All Stock</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('vendor-catalogue')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
        </div>
      </header>

      {/* 4-Column KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <article className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Store Views (7d)
          </span>
          <span className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
            1,842
          </span>
          <span className="text-xs text-[#244D44] dark:text-[#8EB29D]">
            +18% from T. Nagar searches
          </span>
        </article>

        <article className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Active Reservations
          </span>
          <span className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
            {activeReservations.length}
          </span>
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            {formatINR(activePickupValue)} pickup value
          </span>
        </article>

        <article className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Verified SKUs
          </span>
          <span className="font-headline text-3xl font-bold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
            {verifiedPercent}%
          </span>
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            {verifiedCount} of {sriOffers.length} featured listings
          </span>
        </article>

        <article className="rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-5 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
            Customer Enquiries
          </span>
          <span className="font-headline text-3xl font-bold text-[#5C4724] dark:text-[#C5A879] tabular-nums">
            {openRequests} Open
          </span>
          <span className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
            Avg reply time: 9 mins
          </span>
        </article>
      </section>

      {/* Split Workspace: Reservations & Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Today's Store Reservations */}
        <section className="lg:col-span-7 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Today's Store Reservations
            </h2>
            <span className="font-mono text-xs text-[#5C4724] dark:text-[#C5A879]">
              Pay at counter
            </span>
          </div>

          <div className="divide-y divide-[#E5E8E4] dark:divide-[#303A34]">
            {reservations.map((res) => (
              <div
                key={res.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                    {res.productTitle}{' '}
                    <span className="font-mono text-xs font-normal text-[#5D6460] dark:text-[#9AA69F]">
                      {res.code}
                    </span>
                  </p>
                  <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
                    {res.customerName} · Pickup {res.pickupWindow}
                  </p>
                  {res.note && (
                    <p className="text-xs text-[#5D6460]/85 dark:text-[#9AA69F]/85 italic mt-1">
                      "{res.note}"
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-headline text-sm font-semibold text-[#183C35] dark:text-[#A6C5B3] tabular-nums">
                    {formatINR(res.price)}
                  </span>
                  {res.status === 'Active Hold' ? (
                    <button
                      type="button"
                      onClick={() => updateReservationStatus(res.id, 'Picked Up')}
                      className="px-3 py-1.5 rounded-lg bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                    >
                      Mark Picked Up
                    </button>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-[#F1F2EE] dark:bg-[#151C19] text-[#5D6460] dark:text-[#9AA69F] text-xs font-semibold whitespace-nowrap">
                      {res.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Customer Product Requests */}
        <section className="lg:col-span-5 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Customer Product Requests
            </h2>
            <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
              {requests.length} total
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-xl bg-[#F7F7F5] dark:bg-[#151C19] border border-[#E5E8E4] dark:border-[#303A34] flex flex-col gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                      {req.itemName}
                    </h3>
                    <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
                      Budget {req.budget} · {req.neighbourhood}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F] shrink-0">
                    {req.createdAgo}
                  </span>
                </div>

                <p className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
                  "{req.customerNote}"
                </p>

                {req.reply ? (
                  <p className="text-xs font-semibold text-[#183C35] dark:text-[#A6C5B3] pt-1">
                    {req.reply.available ? 'Confirmed In Stock' : 'Marked Out of Stock'} · Replied {req.reply.repliedAgo}
                  </p>
                ) : (
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => replyToRequest(req.id, true)}
                      className="flex-1 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90"
                    >
                      Yes, In Stock
                    </button>
                    <button
                      type="button"
                      onClick={() => replyToRequest(req.id, false)}
                      className="px-4 py-2 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
                    >
                      No
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
