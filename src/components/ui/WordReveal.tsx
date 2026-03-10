import { motion, useReducedMotion } from "framer-motion";
import React from "react";

type WordRevealProps = {
  text: string;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

const revealVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const WordReveal = ({ text, className, as: Tag = "h2" }: WordRevealProps) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      <motion.span
        variants={revealVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-120px" }}
        className="inline-block"
      >
        {text}
      </motion.span>
    </Tag>
  );
};

export default WordReveal;
