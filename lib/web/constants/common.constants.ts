export const IS_BROWSER = typeof window !== "undefined";
export const IS_SERVER = typeof window === "undefined";

export const PAGE_REVALIDATE_TIME = 172800; // 2 days

export const LOCAL_STORAGE_KEYS = {
  USER: "user",
} as const;
