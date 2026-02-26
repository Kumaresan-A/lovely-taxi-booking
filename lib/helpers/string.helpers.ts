export const convertToLowerCase = (str: string) => {
  return str.toLowerCase();
};

const STATUS_TEXT = {
  active: "Active",
  inactive: "In Active",
  suspended: "Suspended",
};
export const getUserStatus = (status: string) => {
  return STATUS_TEXT[status as keyof typeof STATUS_TEXT];
};

export const getAreaFromURL = (url: string) => {
  const segments = url.split("-");
  return segments[0];
};

export const firstLetterCaps = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};
