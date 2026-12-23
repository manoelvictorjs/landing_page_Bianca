interface Props {
  src: string;
  alt: string;
  className?: string;
}

export const ArcImage = ({ src, alt, className = '' }: Props) => (
  <div className={`overflow-hidden rounded-t-[100px] rounded-b-[100px] ${className}`}>
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </div>
);
