import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

interface BannerSlide {
  id: number;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  ctaHref: string;
  accent: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: 1,
    image: "/assets/generated/hero-smartphones.dim_1400x600.jpg",
    eyebrow: "Latest Arrival",
    title: "The New Frontier.",
    subtitle: "Elevate Your Mobile Experience with cutting-edge smartphones.",
    cta: "Shop Smartphones",
    ctaHref: "#products",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    id: 2,
    image: "/assets/generated/hero-laptops.dim_1400x600.jpg",
    eyebrow: "Power Redefined",
    title: "Work Without Limits.",
    subtitle: "Pro-grade laptops for creators, coders & dreamers.",
    cta: "Explore Laptops",
    ctaHref: "#products",
    accent: "from-violet-400 to-purple-600",
  },
  {
    id: 3,
    image: "/assets/generated/hero-audio.dim_1400x600.jpg",
    eyebrow: "Immersive Sound",
    title: "Hear Everything.",
    subtitle: "Premium earbuds & headphones with studio-quality audio.",
    cta: "Shop Audio",
    ctaHref: "#products",
    accent: "from-blue-400 to-indigo-600",
  },
  {
    id: 4,
    image: "/assets/generated/hero-watches.dim_1400x600.jpg",
    eyebrow: "Smart Wearables",
    title: "Life on Your Wrist.",
    subtitle: "Track health, stay connected with premium smart watches.",
    cta: "View Watches",
    ctaHref: "#products",
    accent: "from-amber-400 to-orange-500",
  },
];

const WHATSAPP_URL =
  "https://wa.me/919568149538?text=Hi!%20I%20want%20to%20order%20from%20ElectroMart%20India.";

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [parallaxY, setParallaxY] = useState(0);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      clearTimer();
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 600);
    },
    [isAnimating, clearTimer],
  );

  const goNext = useCallback(() => {
    const next = (current + 1) % SLIDES.length;
    goTo(next);
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + SLIDES.length) % SLIDES.length);
  }, [current, goTo]);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % SLIDES.length;
        goTo(next);
        return prev;
      });
    }, 4500);
    return clearTimer;
  }, [clearTimer, goTo]);

  useEffect(() => {
    const handleScroll = () => {
      setParallaxY(window.scrollY * 0.35);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const slide = SLIDES[current];

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: "min(88vh, 680px)" }}
      aria-label="Hero banner carousel"
    >
      {/* Background image with parallax */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          <div
            className="absolute inset-0 scale-[1.08]"
            style={{ transform: `translateY(${parallaxY}px) scale(1.08)` }}
          >
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div
              key={`eyebrow-${current}`}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-dark border border-white/10 mb-5 fade-in"
            >
              <span
                className={`w-2 h-2 rounded-full bg-gradient-to-r ${slide.accent} animate-pulse`}
              />
              <span className="text-xs font-body font-medium text-white/80 uppercase tracking-widest">
                {slide.eyebrow}
              </span>
            </div>

            {/* Title */}
            <h1
              key={`title-${current}`}
              className="font-display text-5xl lg:text-7xl font-bold text-white leading-tight mb-4 slide-in-up"
            >
              {slide.title}
            </h1>

            {/* Subtitle */}
            <p
              key={`sub-${current}`}
              className="font-body text-lg text-white/70 mb-8 leading-relaxed fade-in"
            >
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div
              key={`cta-${current}`}
              className="flex flex-wrap items-center gap-4 slide-in-up"
            >
              <a
                href={slide.ctaHref}
                data-ocid="hero-cta-shop"
                className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-base text-white bg-gradient-to-r ${slide.accent} hover:scale-105 hover:shadow-glow transition-smooth shadow-lg`}
              >
                {slide.cta}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero-cta-whatsapp"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-display font-semibold text-base text-white glass-dark border border-white/15 hover:border-white/30 hover:bg-white/10 transition-smooth"
              >
                <SiWhatsapp className="w-4 h-4 text-[#25D366]" />
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        data-ocid="hero-prev"
        className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-smooth hover:scale-110"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        data-ocid="hero-next"
        className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full glass-dark border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-smooth hover:scale-110"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            data-ocid={`hero-dot-${i}`}
            className={`rounded-full transition-all duration-400 ${
              i === current
                ? "w-8 h-2 gradient-primary"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroBanner;
