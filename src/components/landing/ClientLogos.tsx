import dhl from "@/assets/DNL.png";
import fedex from "@/assets/FedEx.png";
import hero from "@/assets/hero.png";
import hyundai from "@/assets/hyundai.png";
import philips from "@/assets/philips.png";
import royalEnfield from "@/assets/royal enfield.png";
import samsung from "@/assets/samsung.png";
import sony from "@/assets/sony.png";
import trent from "@/assets/trent.png";

const logos = [
  { name: "DHL", src: dhl, href: "https://www.dhl.com" },
  { name: "FedEx", src: fedex, href: "https://www.fedex.com" },
  { name: "Hero", src: hero, href: "https://www.heromotocorp.com" },
  { name: "Hyundai Glovis", src: hyundai, href: "https://www.glovis.net" },
  { name: "Philips", src: philips, href: "https://www.philips.com" },
  { name: "Royal Enfield", src: royalEnfield, href: "https://www.royalenfield.com" },
  { name: "Samsung", src: samsung, href: "https://www.samsung.com" },
  { name: "Sony", src: sony, href: "https://www.sony.com" },
  { name: "Trent Limited", src: trent, href: "https://www.trentlimited.com" },
];

const ClientLogos = () => {
  return (
    <section className="py-14 bg-[linear-gradient(120deg,hsl(195,80%,16%),hsl(195,80%,12%))] border-y border-border/10">
      <div className="container mx-auto px-4 sm:px-6">
        <p className="text-center text-white text-xs uppercase tracking-[0.3em] font-semibold mb-10 mt-2">
          Trusted by Industry Leaders
        </p>
      </div>
      <div className="logoStrip">
        <div className="logoTrack">
          {[...logos, ...logos].map((logo, i) => (
            <a
              key={`${logo.name}-${i}`}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="logoLink"
            >
              <img
                src={logo.src}
                alt={`${logo.name} logo`}
                loading="lazy"
                decoding="async"
                className="h-16 w-auto opacity-95 transition-all duration-300 bg-transparent shadow-none"
              />
            </a>
          ))}
        </div>
      </div>
      <style>
        {`
          .logoStrip {
            width: 100%;
            overflow: hidden;
            overflow-y: hidden;
          }
          .logoTrack {
            width: max-content;
            display: flex;
            align-items: center;
            gap: 0;
            padding-bottom: 4px;
            will-change: transform;
            transform: translate3d(0, 0, 0);
            animation: logo-scroll 22s linear infinite;
          }
          .logoLink {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            background: transparent;
            border: none;
            padding: 0 20px;
            box-shadow: none;
            transition: transform 0.2s ease;
          }
          .logoLink:hover { transform: translateY(-2px); }

          .logoStrip:hover .logoTrack {
            animation-play-state: paused;
          }

          @keyframes logo-scroll {
            0% { transform: translate3d(0, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }

          @media (max-width: 768px) {
            .logoTrack { animation-duration: 28s; }
          }

          @media (prefers-reduced-motion: reduce) {
            .logoTrack { animation: none; }
          }
        `}
      </style>
    </section>
  );
};

export default ClientLogos;

