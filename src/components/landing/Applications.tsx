import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import galleryOne from "@/assets/gallery-1.jpg";
import galleryTwo from "@/assets/gallery-2.jpg";
import galleryThree from "@/assets/gallery-3.jpg";
import WordReveal from "@/components/ui/WordReveal";
import TiltCard from "@/components/ui/TiltCard";

const apps = [
  {
    title: "Port / Container Ship",
    desc: "High-security sealing for export containers and vessel manifests.",
    image: heroBg,
  },
  {
    title: "Road / Freight Truck",
    desc: "Secure trucking lanes with tamper-evident bolt seals.",
    image: galleryOne,
  },
  {
    title: "Rail Cargo",
    desc: "Protect freight wagons across long-haul intercity routes.",
    image: galleryTwo,
  },
  {
    title: "Warehouse / Container Yard",
    desc: "Control access to yards, depots, and storage stacks.",
    image: galleryThree,
  },
];

const Applications = () => {
  return (
    <motion.section
      id="applications"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="py-20 sm:py-24 lg:py-28 bg-primary"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-highlight font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
            Applications
          </span>
          <WordReveal
            text="Built for Every Transport Mode"
            className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-primary-foreground mb-4"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
          {apps.map((a, i) => (
            <TiltCard
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              intensity={8}
              className="group h-full rounded-xl border border-border/60 bg-white p-6 shadow-[0_12px_28px_-24px_rgba(12,24,28,0.25)] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_34px_-26px_rgba(12,24,28,0.35)]"
            >
              <div className="overflow-hidden rounded-lg border border-border/60 bg-muted/40">
                <motion.img
                  src={a.image}
                  alt={a.title}
                  className="h-40 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.06, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="pt-5">
                <h3 className="font-heading font-semibold text-foreground text-base mb-2">{a.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Applications;

