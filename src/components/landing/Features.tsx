import { motion } from "framer-motion";
import { Shield, Lock, Fingerprint, Barcode, Truck, Award } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

const features = [
  { icon: Shield, title: "ISO 17712 Compliant", desc: "Meets international high-security seal standards for cross-border container transport." },
  { icon: Lock, title: "Tamper-Evident", desc: "One-time-use mechanism shows clear evidence of tampering or unauthorized access." },
  { icon: Fingerprint, title: "Unique Identification", desc: "Laser-engraved serial numbers and barcodes for complete traceability and audit trail." },
  { icon: Barcode, title: "Barcode Ready", desc: "Compatible with logistics scanning systems for seamless supply chain integration." },
  { icon: Truck, title: "Weather Resistant", desc: "Galvanized steel construction withstands harsh weather, saltwater, and extreme temperatures." },
  { icon: Award, title: "Quality Assured", desc: "Each seal undergoes rigorous quality testing before dispatch to ensure consistent performance." },
];

const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-24 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
            Why Conticare
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-4">
            Engineered for Security
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            Every seal is built to international standards with features that protect your cargo end-to-end.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-10 gap-y-8 sm:gap-y-14">
          {features.map((f, i) => (
            <TiltCard
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              intensity={8}
              className="flex gap-5 group rounded-xl border border-border/60 bg-white/85 p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <f.icon className="w-5 h-5 text-primary transition-transform duration-300 group-hover:rotate-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
