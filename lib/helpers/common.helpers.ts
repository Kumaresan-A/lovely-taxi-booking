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
  return JSON.parse(str);
};
