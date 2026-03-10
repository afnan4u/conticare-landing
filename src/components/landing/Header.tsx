import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "@/assets/conticare-logo.png";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import MagneticAnchor from "@/components/ui/MagneticAnchor";

const navItems = [
  { label: "Products", href: "#products" },
  { label: "Features", href: "#features" },
  { label: "Applications", href: "#applications" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const updateScrolled = () => {
      const y = window.scrollY;
      // Hysteresis prevents flicker/seam near top while scrolling up/down.
      setScrolled((prev) => {
        if (!prev && y > 24) return true;
        if (prev && y < 8) return false;
        return prev;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(updateScrolled);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const root = document.documentElement;

    const syncHeaderOffset = () => {
      const headerHeight = headerRef.current?.offsetHeight ?? 88;
      root.style.setProperty("--header-offset", `${headerHeight}px`);
    };

    syncHeaderOffset();
    window.addEventListener("resize", syncHeaderOffset);

    const observer = new ResizeObserver(syncHeaderOffset);
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener("resize", syncHeaderOffset);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${scrolled
          ? "bg-primary py-4"
          : "bg-transparent py-4 sm:py-6"
        }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center group" onClick={closeMenu}>
          <img
            src={logo}
            alt="Conticare"
            className="h-7 sm:h-8 md:h-10 brightness-0 invert transition-transform duration-500 group-hover:scale-105 group-hover:brightness-110"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
        </a>

        <nav className="hidden md:flex items-center gap-4 lg:gap-5">
          {navItems.map((item, idx) => (
            <div key={item.label} className="flex items-center gap-4 lg:gap-5">
              <a
                href={item.href}
                className="text-primary-foreground/85 hover:text-primary-foreground text-[0.98rem] lg:text-base font-semibold transition-colors leading-none py-1"
              >
                {item.label}
              </a>
              {idx < navItems.length - 1 ? (
                <span aria-hidden="true" className="h-4 w-px bg-primary-foreground/25" />
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href="tel:+919403893315"
            className="hidden lg:inline-flex items-center gap-2 border border-primary-foreground/25 text-primary-foreground/90 font-semibold text-xs uppercase tracking-[0.08em] px-4 py-2.5 rounded hover:bg-primary-foreground/10 hover:border-primary-foreground/40 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Us
          </a>
          <MagneticAnchor
            href="#contact"
            onClick={() => trackEvent("request_quote_click", { source: "header" })}
            strength={0.16}
            className="group hidden md:inline-flex relative items-center gap-2 overflow-hidden rounded-md bg-highlight px-5 py-2.5 text-sm font-bold tracking-[0.02em] text-primary-foreground shadow-[0_10px_24px_-14px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(24,85%,55%)] hover:shadow-[0_16px_32px_-14px_rgba(0,0,0,0.5)]"
          >
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.4)_45%,transparent_70%)] translate-x-[-145%] group-hover:translate-x-[160%] transition-transform duration-700" />
            <span className="relative">Request Pricing</span>
            <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticAnchor>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-primary-foreground/15 bg-primary"
          >
            <nav className="container mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={() => {
                  trackEvent("request_quote_click", { source: "header_mobile" });
                  closeMenu();
                }}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded bg-highlight px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-110"
              >
                <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.35)_45%,transparent_70%)] translate-x-[-145%] group-hover:translate-x-[160%] transition-transform duration-700" />
                <span className="relative">Request Pricing</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="text-primary-foreground/85 hover:text-primary-foreground text-sm font-medium py-2 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
