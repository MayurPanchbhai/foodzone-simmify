import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Plus, Minus, Eye, Clock, Flame } from 'lucide-react';
import { CATEGORIES, MENU_ITEMS } from '../data/menuItems';
import { getFallbackImageDataUri } from '../utils/textureFallback';

function TiltMenuCard({ item, qtyInCart, onAdd, onUpdateQty, onInspect3D }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 260, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 260, damping: 22 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full rounded-3xl border border-amber-500/15 bg-gradient-to-b from-[#1d130e] to-[#120b08] overflow-hidden shadow-xl hover:border-amber-500/45 transition-colors flex flex-col"
      >
        {/* Image stage */}
        <div className="relative h-60 overflow-hidden bg-[#140c08]">
          <img
            src={item.image}
            onError={(e) => {
              e.currentTarget.src = getFallbackImageDataUri(item);
            }}
            alt={item.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120b08] via-transparent to-black/30" />

          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0d0907]/80 backdrop-blur-md border border-amber-500/25 text-[11px] font-semibold text-amber-300">
            {item.tag}
          </span>

          <button
            type="button"
            onClick={() => onInspect3D(item)}
            title="Inspect in 3D Showcase"
            className="absolute top-4 right-4 p-2 rounded-full bg-[#0d0907]/80 backdrop-blur-md border border-amber-500/25 text-[#f7efe6] hover:text-amber-400 hover:border-amber-400 transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#d8c7b8]">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" /> {item.prepTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-400" /> {item.calories}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400/90 font-semibold">
                  {item.category}
                </p>
                <h3 className="font-display text-2xl text-[#fdf7f0] mt-1">{item.name}</h3>
              </div>
              <span className="text-xl font-extrabold text-amber-400 shrink-0">₹{item.price}</span>
            </div>

            <p className="text-sm text-[#b8a596] mt-2.5 leading-relaxed">{item.tagline}</p>
          </div>

          <div className="pt-4 border-t border-amber-500/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onInspect3D(item)}
              className="text-xs font-semibold text-[#c7b5a6] hover:text-amber-400 transition-colors cursor-pointer"
            >
              View in 3D →
            </button>

            {qtyInCart > 0 ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-[#241710] border border-amber-500/40 px-2 py-1">
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, qtyInCart - 1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="w-7 h-7 rounded-full bg-[#140c08] hover:bg-amber-500 hover:text-[#140c08] flex items-center justify-center text-amber-300 transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[20px] text-center text-sm font-bold text-[#fdf7f0]">
                  {qtyInCart}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, qtyInCart + 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-[#140c08] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAdd(item)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[#150c07] font-bold text-xs shadow-md shadow-amber-500/20 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function MenuGrid({ cart, onAddToCart, onUpdateQty, onInspect3D }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getQty = (id) => cart.find((entry) => entry.id === id)?.quantity ?? 0;

  return (
    <section id="menu" className="py-24 border-t border-amber-500/10 bg-[#0d0907]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold mb-2">
              Order Fresh Now
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#fdf7f0]">
              Curated Kitchen <span className="italic text-amber-400">Menu</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-[#140b06] shadow-lg shadow-amber-500/20'
                      : 'bg-[#1a110c] text-[#c7b5a6] border border-amber-500/15 hover:border-amber-500/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => (
            <TiltMenuCard
              key={item.id}
              item={item}
              qtyInCart={getQty(item.id)}
              onAdd={onAddToCart}
              onUpdateQty={onUpdateQty}
              onInspect3D={onInspect3D}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
