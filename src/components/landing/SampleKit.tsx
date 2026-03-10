import { motion } from "framer-motion";
import { Package, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import MagneticAnchor from "@/components/ui/MagneticAnchor";

const SampleKit = () => {
  return (
    <section id="sample" className="py-16 bg-primary">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ duration: 0.3 }}
              className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center flex-shrink-0"
            >
              <Package className="w-7 h-7 text-highlight" />
            </motion.div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
                Order a Free Sample Kit
              </h2>
              <p className="text-primary-foreground/60 max-w-lg">
                Test our bolt seals before you commit. Get a free sample kit with all three models - SSP-1478, SSP-11, and SSP-1N.
              </p>
            </div>
          </div>
          <MagneticAnchor
            href="#contact"
            onClick={() => trackEvent("sample_kit_click", { source: "sample_section" })}
            strength={0.2}
            className="inline-flex items-center gap-2 bg-highlight text-primary-foreground font-bold px-8 py-4 rounded hover:shadow-[0_0_25px_hsl(24,85%,52%,0.35)] hover:brightness-110 transition-all duration-300 group flex-shrink-0"
          >
            Request Sample Kit
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </MagneticAnchor>
        </motion.div>
      </div>
    </section>
  );
};

export default SampleKit;

