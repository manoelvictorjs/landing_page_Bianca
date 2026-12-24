interface Props {
  className?: string;
  fill?: string;
}

export const DripDivider = ({ className = '', fill = "currentColor" }: Props) => (
  <div className={`w-full overflow-hidden leading-[0] ${className}`}>
    <svg viewBox="0 0 1440 120" className="w-full h-24 preserve-3d" style={{ fill }}>
      <path d="M0,0 C240,120 480,120 720,60 C960,0 1200,0 1440,60 L1440,120 L0,120 Z" />
    </svg>
  </div>
);
