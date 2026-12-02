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
          className="rounded-2xl overflow-hidden border border-[#E5D9C8] bg-[#FDFBF7] shadow-md"
        >
          <img
            src={item.image}
            crossOrigin="anonymous"
            onError={(e) => {
              e.currentTarget.src = getFallbackImageDataUri(item);
            }}
            alt={item.name}
            className="w-full h-40 object-cover"
          />
          <div className="p-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#1E1814]">{item.shortName}</span>
            <span className="text-[#C45B38] font-bold">₹{item.price}</span>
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
      className="relative min-h-screen pt-24 pb-16 overflow-hidden flex items-center bg-[#FAF6F0]"
    >
      {/* Subtle soft linen atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -left-32 w-[520px] h-[520px] rounded-full bg-[#EFE5D6] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[560px] h-[560px] rounded-full bg-[#EAEFE4] blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left editorial column */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative z-10 space-y-7"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#5A6B47]/25 bg-[#EEF2E6] text-[#3F4D30] text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#5A6B47]" />
            <span>Fresh from the Kettle &amp; Oven · Open Till Midnight</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-[#1E1814]">
            Street Soul,{' '}
            <span className="italic text-[#C45B38]">Artisanal</span>{' '}
            Fire.
          </h1>

          <p className="text-base sm:text-lg text-[#57493F] max-w-xl leading-relaxed">
            From steaming cardamom <strong className="text-[#1E1814]">Kulhad Chai</strong> and flaky{' '}
            <strong className="text-[#1E1814]">Punjabi Samosas</strong> to wood-fired sourdough{' '}
            <strong className="text-[#1E1814]">Pizza</strong>, smoky{' '}
            <strong className="text-[#1E1814]">Chowmein</strong>, single-estate{' '}
            <strong className="text-[#1E1814]">Coffee</strong> &amp; cold-pressed{' '}
            <strong className="text-[#1E1814]">Fresh Juices</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#showcase"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C45B38] hover:bg-[#AF4D2D] text-[#FAF6F0] font-bold text-sm shadow-md shadow-[#C45B38]/20 transition-all"
            >
              <span>Explore 3D Showcase</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onAddToCart(MENU_ITEMS[0])}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D8CBB8] bg-[#FDFBF7] hover:bg-[#F3ECE2] text-[#1E1814] font-semibold text-sm transition-colors cursor-pointer"
            >
              <span>Quick Order Masala Chai · ₹{MENU_ITEMS[0].price}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#E5D9C8] max-w-lg">
            <div>
              <p className="text-2xl font-bold text-[#5A6B47] flex items-center gap-1">
                <Clock className="w-4 h-4" /> 12m
              </p>
              <p className="text-xs text-[#6E5D52] mt-0.5">Avg. fresh prep</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1E1814] flex items-center gap-0.5">
                <IndianRupee className="w-4 h-4 text-[#C45B38]" />50+
              </p>
              <p className="text-xs text-[#6E5D52] mt-0.5">Crafted street &amp; cafe</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1E1814]">4.9★</p>
              <p className="text-xs text-[#6E5D52] mt-0.5">2,400+ local cravings</p>
            </div>
          </div>
        </motion.div>

        {/* Right interactive 3D photo gallery stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="lg:col-span-6 relative h-[460px] sm:h-[540px] lg:h-[610px]"
        >
          <div className="absolute inset-0 rounded-3xl border border-[#E5D9C8] bg-gradient-to-b from-[#F5EFE6] to-[#EDE3D5] overflow-hidden shadow-[0_24px_60px_-22px_rgba(45,32,22,0.18)]">
            <WebGLErrorBoundary fallback={<HeroFallbackGrid />}>
              <HeroCanvas onSelectDish={onInspectDish} />
            </WebGLErrorBoundary>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#FDFBF7]/90 border border-[#E5D9C8] text-[11px] text-[#57493F] backdrop-blur-md shadow-sm whitespace-nowrap">
            Move cursor to tilt photo cards · Click any dish to explore
          </div>
        </motion.div>
      </div>
    </section>
  );
}
