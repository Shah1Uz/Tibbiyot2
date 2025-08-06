import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Navigation, Images, Phone } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { Hospital } from "@shared/schema";
import { formatDistance, openGoogleMapsNavigation, calculateDistance } from "@/lib/geolocation";
import { Coordinates } from "@/lib/geolocation";

interface HospitalListProps {
  hospitals: Hospital[];
  userLocation: Coordinates | null;
  onShowGallery: (hospital: Hospital) => void;
}

export function HospitalList({ hospitals, userLocation, onShowGallery }: HospitalListProps) {
  const { t } = useLanguage();

  const handleNavigate = (hospital: Hospital) => {
    openGoogleMapsNavigation(hospital.latitude, hospital.longitude, hospital.name);
  };

  const handleCall = (phone: string) => {
    if (phone) {
      window.location.href = `tel:${phone}`;
    }
  };

  const getDistance = (hospital: Hospital): string => {
    if (!userLocation) return '';
    const distance = calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      hospital.latitude,
      hospital.longitude
    );
    return formatDistance(distance);
  };

  const getSpecialtyColor = (specialty: string): string => {
    const colors: Record<string, string> = {
      Emergency: 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400',
      Surgery: 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400',
      Cardiology: 'bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-400',
      Pediatrics: 'bg-pink-100 dark:bg-pink-900/30 text-pink-800 dark:text-pink-400',
      Oncology: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-400',
      Neurology: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400',
      ICU: 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400',
      Trauma: 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400',
    };
    return colors[specialty] || 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('hospitalListTitle')}
        </h2>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {t('hospitalCount', { count: hospitals.length })}
        </span>
      </div>
      
      <div className="space-y-4">
        {hospitals.map((hospital) => (
          <Card key={hospital.id} className="overflow-hidden hover:shadow-md transition-shadow duration-200">
            <div className="flex flex-col lg:flex-row">
              {hospital.images && hospital.images.length > 0 && (
                <img
                  src={hospital.images[0]}
                  alt={hospital.name}
                  className="w-full lg:w-80 h-48 lg:h-auto object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240';
                  }}
                />
              )}
              
              <CardContent className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                      {hospital.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {hospital.address}
                    </p>
                  </div>
                  {userLocation && (
                    <Badge variant="secondary" className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                      {getDistance(hospital)}
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {hospital.rating}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {hospital.status}
                    </span>
                  </div>
                </div>
                
                {hospital.specialties && hospital.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {hospital.specialties.map((specialty, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className={getSpecialtyColor(specialty)}
                      >
                        {t(specialty.toLowerCase().replace(/\s+/g, '') as any) || specialty}
                      </Badge>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-3">
                  <Button 
                    onClick={() => handleNavigate(hospital)} 
                    className="flex items-center space-x-2 bg-primary text-white hover:bg-blue-700 dark:bg-primary dark:text-white dark:hover:bg-blue-600"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>{t('navigateButton')}</span>
                  </Button>
                  
                  {hospital.images && hospital.images.length > 0 && (
                    <Button
                      variant="outline"
                      onClick={() => onShowGallery(hospital)}
                      className="flex items-center space-x-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-dark-300"
                    >
                      <Images className="w-4 h-4" />
                      <span>{t('galleryButton')}</span>
                    </Button>
                  )}
                  
                  {hospital.phone && (
                    <Button
                      variant="outline"
                      onClick={() => handleCall(hospital.phone!)}
                      className="flex items-center space-x-2 bg-secondary text-white hover:bg-green-700 dark:bg-secondary dark:text-white dark:hover:bg-green-600 border-secondary"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{t('callButton')}</span>
                    </Button>
                  )}
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
