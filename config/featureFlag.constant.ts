// Feature flags for conditional logic in the app
import { config } from "@/config";
export const FEATURE_FLAGS = {
  VALIDATE_SELECTED_PLACE: true, // Toggle validation for requiring a selected place from autocomplete
  ENABLE_PLACE_AUTOCOMPLETE: !!config.googleMapsApiKey,
};
