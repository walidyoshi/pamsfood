"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UtensilsCrossed, Menu, X } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Packages", href: "/packages" },
        { name: "Dashboard", href: "/dashboard" },
    ];

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-pams-orange text-white p-2 rounded-xl group-hover:bg-pams-orangeHover transition-colors">
                                <UtensilsCrossed size={24} />
                            </div>
                            <span className="font-bold text-2xl text-pams-green tracking-tight">
                                Pams<span className="text-pams-orange">Food</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <div className="flex space-x-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={clsx(
                                        "text-sm font-medium transition-colors hover:text-pams-orange",
                                        pathname === link.href ? "text-pams-orange" : "text-gray-600"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="flex items-center space-x-4">
                            <Link
                                href="/login"
                                className="text-sm font-medium text-pams-green hover:text-pams-greenHover transition-colors"
                            >
                                Log In
                            </Link>
                            <Link
                                href="/register"
                                className="bg-pams-green text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-pams-greenHover transition-colors shadow-md hover:shadow-lg"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-pams-orange transition-colors p-2"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 shadow-lg absolute w-full">
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={clsx(
                                    "block px-3 py-2 rounded-md text-base font-medium",
                                    pathname === link.href
                                        ? "text-pams-orange bg-pams-orange/10"
                                        : "text-gray-700 hover:text-pams-orange hover:bg-gray-50"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="border-t border-gray-100 pt-4 flex flex-col space-y-3 px-3">
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="block text-center text-pams-green font-medium py-2 rounded-md hover:bg-pams-green/5"
                            >
                                Log In
                            </Link>
                            <Link
                                href="/register"
                                onClick={() => setIsOpen(false)}
                                className="block text-center bg-pams-green text-white font-medium py-2.5 rounded-md shadow-sm hover:bg-pams-greenHover"
                            >
                                Sign Up
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
