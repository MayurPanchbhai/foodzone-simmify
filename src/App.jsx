import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScrollShowcase } from './components/ScrollShowcase';
import { MenuGrid } from './components/MenuGrid';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'foodzone_simmify_cart_v1';

export default function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [inspectTarget, setInspectTarget] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setToast(`${item.shortName || item.name} added to tray`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((entry) => entry.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, quantity: nextQty } : entry))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleInspectDish = (item) => {
    setInspectTarget({ id: item.id, ts: Date.now() });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0d0907] text-[#f7efe6] selection:bg-amber-500/30">
      <Navbar
        totalItems={totalItems}
        totalAmount={totalAmount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <Hero onAddToCart={handleAddToCart} onInspectDish={handleInspectDish} />

        <ScrollShowcase
          inspectTarget={inspectTarget}
          onAddToCart={handleAddToCart}
        />

        <MenuGrid
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onInspect3D={handleInspectDish}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1d130e]/95 border border-amber-500/40 shadow-2xl backdrop-blur-md text-xs font-semibold text-[#fdf7f0]"
          >
            <span className="w-5 h-5 rounded-full bg-amber-500 text-[#140b06] flex items-center justify-center">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="ml-1 text-amber-400 underline underline-offset-2 cursor-pointer"
            >
              View
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
