export const excludeUndefined = (arr: any[]) => {
  return arr.filter((item) => item);
};

export const simpleDeepCopy = (obj: any) => {
  return JSON.parse(JSON.stringify(obj));
};

export const simpleStringify = (obj: any) => {
  return JSON.stringify(obj);
};

export const simpleParse = (str: string) => {
  if (!str) return str;
  return JSON.parse(str);
};

export const isLocal = () => {
  return process.env.NODE_ENV === "development";
};

export const isStaging = () => {
  return process.env.NODE_ENV === "test";
};

export const isProduction = () => {
  return process.env.NODE_ENV === "production";
};
