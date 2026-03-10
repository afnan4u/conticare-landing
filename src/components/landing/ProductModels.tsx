import { motion } from "framer-motion";
import ssp1478 from "@/assets/ssp-1478.jpg";
import ssp11 from "@/assets/ssp-11.jpg";
import ssp1n from "@/assets/ssp-1n.jpg";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import TiltCard from "@/components/ui/TiltCard";

const models = [
  {
    name: "SSP-1478",
    image: ssp1478,
    subtitle: "Heavy Duty",
    description: "Our flagship bolt seal designed for high-security container sealing. Features thick steel cable and reinforced bolt mechanism for maximum tamper resistance.",
    specs: ["Cable: 3.5mm galvanized", "Bolt: 18mm diameter", "Pull strength: 15kN+"],
  },
  {
    name: "SSP-11",
    image: ssp11,
    subtitle: "Medium Duty",
    description: "Versatile mid-range bolt seal ideal for standard shipping containers and road transport. Balanced security and cost efficiency for high-volume operations.",
    specs: ["Cable: 2.5mm galvanized", "Bolt: 14mm diameter", "Pull strength: 10kN+"],
  },
  {
    name: "SSP-1N",
    image: ssp1n,
    subtitle: "Standard",
    description: "Lightweight bolt seal for general-purpose cargo sealing. Excellent for domestic transport, warehousing, and applications where cost-efficiency is critical.",
    specs: ["Cable: 1.8mm galvanized", "Bolt: 12mm diameter", "Pull strength: 8kN+"],
  },
];

const ProductModels = () => {
  return (
    <section id="products" className="relative overflow-hidden">
      <div className="bg-primary pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 relative">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6"
          >
            <span className="text-highlight font-semibold text-xs uppercase tracking-[0.25em] mb-5 block">
              Product Range
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-5 leading-tight">
              Bolt Seal Models
            </h2>
            <p className="text-primary-foreground/50 text-base max-w-xl mx-auto">
              Three distinct models engineered for different security levels and application requirements.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="bg-primary pb-20 sm:pb-24 lg:pb-28 relative">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
            {models.map((model, i) => (
              <TiltCard
                key={model.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                intensity={8}
                className="group"
              >
                <div className="bg-primary-foreground/[0.06] rounded-lg overflow-hidden border border-primary-foreground/[0.08] hover:border-highlight/30 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)]">
                  <div className="relative p-5 sm:p-8 flex items-center justify-center h-[320px] sm:h-[400px] overflow-hidden">
                    <motion.img
                      src={model.image}
                      alt={`Conticare ${model.name} bolt seal`}
                      className="max-h-[340px] w-auto object-contain transition-all duration-700 group-hover:scale-110 group-hover:drop-shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
                      loading="lazy"
                      decoding="async"
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <div className="p-5 sm:p-8">
                    <div className="flex items-baseline gap-3 mb-3">
                      <h3 className="font-heading text-xl font-bold text-primary-foreground">{model.name}</h3>
                      <span className="text-highlight text-[11px] font-bold uppercase tracking-[0.15em]">{model.subtitle}</span>
                    </div>
                    <p className="text-primary-foreground/50 text-sm leading-relaxed mb-5">
                      {model.description}
                    </p>
                    <ul className="space-y-1.5 mb-6">
                      {model.specs.map((spec) => (
                        <li key={spec} className="text-primary-foreground/35 text-xs font-medium tracking-wide">- {spec}</li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      onClick={() => trackEvent("request_quote_click", { source: "product_model", model: model.name })}
                      className="inline-flex items-center gap-2 text-highlight text-xs font-bold hover:gap-3 transition-all duration-300 uppercase tracking-[0.15em] group/link"
                    >
                      Request Pricing <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductModels;

