import { useEffect, useState } from 'react';
import { Flame, Menu, ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar({ totalItems, totalAmount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Hero', href: '#hero' },
    { label: '3D Showcase', href: '#showcase' },
    { label: 'Full Menu', href: '#menu' },
    { label: 'Our Craft', href: '#craft' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF6F0]/90 backdrop-blur-xl border-b border-[#E5D9C8] shadow-sm shadow-[#3D2E24]/5'
          : 'bg-[#FAF6F0]/70 backdrop-blur-md border-b border-[#E5D9C8]/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-xl bg-[#C45B38] flex items-center justify-center shadow-sm shadow-[#C45B38]/25 group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 text-[#FAF6F0]" />
          </span>
          <div>
            <span className="font-display text-2xl tracking-wide text-[#1E1814] leading-none block">
              FoodZone <span className="italic text-[#C45B38]">Simmify</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5D52] block mt-0.5">
              Artisanal Street &amp; Cafe
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A3D34] hover:text-[#C45B38] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#1E1814] hover:bg-[#342922] text-[#FAF6F0] font-semibold text-sm shadow-sm active:scale-95 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#E6B89C]" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#C45B38] text-[#FAF6F0] text-xs font-bold">
                {totalItems} · ₹{totalAmount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl border border-[#DFD2C0] bg-[#FDFBF7] text-[#1E1814]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#FAF6F0]/95 backdrop-blur-xl border-b border-[#E5D9C8] px-6 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#3B2F28] hover:text-[#C45B38]"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
