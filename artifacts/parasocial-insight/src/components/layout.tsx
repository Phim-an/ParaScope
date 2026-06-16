import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/about", label: "Tentang Kami" },
  { href: "/assessment", label: "Asesmen" },
  { href: "/dashboard", label: "Dasbor" },
  { href: "/learn", label: "Pelajari" },
  { href: "/journal", label: "Jurnal" },
  { href: "/challenge", label: "Tantangan" },
  { href: "/community", label: "Komunitas" },
];

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20 selection:text-primary">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <img src="/logo-parascope.png" alt="ParaScope" className="w-8 h-8 object-contain" />
            <span 
              className="font-serif font-semibold text-xl tracking-tight"
              style={{
                background: "linear-gradient(135deg, #004a77, #0077b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              ParaScope
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-sans transition-colors ${
                    isActive ? "text-[#004a77] font-bold" : "text-gray-500 font-semibold hover:text-[#004a77]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-gray-500" /> : <Menu className="w-5 h-5 text-gray-500" />}
          </Button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed inset-x-0 top-16 z-40 bg-background border-b border-border/50 p-4 shadow-lg"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = location === item.href || (location.startsWith(item.href) && item.href !== "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-sans transition-colors ${
                      isActive
                        ? "bg-[#004a77]/10 text-[#004a77] font-bold"
                        : "text-gray-500 font-semibold hover:bg-muted/50 hover:text-[#004a77]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full border-t border-gray-100 bg-white py-8 md:py-12 mt-auto">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 font-sans">
            <img src="/logo-parascope.png" alt="ParaScope" className="w-4 h-4 object-contain grayscale opacity-60" />
            <span>ParaScope</span>
          </div>
          <p className="text-sm text-gray-500 font-sans italic">
            Jelajahi koneksi digital Anda dengan rasa ingin tahu.
          </p>
        </div>
      </footer>
    </div>
  );
}
