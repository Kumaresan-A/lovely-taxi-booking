import {
  IS_SERVER,
  LOCAL_STORAGE_KEYS,
} from "../web/constants/common.constants";

import { simpleParse } from "./common.helpers";

export const hasUserLoggedIn = () => {
  if (IS_SERVER) return false;

  const user = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
  const userData = simpleParse(user || "");
  return !!userData;
};
