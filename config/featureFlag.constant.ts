/* eslint-disable import/order */
// Feature flags for conditional logic in the app
import { config } from "@/config";

export const FEATURE_FLAGS = {
  ENABLE_PLACE_AUTOCOMPLETE: !!config.googleMapsApiKey,
  USE_JWT_TOKEN: !!config.JWT_SECRET,
  IS_SHOW_ESTIMATE_TIME: false,
  IS_SHOW_VEHICLE_TYPES_WIDGET: false,
  ENABLE_SMS_OTP: process.env.NODE_ENV === "production",
};
