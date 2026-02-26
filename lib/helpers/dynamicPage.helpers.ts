import {
  POPULAR_AREAS_LIST,
  POPULAR_DISTRICTS,
} from "../web/constants/outStationService";
import { firstLetterCaps } from "./string.helpers";

export const mapDynamicRoutes = () => {
  return POPULAR_DISTRICTS.map((area) => {
    return {
      params: { slug: `${area}-one-way-taxi` },
    };
  });
};

export const dynamicURLGenerator = (slug: string) => {
  const areaList = POPULAR_AREAS_LIST.filter((x) => x !== slug).map((area) => {
    return {
      area,
      text: `${firstLetterCaps(slug)} from ${firstLetterCaps(area)} one way taxi`,
    };
  });

  return areaList;
};
