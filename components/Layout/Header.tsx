"use client";

import {
  LayoutDashboard,
  LogOut,
  Phone,
  Settings,
  Table2,
  User as UserIcon,
} from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

import Link from "@/components/Common/Link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { config } from "@/config";

import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";

import { handleLogout } from "../../lib/helpers/user.helpers";
import { MAIN_LOGO } from "../../lib/web/constants/logo.constants";
import Menu from "./Menu";

const WHATSAPP_BUSINESS_NUMBER = config.WHATSAPP_BUSINESS_NUMBER;

const Header = () => {
  const router = useRouter();

  const { data: session, status } = useSession();

  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleConfirmLogout = async () => {
    handleLogout();
    await signOut({ callbackUrl: PAGE_ROUTES.LOGIN });
  };

  const menuItems = [
    {
      label: "Dashboard",
      icon: <LayoutDashboard className="mr-2 h-4 w-4" />,
      onClick: () => router.push(PAGE_ROUTES.AUTH.DASHBOARD),
      isShow: true,
    },
    {
      label: "Bookings",
      icon: <Table2 className="mr-2 h-4 w-4" />,
      onClick: () => router.push(PAGE_ROUTES.AUTH.BOOKINGS),
      isShow: true,
    },
    {
      label: "Profile",
      icon: <UserIcon className="mr-2 h-4 w-4" />,
      onClick: () => router.push(PAGE_ROUTES.AUTH.PROFILE),
      isShow: true,
    },
    {
      label: "Settings",
      icon: <Settings className="mr-2 h-4 w-4" />,
      onClick: () => router.push(PAGE_ROUTES.AUTH.SETTINGS),
      isShow: true,
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/75 backdrop-blur-xl supports-[backdrop-filter]:bg-white/65 shadow-[0_8px_30px_rgba(108,59,255,0.08)]">
        <div className="w-full flex justify-center">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between w-full">
              <div className="flex items-center gap-2 h-full">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#6C3BFF] via-[#8F5BFF] to-[#FF5C8A] shadow-lg shadow-[#6C3BFF]/20">
                  <Image
                    src={MAIN_LOGO.lovelyTravelsErodeLogoFeb26}
                    alt="Lovely Taxi Logo"
                    width={36}
                    height={36}
                    className="rounded-lg object-contain bg-white/90 p-1"
                  />
                </div>
                <span className="text-xl font-bold tracking-tight text-slate-900">
                  Lovely Taxi
                </span>
              </div>

              <Menu />

              <div className="flex items-center gap-4">
                <a
                  href={`tel:${WHATSAPP_BUSINESS_NUMBER.replace(/\s+/g, "")}`}
                  title={`Call ${WHATSAPP_BUSINESS_NUMBER}`}
                  className="flex items-center gap-1.5 rounded-full border border-[#FF5C8A]/20 bg-[#FF5C8A]/10 px-3 py-2 text-sm font-semibold text-[#FF5C8A] transition-colors hover:bg-[#FF5C8A]/15"
                >
                  <Phone className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {WHATSAPP_BUSINESS_NUMBER}
                  </span>
                </a>

                {status === "loading" ? (
                  <div className="h-9 w-9 animate-pulse rounded-full bg-gradient-to-r from-purple-200 to-pink-200" />
                ) : session ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <div className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#6C3BFF] to-[#FF5C8A] text-sm font-semibold text-white shadow-lg shadow-[#6C3BFF]/25 transition-transform hover:scale-105">
                        {session.user?.name ? (
                          getUserInitials(session.user.name)
                        ) : (
                          <UserIcon className="h-4 w-4" />
                        )}
                      </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {menuItems.map(
                        (item) =>
                          item.isShow && (
                            <DropdownMenuItem
                              key={item.label}
                              onClick={item.onClick}
                              className="cursor-pointer hover:bg-accent/10"
                            >
                              {item.icon}
                              <span>{item.label}</span>
                            </DropdownMenuItem>
                          ),
                      )}
                      <DropdownMenuSeparator className="my-1" />
                      <DropdownMenuItem
                        onClick={handleLogoutClick}
                        className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link href="/login">
                    <Button variant="default" className="rounded-full px-4 shadow-[0_10px_25px_rgba(108,59,255,0.25)]">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to logout?
            </AlertDialogTitle>
            <AlertDialogDescription>
              You&apos;ll need to log in again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmLogout}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default Header;
