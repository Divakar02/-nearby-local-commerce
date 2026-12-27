export type RouteId =
  | 'home'
  | 'onboarding'
  | 'categories'
  | 'map'
  | 'product'
  | 'compare'
  | 'reserve'
  | 'request'
  | 'storefront'
  | 'profile'
  | 'vendor-dashboard'
  | 'vendor-catalogue'
  | 'vendor-inventory'
  | 'vendor-growth'
  | 'vendor-onboarding';

export type CategoryName =
  | 'Electronics'
  | 'Stationery'
  | 'Groceries'
  | 'Clothing'
  | 'Furniture'
  | 'Hardware'
  | 'Beauty'
  | 'Sports'
  | 'Home & Kitchen';

export interface Neighbourhood {
  id: string;
  name: string;
  shortName: string;
  pincode: string;
  storeCount: number;
  radiusKm: number;
}

export interface Shop {
  id: string;
  name: string;
  neighbourhood: string;
  address: string;
  phone: string;
  distanceKm: number;
  distanceLabel: string;
  rating: number;
  reviewCount: number;
  openTill: string;
  isOpen: boolean;
  verified: boolean;
  sponsored?: boolean;
  gstin: string;
  established: number;
  description: string;
  categories: CategoryName[];
  image: string;
  catalogueCount: number;
  mapX: number; // percentage 0-100
  mapY: number; // percentage 0-100
  tagline?: string;
}

export interface ProductOffer {
  shopId: string;
  price: number;
  stockQty: number;
  verified: boolean;
  verifiedAgo: string;
  sponsored?: boolean;
  note?: string;
  sku: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  brand: string;
  category: CategoryName;
  subcategory: string;
  mrp: number;
  image: string;
  description: string;
  specs: ProductSpec[];
  offers: ProductOffer[];
  tags: string[];
}

export interface Reservation {
  id: string;
  code: string;
  productId: string;
  productTitle: string;
  shopId: string;
  shopName: string;
  shopAddress: string;
  price: number;
  pickupWindow: string;
  customerName: string;
  note: string;
  status: 'Active Hold' | 'Picked Up' | 'Cancelled';
  createdAt: string;
}

export interface ProductRequest {
  id: string;
  code: string;
  itemName: string;
  category: CategoryName;
  budget: string;
  neighbourhood: string;
  customerNote: string;
  createdAgo: string;
  reply?: {
    shopName: string;
    message: string;
    price: number;
    repliedAgo: string;
    available: boolean;
  };
}

export interface VendorOffer {
  id: string;
  title: string;
  subtitle: string;
  kind: 'Active' | 'Sponsored';
  viewsToday: number;
  budget?: string;
}

export interface VendorProfile {
  storeName: string;
  ownerName: string;
  category: string;
  phone: string;
  gstin: string;
  neighbourhood: string;
  openingHours: string;
  holdDuration: string;
  planName: string;
  planPrice: number;
  renewalDate: string;
}

export interface CategoryMeta {
  name: CategoryName;
  shopCount: number;
  description: string;
}
