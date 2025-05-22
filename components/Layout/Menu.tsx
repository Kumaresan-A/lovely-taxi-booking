import Link from "next/link";
const Menu = () => {
    return (
        <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:underline underline-offset-4">
                Home
            </Link>
            <Link href="/home1" className="text-sm font-medium hover:underline underline-offset-4">
                Home1
            </Link>
            <Link href="#services" className="text-sm font-medium hover:underline underline-offset-4" scroll={false}>
                Services
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:underline underline-offset-4" scroll={false}>
                How It Works
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:underline underline-offset-4" scroll={false}>
                Testimonials
            </Link>
        </nav>
    )
}

export default Menu;
