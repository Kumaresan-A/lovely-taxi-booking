import { Button } from "@/components/ui/button";
import { config } from "@/config";
import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Menu from "./Menu";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="w-full px-4 mx-auto">
              <div className="flex h-16 items-center justify-between max-w-7xl mx-auto">
                <div className="flex items-center gap-2 h-full">
                  <Image src="/lovely-taxi-logo.png" alt="Lovely Taxi Logo" width={100} height={100} className="rounded-md object-contain" />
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
                    <span>{config.WHATSAPP_BUSINESS_NUMBER}</span>
                  </a>
                  <Link href="/login">
                    <Button variant="outline">Login</Button>
                  </Link>
                </div>
              </div>
            </div>
          </header>
    )
}

export default Header
