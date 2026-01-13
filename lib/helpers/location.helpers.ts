 
/* eslint-disable no-console */
/**
 * Location helper functions for getting current location and reverse geocoding
 */

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface LocationResult {
  address: string;
  coordinates: LocationCoordinates;
}

/**
 * Get current location coordinates using browser geolocation API
 */
export const getCurrentLocationCoordinates =
  (): Promise<LocationCoordinates> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          resolve({ lat: latitude, lng: longitude });
        },
        (error) => {
          reject(new Error(`Geolocation error: ${error.message}`));
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  };

/**
 * Reverse geocode coordinates to get human-readable address
 */
export const reverseGeocodeCoordinates = async (
  coordinates: LocationCoordinates
): Promise<string> => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coordinates.lat}&lon=${coordinates.lng}&zoom=18&addressdetails=1`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch address from geocoding service");
    }

    const data = await response.json();
    return data.display_name || `${coordinates.lat}, ${coordinates.lng}`;
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    // Fallback to coordinates if geocoding fails
    return `${coordinates.lat}, ${coordinates.lng}`;
  }
};

/**
 * Get current location with address (coordinates + reverse geocoding)
 */
export const getCurrentLocationWithAddress =
  async (): Promise<LocationResult> => {
    try {
      const coordinates = await getCurrentLocationCoordinates();
      const address = await reverseGeocodeCoordinates(coordinates);

      return {
        address,
        coordinates,
      };
    } catch (error) {
      console.error("Error getting current location:", error);
      throw error;
    }
  };

/**
 * Check if geolocation is supported by the browser
 */
export const isGeolocationSupported = (): boolean => {
  return "geolocation" in navigator;
};

/**
 * Get user-friendly error message for geolocation errors
 */
export const getGeolocationErrorMessage = (error: any): string => {
  if (error.code === 1) {
    return "Location access denied. Please allow location access in your browser settings.";
  } else if (error.code === 2) {
    return "Location unavailable. Please check your device location settings.";
  } else if (error.code === 3) {
    return "Location request timed out. Please try again.";
  } else {
    return "Unable to get your current location. Please enter the address manually.";
  }
};
