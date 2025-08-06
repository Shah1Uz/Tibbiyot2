import { useState, useEffect } from 'react';
import { getCurrentPosition, Coordinates } from '@/lib/geolocation';

interface GeolocationState {
  coordinates: Coordinates | null;
  isLoading: boolean;
  error: string | null;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    coordinates: null,
    isLoading: false,
    error: null,
  });

  const requestLocation = async () => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const coordinates = await getCurrentPosition();
      setState({ coordinates, isLoading: false, error: null });
    } catch (error) {
      setState({
        coordinates: null,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to get location',
      });
    }
  };

  const retry = () => {
    requestLocation();
  };

  return {
    ...state,
    requestLocation,
    retry,
  };
}
