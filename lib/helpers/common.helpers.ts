export const getCommonHelper = () => {
  return true;
};

export const excludeUndefined = (arr: any[]) => {
  return arr.filter((item) => item);
};

export const simpleDeepCopy = (obj: any) => {
  return JSON.parse(JSON.stringify(obj));
};
