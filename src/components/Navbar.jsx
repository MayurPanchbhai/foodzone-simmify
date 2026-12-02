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
          ? 'bg-[#0d0907]/85 backdrop-blur-xl border-b border-amber-500/15 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-[#0d0907]/90 via-[#0d0907]/45 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/25 group-hover:scale-105 transition-transform">
            <Flame className="w-5 h-5 text-[#120b07]" />
          </span>
          <div>
            <span className="font-display text-2xl tracking-wide text-[#f7efe6] leading-none block">
              FoodZone <span className="italic text-amber-400">Simmify</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#b8a596] block mt-0.5">
              Artisanal Street &amp; Cafe
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#d8c7b8] hover:text-amber-400 transition-colors"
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
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[#140b06] font-semibold text-sm shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#140b06] text-amber-300 text-xs font-bold">
                {totalItems} · ₹{totalAmount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl border border-amber-500/20 bg-[#1a110c] text-[#f7efe6]"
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
            className="md:hidden bg-[#140d09]/95 backdrop-blur-xl border-b border-amber-500/15 px-6 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#e7d8ca] hover:text-amber-400"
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
