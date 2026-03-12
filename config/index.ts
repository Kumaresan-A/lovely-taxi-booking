export const config = {
  // WHATSAPP_BUSINESS_NUMBER: '+91 90959 07553'
  WHATSAPP_BUSINESS_NUMBER: "+91 7667455730",

  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",

  apiBaseUrl:
    process.env.NEXTAUTH_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000/api/"
      : "https://localhost:3000/api/"),

  JWT_SECRET: process.env.JWT_SECRET || "your-secret-key",
  JWT_EXPIRES_IN: "1d",

  CORS_ALLOWED_ORIGINS: process.env.NEXTAUTH_URL
    ? `${process.env.NEXTAUTH_URL},${process.env.NODE_ENV === "development" ? "http://localhost:3000" : "https://localhost:3000"}`
    : process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://localhost:3000",

  nextAuthSecret: process.env.NEXTAUTH_SECRET || "your-secret-key",

  // Add ngrok URL for NextAuth callbacks
  nextAuthUrl:
    process.env.NEXTAUTH_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:3000"
      : "https://localhost:3000"),

  SOCIAL_LOGINS: {
    facebook: "https://www.facebook.com/share/1HJrqQCTMe/",
    youtupe: "https://youtube.com/@lovelyjothis1432",
    instagram: "",
    whatsapp: "https://whatsapp.com/channel/0029Vb6VkB2EwEjrHOjBVj3s",
  },
};
