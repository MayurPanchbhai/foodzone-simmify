import { ArrowDownRight, Sparkles, Clock, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';
import { HeroCanvas } from './three/HeroCanvas';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';
import { MENU_ITEMS } from '../data/menuItems';
import { getFallbackImageDataUri } from '../utils/textureFallback';

function HeroFallbackGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      {MENU_ITEMS.slice(0, 4).map((item) => (
        <div
          key={item.id}
          className="rounded-2xl overflow-hidden border border-amber-500/25 bg-[#1b120d] shadow-xl"
        >
          <img
            src={item.image}
            onError={(e) => {
              e.currentTarget.src = getFallbackImageDataUri(item);
            }}
            alt={item.name}
            className="w-full h-40 object-cover"
          />
          <div className="p-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#f7efe6]">{item.shortName}</span>
            <span className="text-amber-400 font-bold">₹{item.price}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Hero({ onAddToCart, onInspectDish }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 overflow-hidden flex items-center"
    >
      {/* Warm atmospheric radial backdrops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-amber-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[620px] h-[620px] rounded-full bg-orange-700/15 blur-[140px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative z-10 space-y-7"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fresh from the Flame &amp; Kettle · Open Till Midnight</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-[#fdf7f0]">
            Street Soul,{' '}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500">
              Artisanal
            </span>{' '}
            Fire.
          </h1>

          <p className="text-base sm:text-lg text-[#c7b5a6] max-w-xl leading-relaxed">
            From steaming cardamom <strong className="text-[#f7efe6]">Kulhad Chai</strong> and flaky{' '}
            <strong className="text-[#f7efe6]">Punjabi Samosas</strong> to wood-fired sourdough{' '}
            <strong className="text-[#f7efe6]">Pizza</strong>, smoky{' '}
            <strong className="text-[#f7efe6]">Chowmein</strong>, single-estate{' '}
            <strong className="text-[#f7efe6]">Coffee</strong> &amp; cold-pressed{' '}
            <strong className="text-[#f7efe6]">Fresh Juices</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[#160c07] font-bold text-sm shadow-xl shadow-amber-500/25 hover:brightness-110 transition-all"
            >
              <span>Explore 3D Showcase</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onAddToCart(MENU_ITEMS[0])}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-amber-500/30 bg-[#1a110c]/80 hover:bg-[#261811] text-[#f7efe6] font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>Quick Order Masala Chai · ₹{MENU_ITEMS[0].price}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-amber-500/15 max-w-lg">
            <div>
              <p className="text-2xl font-bold text-amber-400 flex items-center gap-1">
                <Clock className="w-4 h-4" /> 12m
              </p>
              <p className="text-xs text-[#9e8a7b] mt-0.5">Avg. fresh prep</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#f7efe6] flex items-center gap-0.5">
                <IndianRupee className="w-4 h-4 text-amber-400" />50+
              </p>
              <p className="text-xs text-[#9e8a7b] mt-0.5">Crafted street &amp; cafe</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#f7efe6]">4.9★</p>
              <p className="text-xs text-[#9e8a7b] mt-0.5">2,400+ local cravings</p>
            </div>
          </div>
        </motion.div>

        {/* Right interactive 3D Three.js stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="lg:col-span-6 relative h-[460px] sm:h-[540px] lg:h-[610px]"
        >
          <div className="absolute inset-0 rounded-3xl border border-amber-500/15 bg-gradient-to-b from-[#1a110c]/55 to-[#0d0907]/20 backdrop-blur-[2px] overflow-hidden shadow-2xl shadow-black/60">
            <WebGLErrorBoundary fallback={<HeroFallbackGrid />}>
              <HeroCanvas onSelectDish={onInspectDish} />
            </WebGLErrorBoundary>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#120b08]/85 border border-amber-500/20 text-[11px] text-amber-200/90 backdrop-blur-md whitespace-nowrap">
            Move cursor to tilt 3D cards · Click any dish to jump in
          </div>
        </motion.div>
      </div>
    </section>
  );
}
