import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Seals Manufactured", value: 500000, suffix: "+" },
  { label: "Clients Served", value: 1200, suffix: "+" },
  { label: "Countries Supplied", value: 30, suffix: "+" },
];

const LandingStats = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-120px" });
  const values = [useMotionValue(0), useMotionValue(0), useMotionValue(0)];
  const [rendered, setRendered] = useState(["0", "0", "0"]);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setRendered(stats.map((stat) => stat.value.toLocaleString("en-IN")));
      return;
    }

    const controls = values.map((mv, idx) =>
      animate(mv, stats[idx].value, {
        duration: 1.2 + idx * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }),
    );
    const unsubscribers = values.map((mv, idx) =>
      mv.on("change", (v) => {
        setRendered((prev) => {
          const next = [...prev];
          next[idx] = Math.round(v).toLocaleString("en-IN");
          return next;
        });
      }),
    );

    return () => {
      controls.forEach((control) => control.stop());
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [inView, reduceMotion, values]);

  return (
    <section ref={sectionRef} className="py-14 sm:py-16 bg-[linear-gradient(180deg,hsl(var(--background)),hsl(var(--secondary)))]">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-border/70 bg-white/80 backdrop-blur-sm px-6 py-8 sm:px-10 sm:py-10 shadow-[0_24px_56px_-40px_rgba(12,24,28,0.42)]"
        >
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="font-heading text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  {rendered[index]}
                  {stat.suffix}
                </p>
                <p className="text-xs sm:text-sm uppercase tracking-[0.14em] text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LandingStats;
