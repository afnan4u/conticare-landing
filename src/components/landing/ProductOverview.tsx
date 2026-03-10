import { motion } from "framer-motion";
import boltSealMain from "@/assets/bolt-seal-main.jpg";
import { CheckCircle } from "lucide-react";

const ProductOverview = () => {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-5 block">
              About the Product
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-6 sm:mb-8 leading-tight">
              High-Security Bolt Seals for Global Cargo Protection
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Conticare bolt seals are precision-manufactured tamper-evident security devices
              designed to protect shipping containers, tanker trucks, and freight wagons during
              transit. Each seal features a unique serial number, robust steel construction,
              and meets international security standards.
            </p>
            <div className="space-y-4">
              {[
                "Heavy-duty steel bolt with galvanized cable",
                "One-time-use tamper-evident locking mechanism",
                "Unique laser-engraved serial numbers",
                "Compliant with ISO 17712:2013 (H class)",
                "Available in multiple sizes and configurations",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="relative group">
              <div className="bg-secondary rounded-lg p-5 sm:p-10 overflow-hidden">
                <motion.img
                  src={boltSealMain}
                  alt="Conticare bolt seal product"
                  className="w-full max-w-lg mx-auto group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.08, clipPath: "inset(0 0 100% 0)" }}
                  whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0% 0)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -bottom-3 sm:-bottom-5 right-2 sm:-right-5 bg-primary text-primary-foreground px-4 sm:px-6 py-2.5 sm:py-3 rounded shadow-xl"
              >
                <span className="font-heading font-bold text-xs tracking-wide uppercase">ISO 17712 Certified</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductOverview;

