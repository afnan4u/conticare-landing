import type { ComponentPropsWithoutRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

type TiltCardProps = ComponentPropsWithoutRef<typeof motion.div> & {
  intensity?: number;
};

const TiltCard = ({ intensity = 10, onMouseMove, onMouseLeave, style, children, ...props }: TiltCardProps) => {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shadowX = useMotionValue(0);
  const shadowY = useMotionValue(0);

  const springX = useSpring(rotateX, { stiffness: 160, damping: 14, mass: 0.3 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 14, mass: 0.3 });
  const springShadowX = useSpring(shadowX, { stiffness: 140, damping: 14, mass: 0.35 });
  const springShadowY = useSpring(shadowY, { stiffness: 140, damping: 14, mass: 0.35 });
  const dynamicShadow = useMotionTemplate`${springShadowX}px ${springShadowY}px 40px -22px rgba(10, 26, 35, 0.45)`;

  return (
    <motion.div
      {...props}
      style={{
        ...style,
        rotateX: springX,
        rotateY: springY,
        boxShadow: dynamicShadow,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      onMouseMove={(event) => {
        const isCoarsePointer =
          typeof window !== "undefined" &&
          window.matchMedia("(hover: none), (pointer: coarse)").matches;

        if (!isCoarsePointer) {
          const bounds = event.currentTarget.getBoundingClientRect();
          const localX = event.clientX - bounds.left;
          const localY = event.clientY - bounds.top;
          const percentX = localX / bounds.width;
          const percentY = localY / bounds.height;
          const tiltX = (0.5 - percentY) * intensity;
          const tiltY = (percentX - 0.5) * intensity;
          rotateX.set(tiltX);
          rotateY.set(tiltY);
          shadowX.set((percentX - 0.5) * 18);
          shadowY.set((percentY - 0.5) * 24);
        }

        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        rotateX.set(0);
        rotateY.set(0);
        shadowX.set(0);
        shadowY.set(0);
        onMouseLeave?.(event);
      }}
    >
      {children}
    </motion.div>
  );
};

export default TiltCard;
