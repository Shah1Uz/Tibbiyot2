import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { Hospital } from "@shared/schema";
import { Coordinates } from "@/lib/geolocation";
import { useEffect, useRef } from "react";
import { Map as MapIcon } from "lucide-react";

interface HospitalMapProps {
  hospitals: Hospital[];
  userLocation: Coordinates | null;
  onHospitalSelect?: (hospital: Hospital) => void;
}

export function HospitalMap({ hospitals, userLocation, onHospitalSelect }: HospitalMapProps) {
  const { t } = useLanguage();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    // Initialize map when mapbox is available
    if (typeof window !== 'undefined' && (window as any).mapboxgl && mapRef.current) {
      const mapboxgl = (window as any).mapboxgl;
      
      // Set access token (this should come from environment variable)
      mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw';

      const map = new mapboxgl.Map({
        container: mapRef.current,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: userLocation ? [userLocation.longitude, userLocation.latitude] : [69.2401, 41.2995],
        zoom: userLocation ? 12 : 6,
      });

      mapInstanceRef.current = map;

      map.on('load', () => {
        // Add user location marker if available
        if (userLocation) {
          new mapboxgl.Marker({ color: '#2563EB' })
            .setLngLat([userLocation.longitude, userLocation.latitude])
            .setPopup(new mapboxgl.Popup().setHTML('<div>Your Location</div>'))
            .addTo(map);
        }

        // Add hospital markers
        hospitals.forEach((hospital) => {
          const popup = new mapboxgl.Popup().setHTML(`
            <div class="p-2">
              <h3 class="font-semibold text-sm">${hospital.name}</h3>
              <p class="text-xs text-gray-600 mb-2">${hospital.address}</p>
              <div class="flex items-center space-x-2 text-xs">
                <span class="flex items-center">
                  <span class="text-yellow-400">★</span>
                  <span class="ml-1">${hospital.rating}</span>
                </span>
                <span class="text-gray-500">${hospital.status}</span>
              </div>
              <button 
                onclick="window.open('https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}', '_blank')"
                class="mt-2 bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
              >
                Navigate
              </button>
            </div>
          `);

          const marker = new mapboxgl.Marker({ color: '#DC2626' })
            .setLngLat([hospital.longitude, hospital.latitude])
            .setPopup(popup)
            .addTo(map);

          marker.getElement().addEventListener('click', () => {
            onHospitalSelect?.(hospital);
          });
        });
      });

      return () => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.remove();
        }
      };
    }
  }, [hospitals, userLocation, onHospitalSelect]);

  // Fallback for when Mapbox is not available
  const isMapboxAvailable = typeof window !== 'undefined' && (window as any).mapboxgl;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <MapIcon className="w-5 h-5" />
          <span>{t('mapViewTitle')}</span>
        </CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t('mapViewSubtitle')}
        </p>
      </CardHeader>
      <CardContent className="p-0">
        {isMapboxAvailable ? (
          <div ref={mapRef} className="h-96 lg:h-[600px] w-full" />
        ) : (
          <div className="h-96 lg:h-[600px] bg-gray-100 dark:bg-dark-300 flex items-center justify-center">
            <div className="text-center">
              <MapIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">Interactive map will load here</p>
              <p className="text-sm text-gray-500">Mapbox integration required</p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-md">
                {hospitals.slice(0, 4).map((hospital) => (
                  <div key={hospital.id} className="bg-white dark:bg-dark-200 p-3 rounded border text-left">
                    <h4 className="font-medium text-sm">{hospital.name}</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{hospital.address}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
