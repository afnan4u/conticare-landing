import { useEffect } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type MagneticAnchorProps = ComponentPropsWithoutRef<"a"> & {
  strength?: number;
  disableOnMobile?: boolean;
};

const MagneticAnchor = ({
  strength = 0.2,
  disableOnMobile = true,
  onMouseMove,
  onMouseLeave,
  children,
  ...props
}: MagneticAnchorProps) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.2 });
  const my = useSpring(y, { stiffness: 200, damping: 16, mass: 0.2 });

  useEffect(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      {...props}
      style={{ x: mx, y: my }}
      onMouseMove={(event) => {
        const isCoarsePointer =
          disableOnMobile &&
          typeof window !== "undefined" &&
          window.matchMedia("(hover: none), (pointer: coarse)").matches;

        if (!isCoarsePointer) {
          const bounds = event.currentTarget.getBoundingClientRect();
          const localX = event.clientX - bounds.left - bounds.width / 2;
          const localY = event.clientY - bounds.top - bounds.height / 2;
          x.set(localX * strength);
          y.set(localY * strength);
        }

        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        x.set(0);
        y.set(0);
        onMouseLeave?.(event);
      }}
    >
      {children}
    </motion.a>
  );
};

export default MagneticAnchor;
