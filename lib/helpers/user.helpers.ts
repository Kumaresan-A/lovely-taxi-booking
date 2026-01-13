import {
  COOKIES_NAME,
  IS_BROWSER,
  IS_SERVER,
  LOCAL_STORAGE_KEYS,
} from "@/lib/web/constants/common.constants";

import { deleteCookie, getCookie, setCookie } from "./cookie.helpers";

export const handleSetUserData = (userData: any) => {
  if (!IS_BROWSER) return;
  setCookie(COOKIES_NAME.is_logged_in, "true");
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
    localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
    deleteCookie(COOKIES_NAME.is_logged_in);
  }
};

export const isLoggedIn = () => {
  if (IS_SERVER) return false;
  return getCookie(COOKIES_NAME.is_logged_in);
};
