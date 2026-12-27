import React, { useState } from 'react';
import { CheckCircle2, Circle, MapPin, Navigation, Search, Store } from 'lucide-react';
import { NEIGHBOURHOODS } from '../data/seedData';
import { useNearby } from '../context/NearbyContext';

export const OnboardingPage: React.FC = () => {
  const { neighbourhood, setNeighbourhoodById, navigate } = useNearby();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedId, setSelectedId] = useState(neighbourhood.id);
  const [areaSearch, setAreaSearch] = useState('');

  const visibleAreas = NEIGHBOURHOODS.filter(
    (n) =>
      n.name.toLowerCase().includes(areaSearch.trim().toLowerCase()) ||
      n.pincode.includes(areaSearch.trim())
  );

  const selectedArea = NEIGHBOURHOODS.find((n) => n.id === selectedId) || NEIGHBOURHOODS[0];

  return (
    <div className="max-w-xl mx-auto py-4 sm:py-8">
      <div className="bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] rounded-2xl p-6 sm:p-10 flex flex-col gap-8">
        {/* Step indicator */}
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-[#5D6460] dark:text-[#9AA69F] tabular-nums">
            Step {step} of 2 · {step === 1 ? 'Welcome' : 'Location'}
          </span>
          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="font-semibold text-[#183C35] dark:text-[#A6C5B3] hover:underline"
            >
              Skip
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="font-semibold text-[#5D6460] dark:text-[#9AA69F] hover:text-[#171A1C] dark:hover:text-[#F4F1E9]"
            >
              Back
            </button>
          )}
        </div>

        {step === 1 ? (
          <div className="flex flex-col items-center text-center gap-6 py-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] flex items-center justify-center">
                <MapPin className="w-9 h-9" aria-hidden="true" />
              </div>
              <span className="w-7 h-7 rounded-full bg-[#B99A68] dark:bg-[#C5A879] text-[#171A1C] flex items-center justify-center absolute -bottom-1.5 -right-1.5 border-2 border-white dark:border-[#1A211E]">
                <Store className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium tracking-wide text-[#5C4724] dark:text-[#C5A879]">
                Chennai Neighbourhoods
              </p>
              <h1 className="font-headline text-3xl font-bold tracking-tight text-[#171A1C] dark:text-[#F4F1E9]">
                NEARBY
              </h1>
              <p className="font-headline text-base font-semibold text-[#183C35] dark:text-[#A6C5B3]">
                Your Neighbourhood. Digitally Connected.
              </p>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] max-w-sm mx-auto leading-relaxed mt-1">
                Discover real-time stock, compare local prices in INR, and reserve directly at independent Chennai stores.
              </p>
            </div>

            <div className="w-full flex flex-col gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Choose Your Neighbourhood
              </button>
              <button
                type="button"
                onClick={() => navigate('vendor-onboarding')}
                className="w-full py-3 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#22322B] text-[#171A1C] dark:text-[#F4F1E9] text-sm font-semibold hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors"
              >
                Are you a local store owner? Register
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <h1 className="font-headline text-2xl font-bold text-[#171A1C] dark:text-[#F4F1E9]">
                Where in Chennai are you shopping?
              </h1>
              <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-1">
                We show verified inventory from independent stores within 3 km of your area.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedId('tnagar');
                setNeighbourhoodById('tnagar');
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E4ECE9] dark:bg-[#22322B] text-[#183C35] dark:text-[#D8EAE0] text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Use Current Location (T. Nagar)</span>
            </button>

            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#5D6460] dark:text-[#9AA69F] absolute left-3.5 pointer-events-none" aria-hidden="true" />
              <input
                type="search"
                value={areaSearch}
                onChange={(e) => setAreaSearch(e.target.value)}
                placeholder="Search Chennai locality or pincode..."
                className="w-full h-11 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F7F7F5] dark:bg-[#151C19] pl-10 pr-4 text-sm text-[#171A1C] dark:text-[#F4F1E9] focus:border-[#183C35] dark:focus:border-[#A6C5B3] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2.5">
              {visibleAreas.map((area) => {
                const active = area.id === selectedId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedId(area.id)}
                    className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-colors ${
                      active
                        ? 'border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9]/50 dark:bg-[#22322B]'
                        : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] hover:bg-[#F1F2EE] dark:hover:bg-[#1E2622]'
                    }`}
                  >
                    <div>
                      <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                        {area.name}
                      </p>
                      <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums mt-0.5">
                        {area.pincode} · {area.storeCount} verified stores
                      </p>
                    </div>
                    {active ? (
                      <CheckCircle2 className="w-5 h-5 text-[#183C35] dark:text-[#A6C5B3] shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#747B77] dark:text-[#6E7A73] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setNeighbourhoodById(selectedArea.id);
                navigate('home');
              }}
              className="w-full py-3.5 rounded-lg bg-[#183C35] dark:bg-[#A6C5B3] text-white dark:text-[#101614] text-sm font-semibold hover:opacity-90 transition-opacity mt-2"
            >
              Explore {selectedArea.shortName.split(',')[0]} Stores
            </button>
          </div>
        )}

        <p className="text-center text-xs text-[#5D6460] dark:text-[#9AA69F] pt-2 border-t border-[#E5E8E4] dark:border-[#303A34]">
          Zero delivery fees · Zero dark stores · Local Chennai retail
        </p>
      </div>
    </div>
  );
};
