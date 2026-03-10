import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TrustAuthority = () => {
  const [ratingText, setRatingText] = useState("0.0");
  const [reviewsText, setReviewsText] = useState("0");
  const ratingValue = useMotionValue(0);
  const reviewsValue = useMotionValue(0);
  const reduceMotion = useReducedMotion();

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-120px" });
  const [yearsText, setYearsText] = useState("0");
  const [clientsText, setClientsText] = useState("0");
  const yearsValue = useMotionValue(0);
  const clientsValue = useMotionValue(0);

  useEffect(() => {
    if (reduceMotion) {
      setRatingText("4.8");
      setReviewsText("250");
      return;
    }
    const ratingControls = animate(ratingValue, 4.8, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
    const reviewsControls = animate(reviewsValue, 250, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
    const ratingUnsub = ratingValue.on("change", (v) => setRatingText(v.toFixed(1)));
    const reviewsUnsub = reviewsValue.on("change", (v) => setReviewsText(Math.round(v).toString()));
    return () => {
      ratingControls.stop();
      reviewsControls.stop();
      ratingUnsub();
      reviewsUnsub();
    };
  }, [ratingValue, reduceMotion, reviewsValue]);

  useEffect(() => {
    if (!statsInView) return;
    if (reduceMotion) {
      setYearsText("15");
      setClientsText("1000");
      return;
    }
    const yearsControls = animate(yearsValue, 15, { duration: 0.9, ease: [0.22, 1, 0.36, 1] });
    const clientsControls = animate(clientsValue, 1000, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
    const yearsUnsub = yearsValue.on("change", (v) => setYearsText(Math.round(v).toString()));
    const clientsUnsub = clientsValue.on("change", (v) => setClientsText(Math.round(v).toString()));
    return () => {
      yearsControls.stop();
      clientsControls.stop();
      yearsUnsub();
      clientsUnsub();
    };
  }, [clientsValue, reduceMotion, statsInView, yearsValue]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[linear-gradient(180deg,rgba(245,247,248,0.9),rgba(236,241,243,0.6))] py-20"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-white/80 shadow-[0_22px_60px_-40px_rgba(12,24,28,0.4)] border border-border/50 backdrop-blur-sm px-6 py-10 md:px-12">
          <div className="rounded-xl bg-white/85 px-5 py-5 shadow-[0_10px_30px_-24px_rgba(12,24,28,0.4)]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-3"
                >
                  <span className="text-2xl font-bold text-foreground">{ratingText}/5</span>
                  <div className="relative flex items-center gap-1 text-amber-400">
                    <div className="flex items-center gap-1 text-amber-200/50">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={`base-${i}`} className="h-4 w-4 fill-amber-200/50 text-amber-200/50" />
                      ))}
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                      className="absolute inset-0 overflow-hidden"
                    >
                      <div className="flex items-center gap-1 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={`fill-${i}`} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
                <span className="text-sm text-muted-foreground font-medium">{reviewsText}+ Verified Reviews</span>
                <div className="inline-flex items-center gap-2 text-xs text-muted-foreground font-semibold uppercase tracking-[0.12em]">
                  <span className="text-foreground/70">Google</span>
                  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.08 1.53 7.48 2.81l5.14-5.14C33.5 4.33 29.15 2 24 2 14.94 2 7.17 7.1 3.44 14.5l6.05 4.7C11.28 13.3 17.16 9.5 24 9.5z"/>
                    <path fill="#4285F4" d="M46 24.5c0-1.62-.14-2.78-.44-3.96H24v7.5h12.5c-.25 2.05-1.6 5.14-4.56 7.22l6.98 5.38C43.5 36.08 46 30.9 46 24.5z"/>
                    <path fill="#FBBC05" d="M9.49 28.2A14.6 14.6 0 0 1 9 24c0-1.47.25-2.88.49-4.2l-6.05-4.7A22 22 0 0 0 2 24c0 3.56.86 6.93 2.44 9.9l6.05-5.7z"/>
                    <path fill="#34A853" d="M24 46c6.5 0 11.94-2.14 15.9-5.8l-6.98-5.38c-1.87 1.3-4.38 2.23-8.92 2.23-6.83 0-12.6-3.8-14.64-9.32l-6.05 5.7C7.15 40.9 14.94 46 24 46z"/>
                  </svg>
                </div>
              </div>
              <div className="text-sm md:text-base text-foreground font-semibold">
                Trusted by 1000+ Logistics &amp; Export Businesses
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent blur-[0.5px] my-8" />

          <div className="grid md:grid-cols-2 gap-6 pb-10">
            {[
              {
                text: "Consistent quality and fast dispatch make Conticare our default partner for high-security seal requirements across multi-port shipments.",
                author: "Operations Head, Maritime Logistics Group",
              },
              {
                text: "Reliable ISO compliance and responsive support. The team understands export timelines and handles urgent volume requests smoothly.",
                author: "Procurement Lead, National Freight & Exports",
              },
            ].map((item) => (
              <motion.div
                key={item.author}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-border/60 bg-white shadow-[0_12px_28px_-24px_rgba(12,24,28,0.35)] p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-sm text-foreground/80 leading-relaxed mb-4">{item.text}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{item.author}</p>
              </motion.div>
            ))}
          </div>

          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-2">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl md:text-3xl font-bold text-foreground"
              >
                {yearsText}+
              </motion.div>
              <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground mt-1">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="text-2xl md:text-3xl font-bold text-foreground"
              >
                {clientsText}+
              </motion.div>
              <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground mt-1">
                Clients Served
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-foreground">
                ISO 17712
              </div>
              <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground mt-1">
                Certified
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-foreground">Pan-India</div>
              <div className="text-xs uppercase tracking-[0.14em] text-muted-foreground mt-1">
                &amp; Export Supply
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default TrustAuthority;
