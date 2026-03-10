import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import WordReveal from "@/components/ui/WordReveal";
import TiltCard from "@/components/ui/TiltCard";
import serialImage from "@/assets/feature-serial-generated.svg";
import logoImage from "@/assets/feature-logo-generated.svg";
import colourImage from "@/assets/feature-colour-generated.svg";
import bulkImage from "@/assets/feature-bulk-generated.svg";

const features = [
  {
    title: "Serial Numbering",
    desc: "Laser-engraved sequential or random serial numbers for traceability.",
    image: serialImage,
    alt: "Close-up of container seal with visible serial numbering",
  },
  {
    title: "Logo Marking",
    desc: "Custom company logo and branding embossed or printed on the seal body.",
    image: logoImage,
    alt: "Security seal with visible logo marking",
  },
  {
    title: "Colour Variants",
    desc: "Available in blue, red, green, yellow, and custom colours for route identification.",
    image: colourImage,
    alt: "Colour-rich logistics scene representing route colour variants",
  },
  {
    title: "Bulk Supply",
    desc: "Large-volume manufacturing with consistent quality and competitive pricing.",
    image: bulkImage,
    alt: "Large-scale freight movement representing bulk supply operations",
  },
];

const showcaseBadges = [
  "Tamper Evident",
  "Serial Number Tracking",
  "Custom Logo Branding",
  "Bulk Manufacturing",
];

const Customisation = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoFrameRef = useRef<HTMLDivElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const setPlaybackRate = () => {
      video.playbackRate = 0.8;
    };

    setPlaybackRate();
    video.addEventListener("loadedmetadata", setPlaybackRate);
    video.addEventListener("play", setPlaybackRate);

    return () => {
      video.removeEventListener("loadedmetadata", setPlaybackRate);
      video.removeEventListener("play", setPlaybackRate);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    if (video.paused) {
      void video.play().catch(() => {});
    }
  }, [isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    const frame = videoFrameRef.current;
    if (!video || !frame) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (!entry) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          video.currentTime = 0;
          void video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      },
      { threshold: [0, 0.55, 1] },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="pt-14 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 bg-secondary"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16"
        >
          <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
            Customisation
          </span>
          <WordReveal
            text="Tailored to Your Requirements"
            className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-4"
          />
          <p className="text-muted-foreground text-base max-w-2xl mx-auto">
            Every seal can be customised to match your brand and operational needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature, index) => (
            <TiltCard
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              intensity={8}
              className="group h-full rounded-xl border border-border/60 bg-white p-6 shadow-[0_12px_28px_-24px_rgba(12,24,28,0.25)] transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_34px_-26px_rgba(12,24,28,0.35)]"
            >
              <div className="overflow-hidden rounded-lg border border-border/60 bg-muted/40">
                <motion.img
                  src={feature.image}
                  alt={feature.alt}
                  className="h-40 w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, y: 16, scale: 1.05 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <div className="pt-5">
                <h3 className="font-heading font-semibold text-foreground text-base mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </TiltCard>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-16 rounded-[24px] bg-[linear-gradient(140deg,hsl(var(--primary)/0.2)_0%,hsl(var(--primary)/0.1)_40%,hsl(var(--secondary))_100%)] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
        >
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center mb-8 sm:mb-10">
              <span className="text-primary font-semibold text-xs uppercase tracking-[0.24em] mb-3 block">
                Product Demonstration
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                See How Conticare Security Seals Protect Every Shipment
              </h3>
              <p className="text-muted-foreground text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Watch how our tamper-evident seals secure containers across ports, rail cargo, road freight, and
                storage yards.
              </p>
            </div>

            <div className="relative rounded-[20px] bg-[hsl(var(--primary)/0.1)] p-4 sm:p-6 lg:p-[30px] shadow-[0_24px_56px_-34px_hsl(var(--foreground)/0.38)]">
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_48%,hsl(var(--primary)/0.22),transparent_65%)] blur-2xl" />
              <div
                className="mx-auto relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden border border-white/20 shadow-[0_26px_70px_-30px_rgba(0,0,0,0.55)]"
                ref={videoFrameRef}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 pointer-events-none z-[1]" />
                <video
                  ref={videoRef}
                  className="block w-full h-full object-contain bg-[#071d2c]"
                  src="/conticare-2.mp4"
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                />
                <button
                  type="button"
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm border border-white/20 transition-colors duration-200 hover:bg-black/70"
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
              {showcaseBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-full bg-[hsl(var(--primary)/0.12)] px-4 py-2 text-xs sm:text-sm font-medium text-foreground border border-[hsl(var(--primary)/0.2)] transition-all duration-300 hover:bg-[hsl(var(--primary)/0.18)] hover:-translate-y-0.5"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Customisation;
