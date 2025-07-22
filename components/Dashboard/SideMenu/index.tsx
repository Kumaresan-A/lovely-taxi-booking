import { Button } from "@/components/ui/button";
import {
  CalendarCheck,
  Car,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  Settings,
  Users
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { handleGetUserData } from "../../../lib/helpers/user.helpers";
import { MENU_LIST } from "../../../lib/web/constants/router.constants";

const iconComponents = {
  Dashboard: LayoutDashboard,
  Bookings: CalendarCheck,
  Users: Users,
  'Driver List': Car,
  Settings: Settings,
  Logout: LogOut
};

const SideMenuComponent = () => {
  const pathname = usePathname();
  const [userData, setUserData] = useState<{ name?: string; role?: string }>({});

  useEffect(() => {
    // This will only run on the client side
    setUserData(handleGetUserData() || {});
  }, []);

  const menuList = useMemo(() => {
    return userData?.role ? MENU_LIST[userData.role as keyof typeof MENU_LIST] || [] : MENU_LIST.customer;
  }, [userData?.role]);

  console.log('menuList', menuList, 'userData', userData.role);

  const getIcon = (iconName: string) => {
    const Icon = iconComponents[iconName as keyof typeof iconComponents] || MenuIcon;
    return <Icon className="h-5 w-5" />;
  };


  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">Lovely Taxi</h1>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {menuList.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <Button
                    variant={isActive ? 'secondary' : 'ghost'}
                    className={`w-full justify-start ${isActive ? 'bg-gray-100' : ''}`}
                  >
                    {getIcon(item.icon)}
                    <span className="ml-3">{item.title}</span>
                  </Button>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600 font-medium">
              {userData?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              {userData?.name || 'User'}
            </p>
            <p className="text-xs text-gray-500">
              {userData?.role?.toUpperCase() || 'USER'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideMenuComponent;
