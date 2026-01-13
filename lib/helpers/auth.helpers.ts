import { LOCAL_STORAGE_KEYS } from "../web/constants/common.constants";

import { simpleParse } from "./common.helpers";

export const hasUserLoggedIn = () => {
  const user = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
  const userData = simpleParse(user || "");
  return !!userData;
};
