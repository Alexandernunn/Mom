import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import logoSrc from "@assets/88A518D3-7625-49B7-98A2-1C5F1B5906B1_1775914363475.png";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/experiences", label: "Experiences" },
  { href: "/shop", label: "Shop" },
];

export function Navigation() {
  const [location] = useLocation();
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0E0E] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex flex-row items-center justify-between">
        <Link href="/" onClick={closeMobile}>
          <img src={logoSrc} alt="Epix Era" className="h-14 md:h-20 w-auto cursor-pointer" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-x-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span className={cn(
                "relative text-sm tracking-widest uppercase cursor-pointer transition-colors duration-300 whitespace-nowrap",
                location === link.href ? "text-[#C9A24D]" : "text-[#F6F1EB]/60 hover:text-[#F6F1EB]"
              )}>
                {link.label}
                {location === link.href && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-2 left-0 right-0 h-px bg-[#C9A24D]"
                  />
                )}
              </span>
            </Link>
          ))}

          <button
            onClick={openCart}
            className="relative ml-2 text-[#F6F1EB]/60 hover:text-[#C9A24D] transition-colors duration-300"
            aria-label="Open cart"
            data-testid="button-open-cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-2 -right-2 bg-[#C9A24D] text-[#0E0E0E] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none"
                data-testid="text-cart-count"
              >
                {totalItems > 99 ? "99+" : totalItems}
              </motion.span>
            )}
          </button>
        </div>

        {/* Mobile: cart + hamburger */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={openCart}
            className="relative text-[#F6F1EB]/60 hover:text-[#C9A24D] transition-colors duration-300"
            aria-label="Open cart"
            data-testid="button-open-cart-mobile"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute -top-2 -right-2 bg-[#C9A24D] text-[#0E0E0E] text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none"
              >
                {totalItems > 99 ? "99+" : totalItems}
              </motion.span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-[#F6F1EB]/70 hover:text-[#C9A24D] transition-colors duration-300"
            aria-label="Toggle menu"
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#0E0E0E] border-t border-white/5 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMobile}>
                  <span className={cn(
                    "block text-sm tracking-[0.25em] uppercase transition-colors duration-300",
                    location === link.href ? "text-[#C9A24D]" : "text-[#F6F1EB]/70"
                  )}>
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
