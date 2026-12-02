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
      <div className="max-w-sm w-full rounded-3xl overflow-hidden border border-amber-500/30 bg-[#1a110c] shadow-2xl">
        <img
          src={activeItem.image}
          onError={(e) => {
            e.currentTarget.src = getFallbackImageDataUri(activeItem);
          }}
          alt={activeItem.name}
          className="w-full h-72 object-cover"
        />
        <div className="p-5">
          <p className="text-xs uppercase tracking-widest text-amber-400">{activeItem.category}</p>
          <h3 className="font-display text-3xl text-[#f7efe6] mt-1">{activeItem.name}</h3>
          <p className="text-amber-400 font-bold text-lg mt-2">₹{activeItem.price}</p>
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
      // Master scroll progress across the 6 food chapters driving Three.js carousel & shader velocity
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

      // Individual chapter card reveal animations
      chapterRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0.45, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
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
      className="relative py-24 border-t border-amber-500/10 bg-gradient-to-b from-[#0d0907] via-[#130c09] to-[#0d0907]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-amber-400 font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scroll-Driven 3D Culinary Stage</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl text-[#fdf7f0] leading-tight">
            Six Iconic Cravings in{' '}
            <span className="italic text-amber-400">Interactive 3D</span>
          </h2>
          <p className="text-[#b8a596] mt-3 text-base">
            Scroll through each signature dish below—watch the 3D shader cards &amp; sculpted vessels
            rotate, float, and shimmer in real time.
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
                      ? 'bg-gradient-to-br from-[#231610] to-[#160e0a] border-amber-500/50 shadow-2xl shadow-amber-950/30'
                      : 'bg-[#140d0a]/65 border-amber-500/10 hover:border-amber-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] uppercase tracking-[0.2em] font-semibold px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      0{idx + 1} · {item.category}
                    </span>
                    <span className="text-lg font-extrabold text-amber-400">₹{item.price}</span>
                  </div>

                  <h3 className="font-display text-3xl text-[#fdf7f0] group-hover:text-amber-300 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-[#c7b5a6] mt-2 leading-relaxed">{item.description}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.notes.map((note) => (
                      <span
                        key={note}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-[#0d0907]/70 text-[#d8c7b8] border border-amber-500/15"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-amber-500/10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 text-xs text-[#9e8a7b]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" /> {item.prepTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-orange-400" /> {item.calories}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#150c07] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add · ₹{item.price}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right sticky 3D Three.js stage */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative h-[430px] sm:h-[520px] lg:h-[600px] rounded-3xl border border-amber-500/20 bg-gradient-to-br from-[#1b120d]/90 via-[#120b08] to-[#0d0907] overflow-hidden shadow-2xl shadow-black/70">
              {/* Subtle glowing background tint matching active item */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-colors duration-500 opacity-30"
                style={{
                  background: `radial-gradient(circle at 55% 45%, ${activeItem.accent}44, transparent 65%)`,
                }}
              />

              <WebGLErrorBoundary fallback={<ShowcaseFallback activeItem={activeItem} />}>
                <ShowcaseCanvas
                  activeIndex={activeIndex}
                  progressRef={progressRef}
                  scrollVelocityRef={scrollVelocityRef}
                  onSelectDish={(dish) => onAddToCart(dish)}
                />
              </WebGLErrorBoundary>

              {/* Floating HUD overlay inside 3D viewport */}
              <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="px-3.5 py-1.5 rounded-full bg-[#0d0907]/80 backdrop-blur-md border border-amber-500/20 text-xs text-amber-200">
                  {activeItem.badge} · <strong className="text-amber-400">{activeItem.shortName}</strong>
                </div>
                <div className="px-3.5 py-1.5 rounded-full bg-[#0d0907]/80 backdrop-blur-md border border-amber-500/20 text-xs font-bold text-[#fdf7f0]">
                  ₹{activeItem.price}
                </div>
              </div>

              {/* Bottom progress selector dots */}
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 bg-[#0d0907]/80 backdrop-blur-md px-3.5 py-2 rounded-full border border-amber-500/20">
                  {MENU_ITEMS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleJump(idx)}
                      aria-label={`Focus ${item.name}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-amber-400'
                          : 'w-2 bg-amber-500/30 hover:bg-amber-400/60'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onAddToCart(activeItem)}
                  className="pointer-events-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[#150c07] font-bold text-xs shadow-lg shadow-amber-500/25 hover:brightness-110 transition-all cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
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
