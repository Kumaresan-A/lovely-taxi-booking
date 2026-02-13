export const config = {
  // WHATSAPP_BUSINESS_NUMBER: '+91 90959 07553'
  WHATSAPP_BUSINESS_NUMBER: "+91 7667455730",
  baseURL:
    "https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app",

  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",

  apiBaseUrl:
    process.env.NEXTAUTH_URL ||
    "https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app/",

  JWT_SECRET: process.env.JWT_SECRET || "your-secret-key",
  JWT_EXPIRES_IN: "1d",

  CORS_ALLOWED_ORIGINS: process.env.NEXTAUTH_URL
    ? `${process.env.NEXTAUTH_URL},https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app`
    : "https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app",

  nextAuthSecret: process.env.NEXTAUTH_SECRET || "your-secret-key",

  // Add ngrok URL for NextAuth callbacks
  nextAuthUrl:
    process.env.NEXTAUTH_URL ||
    "https://9e24-2409-40f4-2086-e46e-e5d0-e4e1-ed1c-6e74.ngrok-free.app",
};
