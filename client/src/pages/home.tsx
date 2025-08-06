import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hospital } from "@shared/schema";
import { useLanguage } from "@/hooks/use-language";
import { useGeolocation } from "@/hooks/use-geolocation";
import { Header } from "@/components/header";
import { LanguageModal } from "@/components/language-modal";
import { LocationBanner } from "@/components/location-banner";
import { ControlsPanel } from "@/components/controls-panel";
import { LoadingState } from "@/components/loading-state";
import { HospitalList } from "@/components/hospital-list";
import { HospitalMap } from "@/components/hospital-map";
import { HospitalGallery } from "@/components/hospital-gallery";

export default function Home() {
  const { isLanguageModalOpen } = useLanguage();
  const {
    coordinates,
    isLoading: locationLoading,
    error: locationError,
    requestLocation,
    retry: retryLocation,
  } = useGeolocation();

  const [selectedRegion, setSelectedRegion] = useState("current");
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [showGallery, setShowGallery] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [locationErrorDismissed, setLocationErrorDismissed] = useState(false);

  // Request location when language is selected
  useEffect(() => {
    if (!isLanguageModalOpen && !coordinates && !locationError) {
      requestLocation();
    }
  }, [isLanguageModalOpen, coordinates, locationError, requestLocation]);

  // Fetch hospitals based on region or location
  const { data: hospitals = [], isLoading: hospitalsLoading } = useQuery<Hospital[]>({
    queryKey: selectedRegion && selectedRegion !== 'current'
      ? ['/api/hospitals/region', selectedRegion]
      : coordinates
      ? ['/api/hospitals/nearby', coordinates.latitude.toString(), coordinates.longitude.toString()]
      : ['/api/hospitals'],
    enabled: !isLanguageModalOpen,
  });

  const handleShowGallery = (hospital: Hospital) => {
    setSelectedHospital(hospital);
    setShowGallery(true);
  };

  const handleCloseGallery = () => {
    setShowGallery(false);
    setSelectedHospital(null);
  };

  const handleDismissLocationError = () => {
    setLocationErrorDismissed(true);
  };

  const isLoading = hospitalsLoading || (locationLoading && !coordinates);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-100 transition-colors duration-300">
      <LanguageModal />
      
      {!isLanguageModalOpen && (
        <>
          <Header />
          
          <LocationBanner
            isLoading={locationLoading}
            error={locationError && !locationErrorDismissed ? locationError : null}
            onRetry={retryLocation}
            onDismissError={handleDismissLocationError}
          />
          
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <ControlsPanel
              selectedRegion={selectedRegion}
              viewMode={viewMode}
              onRegionChange={setSelectedRegion}
              onViewModeChange={setViewMode}
            />
            
            {isLoading ? (
              <LoadingState />
            ) : viewMode === 'list' ? (
              <HospitalList
                hospitals={hospitals}
                userLocation={coordinates}
                onShowGallery={handleShowGallery}
              />
            ) : (
              <HospitalMap
                hospitals={hospitals}
                userLocation={coordinates}
                onHospitalSelect={handleShowGallery}
              />
            )}
          </main>
          
          <HospitalGallery
            hospital={selectedHospital}
            isOpen={showGallery}
            onClose={handleCloseGallery}
          />
        </>
      )}
    </div>
  );
}
