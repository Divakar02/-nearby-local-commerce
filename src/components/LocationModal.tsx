import React from 'react';
import { CheckCircle2, MapPin, X } from 'lucide-react';
import { NEIGHBOURHOODS } from '../data/seedData';
import { useNearby } from '../context/NearbyContext';

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ open, onClose }) => {
  const { neighbourhood, setNeighbourhoodById } = useNearby();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white dark:bg-[#1A211E] border border-[#E5E8E4] dark:border-[#303A34] rounded-t-2xl sm:rounded-2xl p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2
              id="location-modal-title"
              className="font-headline text-lg font-semibold text-[#171A1C] dark:text-[#F4F1E9]"
            >
              Choose Chennai neighbourhood
            </h2>
            <p className="text-sm text-[#5D6460] dark:text-[#9AA69F] mt-0.5">
              Verified inventory within 3 km of your selected area.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close location picker"
            className="w-9 h-9 rounded-lg border border-[#E5E8E4] dark:border-[#303A34] bg-[#F1F2EE] dark:bg-[#22322B] text-[#171A1C] dark:text-[#F4F1E9] flex items-center justify-center hover:border-[#183C35] dark:hover:border-[#A6C5B3] transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-2.5">
          {NEIGHBOURHOODS.map((area) => {
            const active = area.id === neighbourhood.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => {
                  setNeighbourhoodById(area.id);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between transition-colors ${
                  active
                    ? 'border-[#183C35] dark:border-[#A6C5B3] bg-[#E4ECE9]/60 dark:bg-[#22322B]'
                    : 'border-[#E5E8E4] dark:border-[#303A34] bg-white dark:bg-[#1A211E] hover:bg-[#F1F2EE] dark:hover:bg-[#1E2622]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    className={`w-4 h-4 mt-1 shrink-0 ${
                      active
                        ? 'text-[#183C35] dark:text-[#A6C5B3]'
                        : 'text-[#5D6460] dark:text-[#9AA69F]'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-headline text-sm font-semibold text-[#171A1C] dark:text-[#F4F1E9]">
                      {area.name}
                    </p>
                    <p className="text-xs text-[#5D6460] dark:text-[#9AA69F] tabular-nums mt-0.5">
                      {area.pincode} · {area.storeCount} verified stores
                    </p>
                  </div>
                </div>
                {active && (
                  <CheckCircle2
                    className="w-5 h-5 text-[#183C35] dark:text-[#A6C5B3] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
