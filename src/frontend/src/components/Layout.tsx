import { Link } from "@tanstack/react-router";
import { Menu, Phone, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_LINKS = [
  { label: "Smartphones", category: "smartphones" },
  { label: "Laptops", category: "laptops" },
  { label: "Audio", category: "earbuds" },
  { label: "Watches", category: "smartwatches" },
  { label: "Home", category: "appliances" },
  { label: "Gaming", category: "gaming" },
];

export function Layout({ children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Floating Sticky Header */}
      <header
        data-ocid="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark shadow-elevated border-b border-white/5 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" search={{}} className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-smooth">
              <Zap className="w-4 h-4 text-white" fill="currentColor" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-lg text-foreground tracking-tight">
                ElectroMart
              </span>
              <span className="text-[10px] font-body text-primary/80 tracking-widest uppercase">
                India
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to="/"
                search={{ category: link.category }}
                className="px-4 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/919568149538"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="header-whatsapp"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-sm font-body font-medium hover:bg-[#25D366]/20 transition-smooth"
            >
              <SiWhatsapp className="w-4 h-4" />
              <span className="hidden md:inline">Order on WhatsApp</span>
            </a>
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-smooth text-foreground"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden glass-dark border-t border-white/5 px-6 py-4 animate-slide-in-down">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to="/"
                search={{ category: link.category }}
                className="block py-3 text-sm font-body text-muted-foreground hover:text-foreground border-b border-white/5 last:border-0 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/919568149538"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-4 py-3 text-sm font-body text-[#25D366]"
            >
              <SiWhatsapp className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="bg-background">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      data-ocid="footer"
      className="bg-card border-t border-white/5 pt-16 pb-8"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl text-foreground">
                ElectroMart India
              </span>
            </div>
            <p className="text-sm font-body text-muted-foreground leading-relaxed max-w-xs">
              Your trusted destination for premium electronics. Genuine
              products, best prices, direct customer support.
            </p>
          </div>

          {/* About Us */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              About Us
            </h3>
            <p className="text-sm font-body text-muted-foreground leading-relaxed">
              ElectroMart India brings you the latest electronics at competitive
              prices. We stock genuine products from top brands with dedicated
              customer support via WhatsApp and phone.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">
              Contact & Order
            </h3>
            <div className="space-y-3">
              <a
                href="https://wa.me/919568149538"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer-whatsapp"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] hover:bg-[#25D366]/20 transition-smooth group"
              >
                <SiWhatsapp className="w-5 h-5" />
                <div>
                  <div className="text-sm font-medium">WhatsApp Order</div>
                  <div className="text-xs opacity-70">+91 9568149538</div>
                </div>
              </a>
              <a
                href="tel:+919568149538"
                data-ocid="footer-phone"
                className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20 text-foreground hover:bg-primary/10 transition-smooth"
              >
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-sm font-medium">Call to Order</div>
                  <div className="text-xs text-muted-foreground">
                    +91 9568149538
                  </div>
                </div>
              </a>
              <a
                href="https://www.instagram.com/nikhilsaini_45"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer-instagram"
                className="flex items-center gap-3 p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-400 hover:bg-pink-500/20 transition-smooth"
              >
                <SiInstagram className="w-5 h-5" />
                <div>
                  <div className="text-sm font-medium">Instagram</div>
                  <div className="text-xs opacity-70">@nikhilsaini_45</div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-muted-foreground">
            © {year} ElectroMart India. All rights reserved.
          </p>
          <p className="text-xs font-body text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Layout;
