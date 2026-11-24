import Image from "next/image";

import Link from "@/components/Common/Link";
import { config } from "../../config";
import { MAIN_LOGO } from "../../lib/web/constants/logo.constants";
import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";
import FacebookIcon from "../ui/SVGIcons/Facebook.icon";
import InstagramIcon from "../ui/SVGIcons/Instagram.icon";
import YoutubeIcon from "../ui/SVGIcons/Youtube.icon";
import { MessageCircle } from "lucide-react";

export function Footer() {
  const { facebook, youtupe, instagram, whatsapp } = config.SOCIAL_LOGINS;

  return (
    <footer className="relative overflow-hidden border-t border-white/20 bg-gradient-to-br from-[#1f163a] via-[#2d1f50] to-[#120d21] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,92,138,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(108,59,255,0.2),transparent_30%)]" />
      <div className="relative w-full flex justify-center">
        <div className="w-full max-w-7xl py-12 px-4">
          <div className="grid gap-8 lg:grid-cols-3 space-x-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 shadow-lg shadow-[#6C3BFF]/20 backdrop-blur">
                  <Image
                    src={MAIN_LOGO.lovelyTravelsErodeLogoFeb26}
                    alt="Lovely Taxi Logo"
                    width={52}
                    height={52}
                    style={{ objectFit: "contain" }}
                    className="rounded-md bg-white/90 p-1"
                  />
                </div>
                <span className="text-xl font-bold text-white">Lovely Taxi</span>
              </div>
              <p className="max-w-sm text-sm text-purple-100/80">
                Fast, reliable, and comfortable taxi service at your fingertips.
              </p>
              <div className="flex space-x-4">
                {facebook && (
                  <Link
                    href={facebook}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition hover:bg-white/10 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon className="h-5 w-5" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                )}
                {youtupe && (
                  <Link
                    href={youtupe}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition hover:bg-white/10 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <YoutubeIcon className="h-5 w-5" />
                    <span className="sr-only">YouTube</span>
                  </Link>
                )}
                {instagram && (
                  <Link
                    href={instagram}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition hover:bg-white/10 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                )}
                {whatsapp && (
                  <Link
                    href={whatsapp}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-purple-100 transition hover:bg-white/10 hover:text-white"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span className="sr-only">WhatsApp</span>
                  </Link>
                )}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200/80">
                Company
              </h3>
              <ul className="space-y-2 text-sm text-purple-100/80">
                <li>
                  <Link
                    href={PAGE_ROUTES.ABOUT_US}
                    className="hover:text-white"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-200/80">
                Services
              </h3>
              <ul className="space-y-2 text-sm text-purple-100/80">
                <li>
                  <Link href="#" className="hover:text-white">
                    Standard Taxi
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Premium Service
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Airport Transfers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Corporate Accounts
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-purple-100/70">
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
