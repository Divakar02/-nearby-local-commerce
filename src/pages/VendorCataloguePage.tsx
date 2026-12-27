import React, { useRef, useState } from 'react';
import { CheckCircle2, UploadCloud } from 'lucide-react';
import { useNearby } from '../context/NearbyContext';
import { CATEGORIES } from '../data/seedData';
import type { CategoryName } from '../types';

export const VendorCataloguePage: React.FC = () => {
  const { addVendorProduct, bulkImportSampleSkus, navigate } = useNearby();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryName>('Electronics');
  const [priceText, setPriceText] = useState('14999');
  const [stockQty, setStockQty] = useState('5');
  const [sku, setSku] = useState('NBY-EL-9042');
  const [publishedTitle, setPublishedTitle] = useState<string | null>(null);
  const [bulkStatus, setBulkStatus] = useState('Last bulk sync: Today, 10:15 AM (124 SKUs)');
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const numericPrice = Math.max(99, parseInt(priceText.replace(/[^0-9]/g, ''), 10) || 0);
    const qty = Math.max(1, parseInt(stockQty, 10) || 1);
    const created = addVendorProduct({
      title,
      category,
      price: numericPrice,
      stockQty: qty,
      sku: sku.trim() || `NBY-${Date.now().toString().slice(-4)}`,
    });
    setPublishedTitle(created.title);
    setTitle('');
    setSku(`NBY-EL-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    bulkImportSampleSkus(124);
    setBulkStatus(`Imported "${file.name}" · 124 SKUs synced just now`);
  };

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="font-headline text-2xl sm:text-3xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
          Product Catalogue, Add & Bulk Upload
        </h1>
        <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
          Add individual SKUs or import your POS billing sheet in CSV/Excel format. Published items appear immediately in Customer Search.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Add Single Product Form */}
        <form
          onSubmit={handlePublish}
          className="lg:col-span-7 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 sm:p-8 flex flex-col gap-5"
        >
          <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
            Add New Product
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Product Title
              </span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Audio-Technica ATH-M50x Studio Headphones"
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryName)}
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Store Price (INR)
              </span>
              <input
                type="text"
                required
                value={priceText}
                onChange={(e) => setPriceText(e.target.value)}
                placeholder="14999"
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm tabular-nums text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                Available Stock Qty
              </span>
              <input
                type="number"
                min={1}
                value={stockQty}
                onChange={(e) => setStockQty(e.target.value)}
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 text-sm tabular-nums text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-[#5D6460] dark:text-[#9AA69F]">
                SKU / Barcode
              </span>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] px-3.5 font-mono text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90"
            >
              Publish to Storefront
            </button>
            <button
              type="button"
              onClick={() => navigate('vendor-inventory')}
              className="px-4 py-2.5 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
            >
              View Inventory Table
            </button>
          </div>

          {publishedTitle && (
            <div className="p-3.5 rounded-xl bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-xs flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Published <strong>{publishedTitle}</strong> to storefront & search.
                </span>
              </span>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="font-semibold underline shrink-0"
              >
                Preview
              </button>
            </div>
          )}
        </form>

        {/* Bulk Upload Dropzone */}
        <section className="lg:col-span-5 rounded-2xl border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <h2 className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Bulk Product Upload
            </h2>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
              Upload a CSV or Excel sheet exported from Tally, Marg, or Zoho Inventory.
            </p>
          </div>

          <div className="rounded-xl border border-dashed border-[#183C35]/50 dark:border-[#A6C5B3]/50 bg-[#F7F7F5] dark:bg-[#151C19] p-8 text-center flex flex-col items-center gap-3">
            <UploadCloud className="w-8 h-8 text-[#183C35] dark:text-[#A6C5B3]" aria-hidden="true" />
            <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
              Select CSV / XLSX sheet
            </p>
            <p className="text-xs text-[#5D6460] dark:text-[#9AA69F]">
              Up to 5,000 SKUs per upload
            </p>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="px-4 py-2 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-xs font-semibold hover:opacity-90"
              >
                Choose File
              </button>
              <button
                type="button"
                onClick={() => {
                  bulkImportSampleSkus(124);
                  setBulkStatus('Sample POS import completed · 124 SKUs synced just now');
                }}
                className="px-4 py-2 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] text-xs font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3]"
              >
                Run Demo Sync
              </button>
            </div>
          </div>

          <p className="font-mono text-xs text-[#5D6460] dark:text-[#9AA69F]">{bulkStatus}</p>
        </section>
      </div>
    </div>
  );
};
