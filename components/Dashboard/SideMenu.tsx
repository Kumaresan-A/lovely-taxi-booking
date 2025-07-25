"use client";

import Link from "@/components/Common/Link";
import { Button } from "@/components/ui/button";
import { Calendar, Car, Home, LogOut, Settings, Users } from "lucide-react";
import { usePathname } from "next/navigation";
import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

const menuItems = [
  {
    name: "Dashboard",
    href: PAGE_ROUTES.AUTH.DASHBOARD,
    icon: Home,
  },
  {
    name: "Bookings",
    href: PAGE_ROUTES.AUTH.BOOKINGS,
    icon: Calendar,
  },
  {
    name: "Drivers",
    href: PAGE_ROUTES.AUTH.DRIVER_LIST,
    icon: Users,
  },
  {
    name: "Users",
    href: PAGE_ROUTES.AUTH.USERS,
    icon: Users,
  },
  {
    name: "Settings",
    href: PAGE_ROUTES.AUTH.SETTINGS,
    icon: Settings,
  },
  {
    name: "Vehicle List",
    href: PAGE_ROUTES.AUTH.VEHICLE_LIST,
    icon: Car,
  },
];

export default function SideMenu() {
  const pathname = usePathname();

  return (
    <div className="hidden md:flex h-full w-64 flex-col border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <span className="text-xl font-bold">Lovely Taxi</span>
      </div>
      <nav className="flex-1 space-y-1 p-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className="w-full justify-start gap-2"
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>
      <div className="border-t p-4">
        <Link href="/logout">
          <Button variant="ghost" className="w-full justify-start gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </Link>
      </div>
    </div>
  );
}
