export const config = {
  // WHATSAPP_BUSINESS_NUMBER: '+91 90959 07553'
  WHATSAPP_BUSINESS_NUMBER: "+91 7667455730",

  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",

  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",

  JWT_SECRET: process.env.JWT_SECRET || "your-secret-key",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",

  CORS_ALLOWED_ORIGINS:
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",

  nextAuthSecret: process.env.NEXTAUTH_SECRET || "your-secret-key",
};
