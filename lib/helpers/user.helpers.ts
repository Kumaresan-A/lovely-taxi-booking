import { IS_BROWSER, IS_SERVER } from '@/lib/web/constants/common.constants';

export const handleSetUserData = (userData: any) => {
  if (!IS_BROWSER) return;
  localStorage.setItem('user', JSON.stringify(userData));
};

export const handleGetUserData = () => {
  if (IS_SERVER) return null;
  const userData = localStorage.getItem('user');
  return userData ? JSON.parse(userData) : null;
};

export const handleLogout = () => {
  if (IS_BROWSER) {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }
};
