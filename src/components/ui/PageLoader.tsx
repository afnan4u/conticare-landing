import { AnimatePresence, motion } from "framer-motion";

type PageLoaderProps = {
  active: boolean;
};

const PageLoader = ({ active }: PageLoaderProps) => {
  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="fixed inset-0 z-[120] grid place-items-center bg-[radial-gradient(circle_at_22%_20%,#114d72_0%,#0b2f4a_42%,#071b2b_100%)]"
        >
          <div className="w-[min(88vw,360px)] text-center">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-primary-foreground/90 text-lg sm:text-xl font-heading tracking-[0.16em] uppercase mb-5"
            >
              Conticare
            </motion.p>
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-[linear-gradient(90deg,#57e0f8_0%,#6dd9ae_45%,#fdb46d_100%)]"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default PageLoader;
