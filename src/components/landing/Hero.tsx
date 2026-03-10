import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Shield, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import MagneticAnchor from "@/components/ui/MagneticAnchor";

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 70]);
  const contentY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -28]);

  const contentVariants = {
    hidden: {},
    show: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.08,
        staggerChildren: shouldReduceMotion ? 0 : 0.11,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.54,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.35,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-screen min-h-[640px] sm:min-h-[700px] max-h-[900px] flex items-start overflow-hidden w-full max-w-full pt-[calc(var(--header-offset,88px)+0.25rem)] sm:pt-[calc(var(--header-offset,96px)+0.5rem)]"
    >
      <motion.div
        className="absolute inset-0 w-full max-w-[100vw] left-0 right-0"
        style={{ y: backgroundY }}
        initial={{ opacity: 0.55, scale: shouldReduceMotion ? 1 : 1.035 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/hero-bg.jpg"
          alt="Container terminal at dusk"
          className="w-full h-full object-cover max-w-[100vw]"
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(195,80%,12%)]/95 via-[hsl(195,80%,15%)]/72 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(195,60%,12%)]/82 via-transparent to-[hsl(195,80%,18%)]/45" />
        <motion.div
          className="absolute -left-24 top-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(111,226,255,0.34),rgba(111,226,255,0)_68%)] blur-2xl"
          animate={shouldReduceMotion ? undefined : { x: [0, 24, -10, 0], y: [0, -18, 12, 0] }}
          transition={shouldReduceMotion ? undefined : { duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-5%] bottom-[14%] h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(253,173,109,0.28),rgba(253,173,109,0)_70%)] blur-2xl"
          animate={shouldReduceMotion ? undefined : { x: [0, -22, 8, 0], y: [0, 18, -12, 0] }}
          transition={shouldReduceMotion ? undefined : { duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        {!shouldReduceMotion ? (
          <div className="pointer-events-none absolute inset-0">
            {Array.from({ length: 12 }).map((_, idx) => (
              <motion.span
                key={idx}
                className="absolute h-1.5 w-1.5 rounded-full bg-white/25 blur-[1px]"
                style={{
                  left: `${8 + (idx * 7.5) % 86}%`,
                  top: `${12 + (idx * 6.8) % 72}%`,
                }}
                animate={{ y: [0, -14, 0], opacity: [0.15, 0.55, 0.15] }}
                transition={{ duration: 3 + (idx % 4), delay: idx * 0.15, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
        ) : null}
      </motion.div>

      <motion.div className="w-full max-w-full relative z-10" style={{ y: contentY }}>
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            className="max-w-3xl"
            variants={contentVariants}
            initial="hidden"
            animate="show"
            transition={shouldReduceMotion ? undefined : { duration: 0.8 }}
          >
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
              <motion.div
                className="w-8 h-[2px] bg-highlight"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, delay: shouldReduceMotion ? 0 : 0.06 }}
                style={{ transformOrigin: "left" }}
              />
              <Shield className="w-4 h-4 text-highlight" />
              <span className="text-highlight font-semibold text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.2em] uppercase">
                ISO 17712 Certified - High-Security Seals
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="relative font-heading text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-extrabold text-primary-foreground leading-[0.95] mb-6 sm:mb-8 tracking-tight"
            >
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -left-8 -top-8 h-28 w-56 rounded-full bg-[radial-gradient(circle,rgba(128,236,255,0.38),rgba(128,236,255,0)_72%)] blur-2xl"
                animate={shouldReduceMotion ? undefined : { opacity: [0.5, 0.2, 0.5], scale: [1, 1.08, 1] }}
                transition={shouldReduceMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              />
              Seal Cargo
              <br />
              <span className="premium-gradient-text inline-block">Securely.</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-primary-foreground/75 text-base sm:text-lg md:text-xl max-w-lg leading-relaxed mb-8 sm:mb-12"
            >
              Premium bolt seals engineered for containers, tankers, and cargo transport.
              Trusted by leading logistics companies across 30+ countries.
            </motion.p>

            <motion.div
              variants={ctaVariants}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-10 sm:mb-14 w-full sm:w-auto"
            >
              <motion.div variants={ctaVariants}>
                <MagneticAnchor
                  href="#contact"
                  onClick={() => trackEvent("request_quote_click", { source: "hero" })}
                  strength={0.22}
                  className="group gpu-layer relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-md bg-highlight px-8 py-4 text-sm font-bold tracking-wide uppercase text-primary-foreground shadow-[0_14px_28px_-16px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-1 hover:brightness-110 hover:shadow-[0_22px_38px_-16px_rgba(0,0,0,0.55)]"
                >
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.45)_45%,transparent_72%)] translate-x-[-140%] group-hover:translate-x-[150%] transition-transform duration-700" />
                  <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black" />
                  <span className="relative flex items-center gap-2">
                    Request Pricing
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </span>
                </MagneticAnchor>
              </motion.div>
              <motion.div variants={ctaVariants}>
                <MagneticAnchor
                  href="#sample"
                  onClick={() => trackEvent("sample_kit_click", { source: "hero" })}
                  strength={0.16}
                  className="gpu-layer inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-primary-foreground/25 text-primary-foreground font-medium text-sm px-8 py-4 rounded hover:bg-primary-foreground/10 hover:border-primary-foreground/40 transition-all duration-300 tracking-wide uppercase"
                >
                  Order Sample Kit
                </MagneticAnchor>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-primary-foreground/50 text-xs font-medium tracking-wide uppercase"
            >
              <span>ISO 17712:2013</span>
              <span className="w-1 h-1 bg-primary-foreground/20 rounded-full" />
              <span>Tamper-Evident</span>
              <span className="w-1 h-1 bg-primary-foreground/20 rounded-full" />
              <span>Custom Serialisation</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
