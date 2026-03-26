"use client";

import { useCart } from "@/app/context/CartContext";
import { ShoppingBag, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full py-4 transition-all duration-300 z-50 bg-[#FCFAF6]/90 backdrop-blur-md border-b ${scrolled ? "border-[var(--color-border)] shadow-sm" : "border-transparent"}`}>
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Mobile menu button */}
        <button className="md:hidden outline-none">
          <Menu size={24} />
        </button>

        {/* Brand Logo */}
        <Link href="/">
          <motion.span 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="block font-serif text-[1.75rem] font-semibold tracking-wide"
          >
            Godai Studios
          </motion.span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8">
          {["Collections", "Tableware", "Serveware", "Our Story"].map((item) => (
            <Link key={item} href="/" className="text-sm uppercase tracking-[0.1em] relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--color-text)] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Cart Icon */}
        <button 
          className="relative flex items-center outline-none" 
          onClick={() => setIsCartOpen(true)}
          aria-label="Open cart"
        >
          <ShoppingBag size={24} />
          {cartCount > 0 && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-[var(--color-copper)] text-white text-[0.65rem] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center"
            >
              {cartCount}
            </motion.div>
          )}
        </button>
      </div>
    </nav>
  );
}
