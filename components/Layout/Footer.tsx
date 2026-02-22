import { Facebook, Instagram, Twitter } from "lucide-react";
import Image from "next/image";

import Link from "@/components/Common/Link";
import { MAIN_LOGO } from "../../lib/web/constants/logo.constants";

export function Footer() {
  return (
    <footer className="bg-gray-100">
      <div className="w-full flex justify-center">
        <div className="w-full max-w-7xl py-12 px-4">
          <div className="grid gap-8 lg:grid-cols-3 space-x-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Image
                  src={MAIN_LOGO.lovelyTravelsErodeLogoFeb26}
                  alt="Lovely Taxi Logo"
                  width={100}
                  height={100}
                  style={{ objectFit: "contain" }}
                  className="rounded-md"
                />
                <span className="text-xl font-bold">Lovely Taxi</span>
              </div>
              <p className="text-sm text-gray-500">
                Fast, reliable, and comfortable taxi service at your fingertips.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-gray-500 hover:text-primary">
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </Link>
                <Link href="#" className="text-gray-500 hover:text-primary">
                  <Twitter className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-gray-500 hover:text-primary">
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    About Us
                  </Link>
                </li>
                {/* <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Press
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Blog
                  </Link>
                </li> */}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Services</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Standard Taxi
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Premium Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Airport Transfers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Corporate Accounts
                  </Link>
                </li>
              </ul>
            </div>
            {/* <div className="space-y-4">
              <h3 className="text-sm font-medium">Support</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-500 hover:text-primary">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href={PAGE_ROUTES.PRIVACY_POLICY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-primary"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href={PAGE_ROUTES.TERMS_AND_CONDITIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-primary"
                  >
                    Terms and Conditions
                  </Link>
                </li>
              </ul>
            </div> */}
          </div>
          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} Lovely Taxi. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
