import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { NearbyProvider, useNearby } from './context/NearbyContext';
import { CustomerShell } from './components/CustomerShell';
import { VendorShell } from './components/VendorShell';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { MapPage } from './pages/MapPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ComparisonPage } from './pages/ComparisonPage';
import { ReservePage } from './pages/ReservePage';
import { RequestPage } from './pages/RequestPage';
import { StorefrontPage } from './pages/StorefrontPage';
import { ProfilePage } from './pages/ProfilePage';
import { VendorDashboardPage } from './pages/VendorDashboardPage';
import { VendorCataloguePage } from './pages/VendorCataloguePage';
import { VendorInventoryPage } from './pages/VendorInventoryPage';
import { VendorGrowthPage } from './pages/VendorGrowthPage';
import { VendorOnboardingPage } from './pages/VendorOnboardingPage';

const AppRouter: React.FC = () => {
  const { route, isVendorMode, toast } = useNearby();

  const renderPage = () => {
    switch (route) {
      case 'onboarding':
        return <OnboardingPage />;
      case 'categories':
        return <CategoriesPage />;
      case 'map':
        return <MapPage />;
      case 'product':
        return <ProductDetailsPage />;
      case 'compare':
        return <ComparisonPage />;
      case 'reserve':
        return <ReservePage />;
      case 'request':
        return <RequestPage />;
      case 'storefront':
        return <StorefrontPage />;
      case 'profile':
        return <ProfilePage />;
      case 'vendor-dashboard':
        return <VendorDashboardPage />;
      case 'vendor-catalogue':
        return <VendorCataloguePage />;
      case 'vendor-inventory':
        return <VendorInventoryPage />;
      case 'vendor-growth':
        return <VendorGrowthPage />;
      case 'vendor-onboarding':
        return <VendorOnboardingPage />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      {isVendorMode ? (
        <VendorShell>{renderPage()}</VendorShell>
      ) : (
        <CustomerShell>{renderPage()}</CustomerShell>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold shadow-lg inline-flex items-center gap-2 whitespace-nowrap max-w-[92vw]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{toast.text}</span>
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <NearbyProvider>
      <AppRouter />
    </NearbyProvider>
  );
}
