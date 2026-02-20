"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    const navLinks = [
        { name: "Ministries", href: "/ministries" },
        { name: "Watch", href: "/sermons" },
        { name: "Contact", href: "/contact" }
    ];

    const textColorClass = (isScrolled || isMobileMenuOpen) ? "text-slate-900" : "text-white";
    const textMutedClass = (isScrolled || isMobileMenuOpen) ? "text-slate-600 hover:text-slate-900" : "text-gray-300 hover:text-white";

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 flex justify-center pointer-events-none">
                <div
                    className={`pointer-events-auto w-full transition-all duration-300 ${isScrolled || isMobileMenuOpen
                        ? "bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-200"
                        : "bg-transparent px-2 py-3 border-transparent"
                        } flex items-center justify-between gap-8 max-w-6xl`}
                >
                    {/* Logo Area */}
                    <Link href="/" className={`flex items-center gap-3 ${textColorClass} group outline-none transition-colors`}>
                        <div className="size-8 text-primary group-hover:scale-110 transition-transform flex items-center justify-center">
                            <span className="material-symbols-outlined text-3xl">church</span>
                        </div>
                        <span className="hidden md:block text-sm font-bold tracking-widest uppercase">DCPM</span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        <Link
                            href="/about"
                            className={`text-sm font-medium tracking-wide transition-colors ${pathname === '/about' ? 'text-primary' : `${textMutedClass} hover:text-primary`
                                }`}
                        >
                            About Us
                        </Link>
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-medium tracking-wide transition-colors ${pathname === link.href ? 'text-primary' : `${textMutedClass} hover:text-primary`
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <Link href="/giving" className={`${textMutedClass} hover:text-primary transition-colors text-sm font-medium hidden sm:block`}>
                            Give
                        </Link>
                        <Link href="/connect">
                            <button className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-bold tracking-wide transition-all transform hover:scale-105 shadow-lg shadow-primary/25">
                                Join Us
                            </button>
                        </Link>

                        {/* Mobile Menu Trigger */}
                        <button
                            className={`lg:hidden ${textColorClass} flex items-center justify-center outline-none transition-colors pointer-events-auto`}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className="material-symbols-outlined text-2xl">
                                {isMobileMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-28 px-6 pb-6 flex flex-col items-center justify-center lg:hidden"
                    >
                        <div className="flex flex-col items-center gap-8 w-full max-w-sm pointer-events-auto">
                            <Link
                                href="/about"
                                className={`text-2xl font-serif tracking-wide transition-colors ${pathname === '/about' ? 'text-primary' : 'text-slate-900'}`}
                            >
                                About Us
                            </Link>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`text-2xl font-serif tracking-wide transition-colors ${pathname === link.href ? 'text-primary' : 'text-slate-900'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="w-full h-px bg-gray-200 my-4"></div>
                            <Link href="/giving" className="text-primary text-xl font-serif">
                                Give Online
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
