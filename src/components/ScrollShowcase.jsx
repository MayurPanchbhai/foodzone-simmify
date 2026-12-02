import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Flame, Clock, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuItems';
import { ShowcaseCanvas } from './three/ShowcaseCanvas';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';
import { getFallbackImageDataUri } from '../utils/textureFallback';

gsap.registerPlugin(ScrollTrigger);

function ShowcaseFallback({ activeItem }) {
  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="max-w-sm w-full rounded-3xl overflow-hidden border border-[#E5D9C8] bg-[#FDFBF7] shadow-xl">
        <img
          src={activeItem.image}
          crossOrigin="anonymous"
          onError={(e) => {
            e.currentTarget.src = getFallbackImageDataUri(activeItem);
          }}
          alt={activeItem.name}
          className="w-full h-72 object-cover"
        />
        <div className="p-5">
          <p className="text-xs uppercase tracking-widest text-[#5A6B47] font-semibold">
            {activeItem.category}
          </p>
          <h3 className="font-display text-3xl text-[#1E1814] mt-1">{activeItem.name}</h3>
          <p className="text-[#C45B38] font-bold text-lg mt-2">₹{activeItem.price}</p>
        </div>
      </div>
    </div>
  );
}

export function ScrollShowcase({ inspectTarget, onAddToCart }) {
  const sectionRef = useRef(null);
  const chapterRefs = useRef([]);
  const progressRef = useRef(0);
  const scrollVelocityRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // Sync external "Inspect in 3D" jumps
  useEffect(() => {
    if (!inspectTarget?.id) return;
    const idx = MENU_ITEMS.findIndex((item) => item.id === inspectTarget.id);
    if (idx !== -1) {
      setActiveIndex(idx);
      progressRef.current = idx / Math.max(1, MENU_ITEMS.length - 1);
      chapterRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [inspectTarget]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.6,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          scrollVelocityRef.current = gsap.utils.clamp(-1.5, 1.5, self.getVelocity() / 1200);
          const nextIdx = Math.min(
            MENU_ITEMS.length - 1,
            Math.max(0, Math.round(self.progress * (MENU_ITEMS.length - 1)))
          );
          setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
        },
      });

      chapterRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0.6, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 78%',
              end: 'bottom 35%',
              toggleActions: 'play reverse play reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeItem = MENU_ITEMS[activeIndex] || MENU_ITEMS[0];

  const handleJump = (idx) => {
    setActiveIndex(idx);
    progressRef.current = idx / (MENU_ITEMS.length - 1);
    chapterRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="relative py-24 border-t border-[#E5D9C8] bg-[#F3ECE2]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#5A6B47] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scroll-Driven 3D Culinary Stage</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-[#1E1814] leading-tight">
            Six Iconic Cravings in{' '}
            <span className="italic text-[#C45B38]">Interactive 3D</span>
          </h2>
          <p className="text-[#57493F] mt-3 text-base">
            Scroll through each signature dish below—watch the realistic photography cards smoothly
            glide, tilt, and transition as you explore the kitchen.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left scrolling chapters */}
          <div className="lg:col-span-5 space-y-6 lg:py-8">
            {MENU_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => handleJump(idx)}
                  className={`group rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#FDFBF7] border-[#C45B38]/60 shadow-[0_18px_40px_-16px_rgba(45,32,22,0.16)]'
                      : 'bg-[#FAF6F0]/80 border-[#E5D9C8] hover:border-[#C9B9A6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full bg-[#EEF2E6] text-[#3F4D30] border border-[#5A6B47]/20">
                      0{idx + 1} · {item.category}
                    </span>
                    <span className="text-lg font-extrabold text-[#C45B38]">₹{item.price}</span>
                  </div>

                  <h3 className="font-display text-3xl text-[#1E1814] group-hover:text-[#C45B38] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#57493F] mt-2 leading-relaxed">{item.description}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.notes.map((note) => (
                      <span
                        key={note}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#F3ECE2] text-[#4A3D34] border border-[#E5D9C8]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E5D9C8] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 text-xs text-[#6E5D52]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#5A6B47]" /> {item.prepTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-[#C45B38]" /> {item.calories}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C45B38] hover:bg-[#AF4D2D] text-[#FAF6F0] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add · ₹{item.price}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right sticky 3D realistic photo stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative h-[430px] sm:h-[520px] lg:h-[600px] rounded-3xl border border-[#DFD2C0] bg-gradient-to-b from-[#FAF6F0] to-[#EDE3D5] overflow-hidden shadow-[0_24px_60px_-22px_rgba(45,32,22,0.18)]">
              <WebGLErrorBoundary fallback={<ShowcaseFallback activeItem={activeItem} />}>
                <ShowcaseCanvas
                  progressRef={progressRef}
                  scrollVelocityRef={scrollVelocityRef}
                  onSelectDish={(dish) => onAddToCart(dish)}
                />
              </WebGLErrorBoundary>

              {/* Floating HUD overlay inside 3D viewport */}
              <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="px-3.5 py-1.5 rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-[#E5D9C8] text-xs text-[#4A3D34] shadow-sm">
                  {activeItem.badge} · <strong className="text-[#1E1814]">{activeItem.shortName}</strong>
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-[#E5D9C8] text-xs font-bold text-[#C45B38] shadow-sm">
                  ₹{activeItem.price}
                </div>
              </div>

              {/* Bottom progress selector dots */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 bg-[#FDFBF7]/90 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#E5D9C8] shadow-sm">
                  {MENU_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(idx)}
                      aria-label={`Focus ${item.name}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-[#C45B38]'
                          : 'w-2 bg-[#D3C5B4] hover:bg-[#9B8570]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(activeItem)}
                  className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1E1814] hover:bg-[#342922] text-[#FAF6F0] font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-[#E6B89C]" />
                  <span>Add {activeItem.shortName} · ₹{activeItem.price}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
