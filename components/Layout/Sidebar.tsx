"use client";

import { usePathname } from "next/navigation";

import Link from "@/components/Common/Link";
import { cn } from "@/lib/uiClassMerge";

import {
  MENU_LIST,
  USER_ROLES,
} from "../../lib/web/constants/rolesAndPermissions";

const Sidebar = () => {
  const pathname = usePathname();
  // TODO: Replace with actual user role from auth context
  const userRole = USER_ROLES.ADMIN;
  const menuItems = MENU_LIST[userRole as keyof typeof MENU_LIST] || [];

  return (
    <div className="w-64 h-screen bg-gray-800 text-white fixed left-0 top-0 overflow-y-auto">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-2xl font-bold">Lovely Taxi</h1>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center px-6 py-3 text-gray-300 hover:bg-gray-700",
              pathname === item.href ? "bg-gray-700 text-white" : ""
            )}
          >
            <span className="mr-3">
              {/* Replace with actual icon component */}
              <i className="w-5 h-5 inline-block"></i>
            </span>
            {item.title}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
