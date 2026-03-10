import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import styles from "./Gallery.module.css";
import WordReveal from "@/components/ui/WordReveal";
type SealCategory = "Plastic Seal" | "Bolt Seal" | "Wire Rope Seal";
type ProductItem = {
  id: string;
  name: string;
  src: string;
  hoverSrc: string;
};

const imageModules = import.meta.glob<{ default: string }>(
  ["@/assets/psp*.png", "@/assets/bsp*.png", "@/assets/wsp*.png"],
  { eager: true },
);
const imageMap = new Map<string, string>(
  Object.entries(imageModules).map(([path, mod]) => [path, mod.default]),
);

const buildProducts = (prefix: string, code: string, titles: string[]) => {
  const matcher = new RegExp(`${prefix}(\\d+)\\.png$`);
  const defaults = [...imageMap.keys()].filter((path) => matcher.test(path));

  return defaults
    .map((path) => {
      const match = path.match(matcher);
      const index = match ? Number(match[1]) : 0;
      const hoverPath = path.replace(`${prefix}${index}.png`, `${prefix}${index}i.png`);
      return {
        id: `${prefix}-${index}`,
        name: titles[index - 1] ?? `${code}${index}`,
        src: imageMap.get(path) ?? "",
        hoverSrc: imageMap.get(hoverPath) ?? imageMap.get(path) ?? "",
        order: index,
      };
    })
    .sort((a, b) => a.order - b.order)
    .map(({ order, ...rest }) => rest);
};

const sealProducts: Record<SealCategory, ProductItem[]> = {
  "Plastic Seal": buildProducts("psp", "PSP", [
    "Conticare Plastic Pull-Tight Seal (With Metal Insert)",
    "Conticare Big Tag - Plastic Pull Tight Seal With Metal Insert",
    "Conticare Plastic Bag Seals (Anchor-Shaped)",
    "Conticare Plastic Drum Seals",
    "Conticare Shoe Tag",
    "Conticare Plastic Fixed Length - Strap Seal Small",
    "Conticare Fire Extinguisher Seal",
    "Conticare Plastic Pull Tight Seals - PTM",
  ]),
  "Bolt Seal": buildProducts("bsp", "BSP", [
    "Conticare Bolt Seal - SSP 1478",
    "Conticare High Security Bolt Seal - SSP 11",
    "Conticare Bolt Seal - SSP 1N",
  ]),
  "Wire Rope Seal": buildProducts("wsp", "WSP", [
    "Double Loop Wire Rope Seal",
    "Conticare Cable Seal",
    "Conticare Pull Tight Cable Seal - PWC",
    "Conitcare Heavy-Duty Pull Tight Cable Seal- PWH100",
  ]),
};

const categories: SealCategory[] = ["Plastic Seal", "Bolt Seal", "Wire Rope Seal"];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const sectionReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

type StripProps = {
  items: ProductItem[];
  ariaLabel: string;
};

const GalleryStrip = ({ items, ariaLabel }: StripProps) => {
  const loopItems = [...items, ...items];

  return (
    <motion.div variants={fadeUp} custom={0.16} className={styles.stripShell}>
      <div className={styles.strip} role="region" aria-label={ariaLabel}>
        <div className={styles.track}>
          {loopItems.map((product, idx) => (
            <article key={`${product.id}-${idx}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <img
                  src={product.src}
                  alt={`${product.name} default`}
                  className={`${styles.imageLayer} ${styles.imageDefault}`}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={product.hoverSrc}
                  alt={`${product.name} alternate`}
                  className={`${styles.imageLayer} ${styles.imageHover}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{product.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<SealCategory>("Plastic Seal");
  const filteredSeals = useMemo(() => sealProducts[activeCategory], [activeCategory]);

  return (
    <motion.section
      id="gallery"
      className={styles.gallerySection}
      variants={sectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} custom={0} className={styles.galleryHeader}>
          <span className={styles.eyebrow}>GALLERY</span>
          <WordReveal text="Security Products Showcase" className={styles.mainTitle} />
          <p className={styles.subcopy}>
            High-security seals and container hardware used across global transport networks.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} custom={0.1} className={styles.groupBlock}>
          <div className={styles.groupHeader}>
            <motion.div
              className={styles.groupLabel}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.span
                className={styles.groupAccent}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
              <motion.span
                className={styles.groupLabelText}
                initial={{ opacity: 0, x: -4 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                Container Security Seals
              </motion.span>
            </motion.div>
            <div className={styles.pillRow} role="tablist" aria-label="Seal categories">
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    className={styles.categoryButton}
                    data-active={isActive}
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <GalleryStrip items={filteredSeals} ariaLabel={activeCategory} />
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Gallery;

