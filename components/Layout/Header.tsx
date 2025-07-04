"use client"

import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { handleGetUserData } from "@/lib/helpers/user.helpers";
import { Phone, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Menu from "./Menu";

const Header = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check for user data on component mount and when it changes
    const userData = handleGetUserData();
    setUser(userData);

    // Listen for storage events to update user data when it changes in other tabs/windows
    const handleStorageChange = () => {
      const updatedUser = handleGetUserData();
      setUser(updatedUser);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full px-4 mx-auto">
        <div className="flex h-16 items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-2 h-full">
            <Image
              src="/lovely-taxi-logo.png"
              alt="Lovely Taxi Logo"
              width={100}
              height={100}
              className="rounded-md object-contain"
            />
            <span className="text-xl font-bold">Lovely Taxi</span>
          </div>

          <Menu />

          <div className="flex items-center gap-4">
            <a
              href={`tel:${config.WHATSAPP_BUSINESS_NUMBER.replace(/\s+/g, '')}`}
              title={`Call ${config.WHATSAPP_BUSINESS_NUMBER}`}
              className="flex items-center gap-1.5 text-sm font-medium hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">{config.WHATSAPP_BUSINESS_NUMBER}</span>
            </a>

            {user ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium text-sm">
                  {user.name ? getUserInitials(user.name) : <User className="h-4 w-4" />}
                </div>
                <span className="hidden md:inline text-sm font-medium">
                  {user.name?.split(' ')[0]}
                </span>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
    )
}

export default Header
