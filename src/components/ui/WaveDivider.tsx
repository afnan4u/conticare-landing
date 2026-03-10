type WaveDividerProps = {
  className?: string;
  flip?: boolean;
};

const WaveDivider = ({ className = "", flip = false }: WaveDividerProps) => {
  return (
    <div className={`pointer-events-none relative -mt-px ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-10 sm:h-14 w-full ${flip ? "rotate-180" : ""}`}
        aria-hidden="true"
      >
        <path
          d="M0,64 C220,116 420,12 720,46 C980,76 1180,124 1440,66 L1440,120 L0,120 Z"
          fill="hsl(var(--background))"
          fillOpacity="0.8"
        />
      </svg>
    </div>
  );
};

export default WaveDivider;
