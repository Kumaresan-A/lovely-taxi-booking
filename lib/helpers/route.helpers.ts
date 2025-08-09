export const removeHash = (url?: string) => {
  try {
    if (url && typeof url === "string") {
      const decodedUrl = decodeURIComponent(url);
      return decodedUrl.replace(/#/g, "");
    }
    return "";
  } catch {
    return "";
  }
};

export const removeQueryParams = (url: string) => {
  const [baseUrl] = url.toString().split("?");
  return baseUrl;
};
