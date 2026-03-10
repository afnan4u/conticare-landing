import { motion, useReducedMotion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const FloatingWhatsAppCTA = () => {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Conticare on WhatsApp"
        onClick={() => trackEvent("whatsapp_click", { source: "floating_cta" })}
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={
          reduceMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : {
                opacity: 1,
                y: [0, -5, 0],
                scale: [1, 1.012, 1],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0.25 }
            : {
                opacity: { duration: 0.45 },
                y: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
              }
        }
        whileHover={reduceMotion ? undefined : { scale: 1.08, y: -5 }}
        whileTap={{ scale: 0.985 }}
        className="whatsapp-float fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[60] inline-flex h-14 w-14 items-center justify-center text-white"
      >
        <span className="wa-wave wa-wave-1" aria-hidden="true" />
        <span className="wa-wave wa-wave-2" aria-hidden="true" />
        <span className="wa-wave wa-wave-3" aria-hidden="true" />
        <span className="wa-core" aria-hidden="true">
          <span className="wa-ambient" />
          <span className="wa-orbit" />
          <span className="wa-sheen" />
          <span className="wa-icon-wrap">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.149-.197.298-.767.967-.94 1.166-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.199.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.205-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01a1.092 1.092 0 0 0-.792.372c-.272.298-1.04 1.016-1.04 2.48s1.064 2.875 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.307 1.262.49 1.694.626.711.226 1.359.194 1.871.118.571-.085 1.758-.719 2.006-1.415.248-.697.248-1.293.173-1.415-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.237c.002-5.446 4.432-9.876 9.88-9.876a9.81 9.81 0 0 1 7.011 2.905 9.81 9.81 0 0 1 2.9 7.013c-.002 5.447-4.432 9.877-9.907 9.877M20.52 3.478A11.815 11.815 0 0 0 12.05.004C5.495.004.16 5.339.158 11.894A11.82 11.82 0 0 0 1.71 17.72L0 24l6.427-1.687a11.83 11.83 0 0 0 5.62 1.431h.005c6.554 0 11.89-5.335 11.893-11.891a11.82 11.82 0 0 0-3.425-8.375" />
            </svg>
          </span>
        </span>
      </motion.a>
      <style>{`
        .whatsapp-float {
          isolation: isolate;
        }
        .wa-wave {
          position: absolute;
          inset: 0;
          border-radius: 999px;
          border: 1.5px solid rgba(64, 240, 152, 0.58);
          z-index: 0;
          opacity: 0;
          animation: waWave 2s cubic-bezier(0.16, 0.84, 0.44, 1) infinite;
        }
        .wa-wave-2 {
          animation-delay: 0.66s;
        }
        .wa-wave-3 {
          animation-delay: 1.32s;
          border-color: rgba(64, 240, 152, 0.4);
        }
        .wa-core {
          position: relative;
          z-index: 2;
          width: 56px;
          height: 56px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(circle at 30% 28%, #2dc76d 0%, #0d5a33 54%, #083a21 100%);
          border: 1px solid rgba(141, 255, 199, 0.22);
          box-shadow:
            0 22px 40px -20px rgba(1, 40, 22, 0.95),
            0 10px 24px -12px rgba(0, 26, 14, 0.78),
            inset 0 1px 0 rgba(221, 255, 236, 0.34),
            inset 0 -10px 16px rgba(3, 38, 22, 0.32);
        }
        .wa-ambient {
          position: absolute;
          inset: -8px;
          border-radius: 999px;
          background: radial-gradient(circle at 25% 24%, rgba(174, 255, 213, 0.34) 0%, rgba(95, 255, 170, 0.06) 40%, rgba(255, 255, 255, 0) 62%);
          z-index: 1;
          animation: waBreathe 2.4s ease-in-out infinite;
        }
        .wa-orbit {
          position: absolute;
          inset: 2px;
          border-radius: 999px;
          z-index: 2;
          border: 1px solid rgba(188, 255, 219, 0.24);
          box-shadow: 0 0 16px rgba(82, 255, 173, 0.24);
          animation: waSpin 5s linear infinite;
        }
        .wa-sheen {
          position: absolute;
          inset: 0;
          z-index: 3;
          background: linear-gradient(125deg, transparent 14%, rgba(225,255,238,0.34) 44%, transparent 72%);
          transform: translateX(-135%);
          animation: waSweep 2.2s ease-in-out infinite;
        }
        .wa-icon-wrap {
          width: 34px;
          height: 34px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 4;
          background: rgba(229, 255, 241, 0.18);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.48);
          color: #ffffff;
        }
        @media (prefers-reduced-motion: reduce) {
          .wa-wave,
          .wa-ambient,
          .wa-orbit,
          .wa-sheen {
            animation: none !important;
          }
        }
        @keyframes waWave {
          0% {
            transform: scale(0.84);
            opacity: 0;
          }
          20% {
            opacity: 0.5;
          }
          100% {
            transform: scale(2.08);
            opacity: 0;
          }
        }
        @keyframes waBreathe {
          0%, 100% { transform: scale(0.95); opacity: 0.36; }
          50% { transform: scale(1.1); opacity: 0.12; }
        }
        @keyframes waSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes waSweep {
          0%, 42% { transform: translateX(-135%); opacity: 0; }
          52% { opacity: 1; }
          76%, 100% { transform: translateX(145%); opacity: 0; }
        }
      `}</style>
    </>
  );
};

export default FloatingWhatsAppCTA;
