import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/coaching", label: "Coaching" },
  { href: "/experiences", label: "Experiences" },
  { href: "/shop", label: "Shop" },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0E0E0E]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 py-3 flex flex-row items-center justify-between">
        <Link href="/">
          <span className="text-[11px] sm:text-base md:text-xl font-serif font-bold tracking-widest cursor-pointer text-[#F6F1EB] hover:text-[#C9A24D] transition-colors whitespace-nowrap">
            EPIX ERA
          </span>
        </Link>

        <div className="flex items-center gap-x-2 sm:gap-x-4 md:gap-x-6">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <span className={cn(
                "relative text-[9px] sm:text-xs md:text-sm tracking-tight sm:tracking-wider md:tracking-widest uppercase cursor-pointer transition-colors duration-300 whitespace-nowrap",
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
        </div>
      </div>
    </nav>
  );
}
