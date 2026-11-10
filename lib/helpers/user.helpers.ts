import {
  IS_BROWSER,
  IS_SERVER,
  LOCAL_STORAGE_KEYS,
} from "@/lib/web/constants/common.constants";

export const handleSetUserData = (userData: any) => {
  if (!IS_BROWSER) return;
  localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(userData));
  window.dispatchEvent(new Event("user-updated"));
};

export const handleGetUserData = () => {
  if (IS_SERVER) return null;
  const userData = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
  return userData ? JSON.parse(userData) : null;
};

export const handleLogout = () => {
  if (IS_BROWSER) {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
    // Clear tokens saved by older versions of the app.
    localStorage.removeItem("token");
  }
};
