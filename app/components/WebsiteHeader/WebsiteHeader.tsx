'use client';
import Logo from "../../../public/images/logo/logo.png";
import Image from "next/image";
import Link from "next/link";
import Button from "@/app/components/ui/Button/Button";
import style from "./index.module.scss"
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import { usePathname } from 'next/navigation';
import { useState, useEffect } from "react";

export default function WebsiteHeader() {
    const [isDrawerOpen, setDrawerOpen] = useState(false);
    const [isClient, setIsClient] = useState(false);
    const [activeRoute, setActiveRoute] = useState("");
    const pathname = usePathname();

    useEffect(() => {
        setIsClient(true);
        if (pathname) setActiveRoute(pathname);
    }, [pathname]);

    const toggleDrawer = () => setDrawerOpen(!isDrawerOpen);

    const links = [
        { href: "/", label: "Home" },
        { href: "/about-us", label: "About Us" },
        { href: "/blogs", label: "Blogs" },
        { href: "#testimonials", label: "Testimonials" },
        { href: "/contact-us", label: "Contact Us" },
    ];

    if (!isClient) return null;

    return (
        <header className={style.headerContainer}>
            <div className={style.headerWrapper}>
                <div className={style.logoNav}>
                    <Link href="/">
                        <Image src={Logo} alt="RoverMitra Logo" className="object-cover" />
                    </Link>

                    <nav className={style.navMenu}>
                        <ul>
                            {links.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className={`${activeRoute === link.href ? `${style.active}` : ""}`}
                                    >
                                        {link.label}
                                        <span className={style.hoverLine}></span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className={style.mobileMenuToggle}>
                    <button onClick={toggleDrawer}>
                        <FiMenu size={24} />
                    </button>
                </div>

                <div className={style.desktopButtons}>
                    <Link href="/login">
                        <Button type="button" variant="primary">Login</Button>
                    </Link>
                    <Link href="/signup">
                        <Button type="button" variant="outline">Sign up</Button>
                    </Link>
                    <Link href="/signup">
                        <Button type="button" variant="authPrimary">
                            Get Started
                            <span className="bg-white text-black rounded-full p-2 ml-2">
                                <FiArrowRight size={16} />
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>

            <div
                className={`${style.drawerMenu} ${isDrawerOpen ? style.open : style.closed}`}
            >
                <div className={style.drawerHeader}>
                    <h2>Menu</h2>
                    <button onClick={toggleDrawer}>
                        <FiX />
                    </button>
                </div>
                <ul>
                    {links.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className={activeRoute === link.href ? "active" : ""}
                                onClick={() => setDrawerOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className={style.drawerButtons}>
                    <Link href="/login">
                        <Button type="button" variant="primary">
                            Login
                        </Button>
                    </Link>
                    <Link href="/signup">
                        <Button type="button" variant="outline">
                            Sign up
                        </Button>
                    </Link>
                    <Link href="/get-started">
                        <Button type="button" variant="authPrimary">
                            Get Started
                            <span className="bg-white text-black rounded-full p-2 ml-2">
                                <FiArrowRight size={16} />
                            </span>
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
