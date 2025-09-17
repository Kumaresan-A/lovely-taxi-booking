export const IS_BROWSER = typeof window !== "undefined";
export const IS_SERVER = typeof window === "undefined";

export const COOKIES_NAME = {
  is_logged_in: "is_logged_in",
};

export const PAGE_REVALIDATE_TIME = 2 * 24 * 60 * 60; // 2 days
