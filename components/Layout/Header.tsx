import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Menu from "./Menu";

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
              <div className="flex items-center gap-2 h-full">
                <Image src="/lovely-taxi-logo.png" alt="Lovely Taxi Logo" width={100} height={100} objectFit="contain" className="rounded-md ml-2" />
                <span className="text-xl font-bold">Lovely Taxi</span>
              </div>

              <Menu />

              <div className="flex items-center gap-4">
                <Link href="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link href="/register">
                  <Button>Register</Button>
                </Link>
              </div>
            </div>
          </header>
    )
}

export default Header
