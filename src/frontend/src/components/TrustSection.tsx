import { cn } from "@/lib/utils";
import { Headphones, ShieldCheck, Tag, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface TrustPillar {
  icon: React.ReactNode;
  title: string;
  description: string;
  glowColor: string;
}

const PILLARS: TrustPillar[] = [
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: "Genuine Products",
    description:
      "100% authentic electronics directly sourced from authorized distributors.",
    glowColor: "group-hover:shadow-[0_0_24px_oklch(0.65_0.16_260/0.3)]",
  },
  {
    icon: <Tag className="w-7 h-7" />,
    title: "Best Prices",
    description:
      "Competitive pricing with transparent discounts. No hidden charges ever.",
    glowColor: "group-hover:shadow-[0_0_24px_oklch(0.65_0.19_145/0.3)]",
  },
  {
    icon: <Truck className="w-7 h-7" />,
    title: "Reliable Delivery",
    description:
      "Estimated 4–7 business days. Paid delivery to all major cities across India.",
    glowColor: "group-hover:shadow-[0_0_24px_oklch(0.65_0.22_40/0.3)]",
  },
  {
    icon: <Headphones className="w-7 h-7" />,
    title: "Direct Support",
    description:
      "Reach us directly via WhatsApp or phone for instant customer assistance.",
    glowColor: "group-hover:shadow-[0_0_24px_oklch(0.65_0.25_16/0.3)]",
  },
];

const ICON_COLORS = [
  "text-primary bg-primary/10 border-primary/20",
  "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "text-rose-400 bg-rose-400/10 border-rose-400/20",
];

function PillarCard({ pillar, index }: { pillar: TrustPillar; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "group relative rounded-2xl p-6 glass-dark border border-white/8",
        "hover:border-white/20 transition-all duration-400",
        pillar.glowColor,
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        "transition-all duration-600",
      )}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Subtle gradient bg on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-gradient-to-br from-white/3 to-transparent pointer-events-none" />

      <div
        className={cn(
          "inline-flex items-center justify-center w-14 h-14 rounded-xl border mb-4 transition-transform duration-300 group-hover:scale-110",
          ICON_COLORS[index],
        )}
      >
        {pillar.icon}
      </div>

      <h3 className="font-display font-bold text-base text-foreground mb-2">
        {pillar.title}
      </h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        {pillar.description}
      </p>
    </div>
  );
}

export function TrustSection() {
  return (
    <section
      className="py-20 bg-gradient-to-b from-background to-card/30"
      data-ocid="trust-section"
      aria-labelledby="trust-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-xs font-body font-semibold uppercase tracking-widest text-primary mb-3">
            Why ElectroMart
          </p>
          <h2
            id="trust-heading"
            className="font-display text-3xl lg:text-4xl font-bold gradient-text"
          >
            Shop with Confidence
          </h2>
          <p className="font-body text-muted-foreground mt-3 max-w-md mx-auto text-sm">
            Trusted by thousands of customers across India for premium
            electronics.
          </p>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustSection;
