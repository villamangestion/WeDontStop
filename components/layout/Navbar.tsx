"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
    { href: "/work", label: "Work" },
    { href: "/videosets", label: "Videosets" },
    { href: "/stills", label: "Stills" },
    { href: "/clients", label: "Clients" },
    { href: "/about", label: "About" },
];

export function Navbar() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [mobileMenuOpen]);

    return (
        <>
            <motion.header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
                    scrolled
                        ? "bg-black/80 backdrop-blur-xl border-white/5 py-4"
                        : "bg-transparent border-transparent py-6"
                )}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="container mx-auto px-6 md:px-8 flex items-center justify-between">
                    <Link href="/" className="relative z-50 group">
                        <span className="text-2xl md:text-3xl font-heading font-black tracking-tighter text-white group-hover:text-accent-warm transition-colors duration-300">
                            WEDONTSTOP
                        </span>
                        <motion.span
                            className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-warm group-hover:w-full transition-all duration-300"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-10">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative group"
                            >
                                <span className={cn(
                                    "text-sm font-medium tracking-widest uppercase transition-colors duration-300",
                                    pathname === link.href ? "text-white" : "text-gray-400 group-hover:text-white"
                                )}>
                                    {link.label}
                                </span>
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="underline"
                                        className="absolute -bottom-2 left-0 right-0 h-[1px] bg-white"
                                    />
                                )}
                                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gray-500 group-hover:w-full transition-all duration-300 opacity-50" />
                            </Link>
                        ))}

                        <Button
                            asChild
                            className="rounded-full bg-white text-black hover:bg-gray-200 font-bold px-6 py-5 transition-all duration-300 hover:scale-105"
                        >
                            <Link href="/contact">
                                Book Now
                            </Link>
                        </Button>
                    </nav>

                    {/* Mobile Toggle */}
                    <motion.button
                        className="md:hidden relative z-50 text-white p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </motion.button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: "-100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "-100%" }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center md:hidden"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                            "text-4xl font-heading font-black tracking-tight uppercase hover:text-accent-warm transition-colors",
                                            pathname === link.href ? "text-white" : "text-gray-500"
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 }}
                            >
                                <Button
                                    asChild
                                    size="lg"
                                    className="bg-accent-warm text-black hover:bg-accent-warm/90 rounded-full font-bold text-lg px-8 py-6 mt-8"
                                >
                                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                                        Let's Work <ArrowUpRight className="ml-2" />
                                    </Link>
                                </Button>
                            </motion.div>
                        </nav>

                        <div className="absolute bottom-12 text-gray-500 text-xs uppercase tracking-widest">
                            © {new Date().getFullYear()} WEDONTSTOP
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
