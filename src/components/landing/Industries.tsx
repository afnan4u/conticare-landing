import { motion } from "framer-motion";

const industries = [
  "Shipping & Maritime",
  "Logistics & 3PL",
  "Automotive",
  "Pharmaceuticals",
  "FMCG & Retail",
  "Oil & Gas",
  "Electronics",
  "Government & Defence",
];

const Industries = () => {
  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
            Industries We Serve
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Trusted Across Sectors
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((ind, i) => (
            <motion.span
              key={ind}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.08, y: -3, transition: { duration: 0.2 } }}
              className="bg-card text-foreground font-medium text-sm px-7 py-3.5 rounded-full border border-border hover:border-primary/30 hover:shadow-md transition-all duration-300 cursor-default"
            >
              {ind}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
