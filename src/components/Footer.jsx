import { Flame, MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="craft" className="border-t border-amber-500/15 bg-[#090605]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-amber-500/10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#120b07]" />
              </span>
              <span className="font-display text-2xl text-[#fdf7f0]">
                FoodZone <span className="italic text-amber-400">Simmify</span>
              </span>
            </div>
            <p className="text-sm text-[#9e8a7b] leading-relaxed max-w-sm">
              Where brass-kettle chai, blistered wood-fired sourdough, crackling samosas, and
              single-estate coffee meet in a warm late-night kitchen.
            </p>
          </div>

          <div className="space-y-3 text-sm text-[#c7b5a6]">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
              Kitchen Hours &amp; Spot
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" /> Daily · 8:00 AM – 12:30 AM
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0" /> Courtyard 14, Indiranagar · Bengaluru
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" /> +91 80 4123 9876
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-400 font-semibold">
              House Promise
            </p>
            <p className="text-sm text-[#c7b5a6] leading-relaxed">
              Every cup is brewed to order, every samosa fried in small batches, and free hot
              delivery on orders ₹299 and above. Use code{' '}
              <span className="text-amber-300 font-semibold">SIMMIFY10</span> at checkout.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7c6a5d]">
          <p>© {new Date().getFullYear()} FoodZone Simmify. Crafted with Three.js &amp; GSAP.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-amber-400 transition-colors">
              Top
            </a>
            <a href="#showcase" className="hover:text-amber-400 transition-colors">
              3D Showcase
            </a>
            <a href="#menu" className="hover:text-amber-400 transition-colors">
              Menu
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
