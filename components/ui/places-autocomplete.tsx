"use client";

import { Autocomplete, LoadScript } from "@react-google-maps/api";
import { useEffect, useRef, useState } from "react";

import { config } from "@/config";

interface PlacesAutocompleteProps {
  placeholder: string;
  value: string;
  onChangeAction: (
    address: string,
    place?: google.maps.places.PlaceResult
  ) => void;
  onSelect?: (place: google.maps.places.PlaceResult) => void;
  className?: string;
  onApiError?: () => void;
  disabled?: boolean;
}

export function PlacesAutocomplete({
  placeholder,
  value,
  onChangeAction,
  onSelect,
  className = "",
  onApiError,
  disabled = false,
}: PlacesAutocompleteProps) {
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handlePlaceChanged = () => {
    const autocomplete = autocompleteRef.current;
    if (!autocomplete) return;
    const place = autocomplete.getPlace();
    const address = inputRef.current?.value || "";
    if (onSelect && place.geometry?.location) onSelect(place);
    if (address) onChangeAction(address, place);
  };

  // Listen for Google Maps JS API errors (RefererNotAllowedMapError, etc)
  useEffect(() => {
    const handleGoogleMapsAuthError = (event: ErrorEvent) => {
      if (
        event.message &&
        (event.message.includes("RefererNotAllowedMapError") ||
          event.message.includes("ApiNotActivatedMapError") ||
          event.message.includes("InvalidKeyMapError") ||
          event.message.includes("authError"))
      ) {
        if (typeof onApiError === "function") {
          onApiError();
        }
      }
    };
    window.addEventListener("error", handleGoogleMapsAuthError);
    return () => {
      window.removeEventListener("error", handleGoogleMapsAuthError);
    };
  }, [onApiError]);

  return (
    <LoadScript
      googleMapsApiKey={config.googleMapsApiKey || ""}
      libraries={["places"]}
      onLoad={() => setIsScriptLoaded(true)}
      onError={() => {
        setApiError(
          "Failed to load address suggestions. Please check your connection or try again later."
        );
        setIsScriptLoaded(false);
        if (typeof onApiError === "function") {
          onApiError();
        }
      }}
    >
      {isScriptLoaded && !apiError ? (
        <Autocomplete
          onLoad={(ac) => (autocompleteRef.current = ac)}
          onPlaceChanged={handlePlaceChanged}
          fields={[
            "formatted_address",
            "geometry",
            "name",
            "address_components",
          ]}
        >
          <div className="relative w-full">
            <input
              ref={inputRef}
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={(e) => onChangeAction(e.target.value)}
              disabled={disabled}
              className={`pl-8 pr-8 w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm ${className}`}
              aria-autocomplete="list"
              aria-haspopup="listbox"
              aria-expanded="false"
            />
            {value && (
              <button
                type="button"
                aria-label="Clear address"
                className="absolute right-2 top-2.5 h-4 w-4 text-gray-400 hover:text-gray-600"
                onClick={() => onChangeAction("")}
                tabIndex={0}
              >
                ×
              </button>
            )}
            <span className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none">
              {/* MapPin icon replacement */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21c-4.418 0-8-4.03-8-9a8 8 0 1 1 16 0c0 4.97-3.582 9-8 9Z"
                />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>
        </Autocomplete>
      ) : apiError ? (
        <div className="text-sm text-red-600 mt-1">{apiError}</div>
      ) : (
        <div className="text-sm text-muted-foreground mt-1">
          Loading address suggestions...
        </div>
      )}
    </LoadScript>
  );
}
