import { useEffect, useState } from "react";
import { IS_BROWSER } from "../lib/web/constants/common.constants";

export const useIsBrowser = () => {
  const [isBrowser, setIsBrowser] = useState<boolean>(false);

  useEffect(() => {
    if (IS_BROWSER) {
      setIsBrowser(true);
    }
  }, []);

  return isBrowser;
};
