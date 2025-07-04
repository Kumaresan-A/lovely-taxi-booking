export const handleSetUserData = (userData: any) => {
  localStorage.setItem('user', JSON.stringify(userData));
};

export const handleGetUserData = () => {
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;
};
