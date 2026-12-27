import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  CategoryName,
  Neighbourhood,
  Product,
  ProductRequest,
  Reservation,
  RouteId,
  Shop,
  VendorOffer,
  VendorProfile,
} from '../types';
import {
  IMAGES,
  INITIAL_PRODUCTS,
  INITIAL_REQUESTS,
  INITIAL_RESERVATIONS,
  INITIAL_SHOPS,
  INITIAL_VENDOR_OFFERS,
  INITIAL_VENDOR_PROFILE,
  NEIGHBOURHOODS,
} from '../data/seedData';

interface PersistedState {
  neighbourhoodId: string;
  savedProductIds: string[];
  savedShopIds: string[];
  products: Product[];
  reservations: Reservation[];
  requests: ProductRequest[];
  vendorOffers: VendorOffer[];
  vendorProfile: VendorProfile;
}

const STORAGE_KEY = 'nearby-app-state-v1';

const DEFAULT_PERSISTED: PersistedState = {
  neighbourhoodId: NEIGHBOURHOODS[0].id,
  savedProductIds: ['sony-wh1000xm5'],
  savedShopIds: ['sri-murugan', 'rathna-stationery'],
  products: INITIAL_PRODUCTS,
  reservations: INITIAL_RESERVATIONS,
  requests: INITIAL_REQUESTS,
  vendorOffers: INITIAL_VENDOR_OFFERS,
  vendorProfile: INITIAL_VENDOR_PROFILE,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      neighbourhoodId: parsed.neighbourhoodId || DEFAULT_PERSISTED.neighbourhoodId,
      savedProductIds: Array.isArray(parsed.savedProductIds)
        ? parsed.savedProductIds
        : DEFAULT_PERSISTED.savedProductIds,
      savedShopIds: Array.isArray(parsed.savedShopIds)
        ? parsed.savedShopIds
        : DEFAULT_PERSISTED.savedShopIds,
      products:
        Array.isArray(parsed.products) && parsed.products.length > 0
          ? parsed.products
          : DEFAULT_PERSISTED.products,
      reservations: Array.isArray(parsed.reservations)
        ? parsed.reservations
        : DEFAULT_PERSISTED.reservations,
      requests: Array.isArray(parsed.requests)
        ? parsed.requests
        : DEFAULT_PERSISTED.requests,
      vendorOffers: Array.isArray(parsed.vendorOffers)
        ? parsed.vendorOffers
        : DEFAULT_PERSISTED.vendorOffers,
      vendorProfile: parsed.vendorProfile
        ? { ...DEFAULT_PERSISTED.vendorProfile, ...parsed.vendorProfile }
        : DEFAULT_PERSISTED.vendorProfile,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export interface ToastMessage {
  id: number;
  text: string;
}

interface NearbyContextValue {
  route: RouteId;
  navigate: (route: RouteId, opts?: { productId?: string; shopId?: string; category?: CategoryName | 'All'; query?: string }) => void;
  isVendorMode: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  neighbourhood: Neighbourhood;
  setNeighbourhoodById: (id: string) => void;
  shops: Shop[];
  products: Product[];
  selectedProductId: string;
  setSelectedProductId: (id: string) => void;
  selectedShopId: string;
  setSelectedShopId: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: CategoryName | 'All';
  setActiveCategory: (c: CategoryName | 'All') => void;
  savedProductIds: string[];
  toggleSavedProduct: (productId: string) => void;
  savedShopIds: string[];
  toggleSavedShop: (shopId: string) => void;
  reservations: Reservation[];
  createReservation: (input: {
    productId: string;
    shopId: string;
    price: number;
    pickupWindow: string;
    customerName: string;
    note: string;
  }) => Reservation;
  updateReservationStatus: (id: string, status: Reservation['status']) => void;
  requests: ProductRequest[];
  createRequest: (input: {
    itemName: string;
    category: CategoryName;
    budget: string;
    customerNote: string;
  }) => ProductRequest;
  replyToRequest: (id: string, available: boolean, price?: number, message?: string) => void;
  updateInventoryOffer: (productId: string, shopId: string, updates: { price?: number; stockQty?: number; verified?: boolean; verifiedAgo?: string }) => void;
  verifyAllVendorStock: () => void;
  addVendorProduct: (input: {
    title: string;
    category: CategoryName;
    price: number;
    stockQty: number;
    sku: string;
  }) => Product;
  bulkImportSampleSkus: (count: number) => void;
  vendorOffers: VendorOffer[];
  addVendorOffer: (input: { title: string; subtitle: string; kind: 'Active' | 'Sponsored'; budget?: string }) => void;
  vendorProfile: VendorProfile;
  updateVendorProfile: (updates: Partial<VendorProfile>) => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const NearbyContext = createContext<NearbyContextValue | null>(null);

const VENDOR_ROUTES: RouteId[] = [
  'vendor-dashboard',
  'vendor-catalogue',
  'vendor-inventory',
  'vendor-growth',
  'vendor-onboarding',
];

export const NearbyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<RouteId>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('sony-wh1000xm5');
  const [selectedShopId, setSelectedShopId] = useState<string>('sri-murugan');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<CategoryName | 'All'>('All');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('nearby-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const navigate = useCallback(
    (
      nextRoute: RouteId,
      opts?: { productId?: string; shopId?: string; category?: CategoryName | 'All'; query?: string }
    ) => {
      if (opts?.productId) setSelectedProductId(opts.productId);
      if (opts?.shopId) setSelectedShopId(opts.shopId);
      if (opts?.category !== undefined) setActiveCategory(opts.category);
      if (opts?.query !== undefined) setSearchQuery(opts.query);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const neighbourhood =
    NEIGHBOURHOODS.find((n) => n.id === state.neighbourhoodId) || NEIGHBOURHOODS[0];

  const setNeighbourhoodById = useCallback(
    (id: string) => {
      setState((prev) => ({ ...prev, neighbourhoodId: id }));
      const found = NEIGHBOURHOODS.find((n) => n.id === id);
      if (found) showToast(`Showing verified stores in ${found.shortName}`);
    },
    [showToast]
  );

  const toggleSavedProduct = useCallback(
    (productId: string) => {
      setState((prev) => {
        const exists = prev.savedProductIds.includes(productId);
        const savedProductIds = exists
          ? prev.savedProductIds.filter((id) => id !== productId)
          : [productId, ...prev.savedProductIds];
        showToast(exists ? 'Removed from saved items' : 'Saved to favourites');
        return { ...prev, savedProductIds };
      });
    },
    [showToast]
  );

  const toggleSavedShop = useCallback(
    (shopId: string) => {
      setState((prev) => {
        const exists = prev.savedShopIds.includes(shopId);
        const savedShopIds = exists
          ? prev.savedShopIds.filter((id) => id !== shopId)
          : [shopId, ...prev.savedShopIds];
        showToast(exists ? 'Shop removed from favourites' : 'Shop saved to favourites');
        return { ...prev, savedShopIds };
      });
    },
    [showToast]
  );

  const createReservation = useCallback(
    (input: {
      productId: string;
      shopId: string;
      price: number;
      pickupWindow: string;
      customerName: string;
      note: string;
    }): Reservation => {
      const product = state.products.find((p) => p.id === input.productId) || state.products[0];
      const shop = INITIAL_SHOPS.find((s) => s.id === input.shopId) || INITIAL_SHOPS[0];
      const num = Math.floor(4900 + Math.random() * 4900);
      const res: Reservation = {
        id: `res-${num}-${Date.now()}`,
        code: `#NBY-${num}`,
        productId: product.id,
        productTitle: product.title,
        shopId: shop.id,
        shopName: shop.name,
        shopAddress: shop.address,
        price: input.price,
        pickupWindow: input.pickupWindow,
        customerName: input.customerName.trim() || 'Karthik Subramanian',
        note: input.note.trim(),
        status: 'Active Hold',
        createdAt: 'Just now',
      };
      setState((prev) => ({ ...prev, reservations: [res, ...prev.reservations] }));
      showToast(`Reserved ${res.code} at ${shop.name}`);
      return res;
    },
    [state.products, showToast]
  );

  const updateReservationStatus = useCallback(
    (id: string, status: Reservation['status']) => {
      setState((prev) => ({
        ...prev,
        reservations: prev.reservations.map((r) => (r.id === id ? { ...r, status } : r)),
      }));
      showToast(`Reservation marked ${status}`);
    },
    [showToast]
  );

  const createRequest = useCallback(
    (input: {
      itemName: string;
      category: CategoryName;
      budget: string;
      customerNote: string;
    }): ProductRequest => {
      const codeNum = Math.floor(210 + Math.random() * 780);
      const req: ProductRequest = {
        id: `req-${codeNum}-${Date.now()}`,
        code: `#REQ-${codeNum}`,
        itemName: input.itemName.trim(),
        category: input.category,
        budget: input.budget.trim() || 'Flexible',
        neighbourhood: neighbourhood.shortName,
        customerNote: input.customerNote.trim() || 'Looking for sealed pack available for pickup today.',
        createdAgo: 'Just now',
      };
      setState((prev) => ({ ...prev, requests: [req, ...prev.requests] }));
      showToast(`Request ${req.code} broadcast to nearby stores`);
      return req;
    },
    [neighbourhood.shortName, showToast]
  );

  const replyToRequest = useCallback(
    (id: string, available: boolean, price?: number, message?: string) => {
      setState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === id
            ? {
                ...r,
                reply: {
                  shopName: prev.vendorProfile.storeName,
                  message:
                    message ||
                    (available
                      ? `Yes, in stock at ${prev.vendorProfile.storeName}. Ready for pickup today.`
                      : 'Currently out of stock. Can arrange within 48 hours.'),
                  price: price || 0,
                  repliedAgo: 'Just now',
                  available,
                },
              }
            : r
        ),
      }));
      showToast(available ? 'Marked in stock and notified customer' : 'Sent out-of-stock update');
    },
    [showToast]
  );

  const updateInventoryOffer = useCallback(
    (
      productId: string,
      shopId: string,
      updates: { price?: number; stockQty?: number; verified?: boolean; verifiedAgo?: string }
    ) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.map((p) => {
          if (p.id !== productId) return p;
          return {
            ...p,
            offers: p.offers.map((o) => (o.shopId === shopId ? { ...o, ...updates } : o)),
          };
        }),
      }));
    },
    []
  );

  const verifyAllVendorStock = useCallback(() => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => ({
        ...p,
        offers: p.offers.map((o) =>
          o.shopId === 'sri-murugan'
            ? { ...o, verified: true, verifiedAgo: 'Just now' }
            : o
        ),
      })),
    }));
    showToast('All Sri Murugan Electronics SKUs verified just now');
  }, [showToast]);

  const addVendorProduct = useCallback(
    (input: {
      title: string;
      category: CategoryName;
      price: number;
      stockQty: number;
      sku: string;
    }): Product => {
      const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28);
      const imageByCategory: Record<CategoryName, string> = {
        Electronics: IMAGES.speaker,
        Stationery: IMAGES.stationery,
        'Home & Kitchen': IMAGES.mixer,
        Clothing: IMAGES.storeElectronics,
        Groceries: IMAGES.mixer,
        Furniture: IMAGES.storeElectronics,
        Hardware: IMAGES.mixer,
        Beauty: IMAGES.watch,
        Sports: IMAGES.watch,
      };
      const newProduct: Product = {
        id: `${slug || 'item'}-${Date.now()}`,
        title: input.title.trim(),
        subtitle: `${input.category} · Added by Sri Murugan Electronics`,
        brand: input.title.trim().split(' ')[0] || 'Local',
        category: input.category,
        subcategory: input.category,
        mrp: Math.round(input.price * 1.15),
        image: imageByCategory[input.category] || IMAGES.speaker,
        description: `Freshly listed inventory from ${state.vendorProfile.storeName} in ${state.vendorProfile.neighbourhood}. Reserve online for free counter hold.`,
        specs: [
          { label: 'SKU Code', value: input.sku },
          { label: 'Category', value: input.category },
          { label: 'Pickup Hold', value: state.vendorProfile.holdDuration },
          { label: 'Warranty', value: 'Authorized GST Bill' },
        ],
        tags: [input.title.toLowerCase(), input.category.toLowerCase(), input.sku.toLowerCase()],
        offers: [
          {
            shopId: 'sri-murugan',
            price: input.price,
            stockQty: input.stockQty,
            verified: true,
            verifiedAgo: 'Just now',
            sku: input.sku,
          },
        ],
      };
      setState((prev) => ({ ...prev, products: [newProduct, ...prev.products] }));
      showToast(`Published "${newProduct.title}" to storefront & search`);
      return newProduct;
    },
    [state.vendorProfile.holdDuration, state.vendorProfile.neighbourhood, state.vendorProfile.storeName, showToast]
  );

  const bulkImportSampleSkus = useCallback(
    (count: number) => {
      showToast(`Synced ${count} SKUs from POS sheet`);
    },
    [showToast]
  );

  const addVendorOffer = useCallback(
    (input: { title: string; subtitle: string; kind: 'Active' | 'Sponsored'; budget?: string }) => {
      const offer: VendorOffer = {
        id: `off-${Date.now()}`,
        title: input.title.trim(),
        subtitle: input.subtitle.trim(),
        kind: input.kind,
        viewsToday: 1,
        budget: input.budget,
      };
      setState((prev) => ({ ...prev, vendorOffers: [offer, ...prev.vendorOffers] }));
      showToast(`Offer "${offer.title}" is now live`);
    },
    [showToast]
  );

  const updateVendorProfile = useCallback(
    (updates: Partial<VendorProfile>) => {
      setState((prev) => ({
        ...prev,
        vendorProfile: { ...prev.vendorProfile, ...updates },
      }));
    },
    []
  );

  const isVendorMode = VENDOR_ROUTES.includes(route);

  return (
    <NearbyContext.Provider
      value={{
        route,
        navigate,
        isVendorMode,
        theme,
        toggleTheme,
        neighbourhood,
        setNeighbourhoodById,
        shops: INITIAL_SHOPS,
        products: state.products,
        selectedProductId,
        setSelectedProductId,
        selectedShopId,
        setSelectedShopId,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        savedProductIds: state.savedProductIds,
        toggleSavedProduct,
        savedShopIds: state.savedShopIds,
        toggleSavedShop,
        reservations: state.reservations,
        createReservation,
        updateReservationStatus,
        requests: state.requests,
        createRequest,
        replyToRequest,
        updateInventoryOffer,
        verifyAllVendorStock,
        addVendorProduct,
        bulkImportSampleSkus,
        vendorOffers: state.vendorOffers,
        addVendorOffer,
        vendorProfile: state.vendorProfile,
        updateVendorProfile,
        toast,
        showToast,
      }}
    >
      {children}
    </NearbyContext.Provider>
  );
};

export function useNearby() {
  const ctx = useContext(NearbyContext);
  if (!ctx) throw new Error('useNearby must be used within NearbyProvider');
  return ctx;
}
