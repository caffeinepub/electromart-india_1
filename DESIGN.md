# ElectroMart India — Design Brief

**Tone & Positioning:** Premium minimalism inspired by Apple and OnePlus. Luxury tech retail with refined restraint and strategic visual richness.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | 0.99 0 0 | 0.045 0 0 | Page base, neutral foundation |
| Foreground | 0.15 0 0 | 0.95 0 0 | Body text, primary content |
| Card | 0.97 0 0 | 0.12 0 0 | Product cards, elevated sections |
| Primary | 0.5 0.15 250 | 0.65 0.16 260 | Cyan/electric blue accents, CTA buttons |
| Accent | 0.6 0.18 260 | 0.65 0.16 260 | Interactive highlights, hover states |
| Muted | 0.92 0 0 | 0.2 0 0 | Secondary UI, disabled states |
| Border | 0.88 0 0 | 0.22 0.02 260 | Subtle dividers, card edges |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Error states, warnings |

## Typography

| Layer | Family | Weight | Scale | Role |
|-------|--------|--------|-------|------|
| Display | Space Grotesk | 600–700 | 32–48px | Headlines, hero titles |
| Body | Plus Jakarta Sans | 400–600 | 14–18px | Content, descriptions, UI labels |
| Mono | JetBrains Mono | 400 | 12–14px | Code, specs, technical details |

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | Glass card with shadow-md, sticky position, minimal branding | Navigation anchor, always accessible |
| Hero | Gradient background + parallax overlay, glassmorphism sections | Commanding first impression, featured products |
| Product Grid | Cards with glass effect, hover glow and scale, fade-in animation | Main content, browse experience |
| CTA Buttons | Gradient primary with shadow-glow, scale on hover | Order prompts, WhatsApp conversion |
| Footer | Muted background with border-t, reduced opacity text | Legal, contact, social links |

## Spacing & Rhythm

- **Base unit:** 4px
- **Padding zones:** 20px (mobile), 32px (desktop)
- **Gap (grid):** 20px (products), 16px (components)
- **Rounded corners:** 16px (cards), 24px (buttons), 12px (inputs)

## Animations & Motion

| Animation | Trigger | Duration | Easing | Effect |
|-----------|---------|----------|--------|--------|
| fade-in | Scroll into view | 600ms | ease-out | Opacity 0→1 |
| slide-in-up | Product cards appear | 600ms | ease-out | Y -20px→0, opacity fade |
| scale-in | Modal/popover open | 500ms | ease-out | Scale 0.95→1 |
| float | Continuous (hero icons) | 3s | ease-in-out | Y oscillation ±10px |
| hover-glow | Button/card hover | 300ms | cubic-bezier | Shadow + slight scale |

## Component Patterns

- **Product Card:** Glass container, image top, specs overlay on hover, shadow-glow on interaction
- **CTA Button:** Gradient primary with icon, scale 1.05 on hover, shadow-glow effect
- **Input Fields:** Minimal border, focus ring in primary color, muted background
- **Badge:** Small rounded pill, muted background, foreground text (price, discount, status)

## Signature Details

1. **Glassmorphism:** Cards use 60% opacity background + 12px blur + subtle border
2. **Cyan Accents:** Electric blue (0.65 0.16 260) used sparingly for high-intent actions
3. **Elevation Hierarchy:** 4-tier shadow system (sm → md → lg → elevated + glow)
4. **Parallax Hero:** Background moves slower than content for depth
5. **Premium Spacing:** 20–32px padding creates breathing room, no dense layouts

## Constraints

- No rainbow gradients, no garish neon
- Animations subtle and purposeful, no bouncy or playful motion
- Typography hierarchy strict: display/body/mono, no arbitrary font mixing
- Dark mode default, light mode uses reduced contrast for accessibility
- Mobile-first responsive: 320px (mobile), 768px (tablet), 1024px (desktop)
