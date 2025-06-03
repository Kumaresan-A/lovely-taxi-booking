import Link from "next/link";
import { useMemo } from "react";
const Menu = () => {
    const menuList = useMemo(() => {
        return [
            {
                label: "Home",
                href: "/"
            },
            {
                label: "Home1",
                href: "/home1"
            },
            {
                label: "Services",
                href: "#services"
            },
            {
                label: "How It Works",
                href: "#how-it-works"
            },
            {
                label: "Testimonials",
                href: "#testimonials"
            }
        ]
    }, []);

    return (
        <nav className="hidden md:flex items-center gap-6">
            {menuList.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm font-medium hover:underline underline-offset-4">
                    {item.label}
                </Link>
            ))}
        </nav>
    )
}

export default Menu;
