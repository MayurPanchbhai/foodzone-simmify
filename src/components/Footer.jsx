import { Flame, MapPin, Phone, Clock } from 'lucide-react';

export function Footer() {
  return (
    <footer id="craft" className="border-t border-[#E5D9C8] bg-[#F3ECE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-[#DFD2C0]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#C45B38] flex items-center justify-center">
                <Flame className="w-4 h-4 text-[#FAF6F0]" />
              </span>
              <span className="font-display text-2xl text-[#1E1814]">
                FoodZone <span className="italic text-[#C45B38]">Simmify</span>
              </span>
            </div>
            <p className="text-sm text-[#57493F] leading-relaxed max-w-sm">
              Where brass-kettle chai, blistered wood-fired sourdough, crackling samosas, and
              single-estate coffee meet in a warm sunlit kitchen.
            </p>
          </div>

          <div className="space-y-3 text-sm text-[#4A3D34]">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A6B47] font-semibold">
              Kitchen Hours &amp; Spot
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C45B38] shrink-0" /> Daily · 8:00 AM – 12:30 AM
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C45B38] shrink-0" /> Courtyard 14, Indiranagar · Bengaluru
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C45B38] shrink-0" /> +91 80 4123 9876
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5A6B47] font-semibold">
              House Promise
            </p>
            <p className="text-sm text-[#4A3D34] leading-relaxed">
              Every cup is brewed to order, every samosa fried in small batches, and free hot
              delivery on orders ₹299 and above. Use code{' '}
              <span className="text-[#C45B38] font-semibold">SIMMIFY10</span> at checkout.
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E5D52]">
          <p>© {new Date().getFullYear()} FoodZone Simmify. Crafted with Three.js &amp; GSAP.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-[#C45B38] transition-colors">
              Top
            </a>
            <a href="#showcase" className="hover:text-[#C45B38] transition-colors">
              3D Showcase
            </a>
            <a href="#menu" className="hover:text-[#C45B38] transition-colors">
              Menu
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
