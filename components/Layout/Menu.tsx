import { useMemo } from "react";

import Link from "@/components/Common/Link";

import { PAGE_ROUTES } from "../../lib/web/constants/router.constants";
const Menu = () => {
  const menuList = useMemo(() => {
    return [
      {
        label: "Home",
        href: "/",
      },
      {
        label: "Our Services",
        href: PAGE_ROUTES.OUR_SERVICES,
      },
    ];
  }, []);

  return (
    <nav className="hidden md:flex items-center gap-6">
      {menuList.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default Menu;
