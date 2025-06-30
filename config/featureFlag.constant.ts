// Feature flags for conditional logic in the app
import { config } from "@/config";
export const FEATURE_FLAGS = {
  ENABLE_PLACE_AUTOCOMPLETE: !!config.googleMapsApiKey,
};
