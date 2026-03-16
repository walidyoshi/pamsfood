"use client";

import Link from "next/link";
import { UtensilsCrossed, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-pams-green text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-pams-orange text-white p-2 rounded-xl inline-block">
                                <UtensilsCrossed size={24} />
                            </div>
                            <span className="font-bold text-2xl tracking-tight text-white">
                                Pams<span className="text-pams-orange">Food</span>
                            </span>
                        </Link>
                        <p className="text-gray-300 text-sm leading-relaxed mt-4">
                            Get quality food packages delivered to you — pay once or spread payments over time with our convenient and flexible payment plans.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pams-orange transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pams-orange transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pams-orange transition-colors">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-white/20 pb-2 inline-block">Quick Links</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/" className="text-gray-300 hover:text-pams-orange transition-colors text-sm">Home</Link>
                            </li>
                            <li>
                                <Link href="/packages" className="text-gray-300 hover:text-pams-orange transition-colors text-sm">Browse Packages</Link>
                            </li>
                            <li>
                                <Link href="/register" className="text-gray-300 hover:text-pams-orange transition-colors text-sm">Create Account</Link>
                            </li>
                            <li>
                                <Link href="/login" className="text-gray-300 hover:text-pams-orange transition-colors text-sm">Customer Login</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-white/20 pb-2 inline-block">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-300">
                                <MapPin size={18} className="text-pams-orange shrink-0 mt-0.5" />
                                <span>124 Broad Street,<br />Lagos Island, Lagos, Nigeria</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300 hover:text-pams-orange transition-colors">
                                <Phone size={18} className="text-pams-orange shrink-0" />
                                <a href="tel:+234800PAMSFOOD">+234 (0) 800 PAM SFOOD</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300 hover:text-pams-orange transition-colors">
                                <Mail size={18} className="text-pams-orange shrink-0" />
                                <a href="mailto:hello@pamsfood.com">hello@pamsfood.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-white/20 pb-2 inline-block">Newsletter</h3>
                        <p className="text-sm text-gray-300 mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/10 border border-white/20 text-white placeholder-gray-400 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-pams-orange w-full text-sm"
                            />
                            <button
                                type="submit"
                                className="bg-pams-orange hover:bg-pams-orangeHover text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm w-full"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} PamsFood. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-400">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
