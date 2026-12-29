const services = ['Molde f1', 'Banho de gel', 'Blindagem', 'Nail art', 'Cromado', 'Alongamento'];

const Star = () => (
  <svg
    viewBox="0 0 20 21"
    aria-hidden="true"
    className="ml-[16px] mr-[12px] inline-block h-[17px] w-[16.5px] shrink-0 align-[-1px] md:ml-[24px] md:mr-[20px] md:h-[21px] md:w-[20px] md:align-[-3px]"
  >
    <path
      d="M10 0 C 11.2 6.3 13.9 8.9 20 10.5 C 13.9 12.1 11.2 14.7 10 21 C 8.8 14.7 6.1 12.1 0 10.5 C 6.1 8.9 8.8 6.3 10 0 Z"
      fill="currentColor"
    />
  </svg>
);

const MarqueeGroup = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
  <span
    className="inline-flex shrink-0 items-center"
    aria-hidden={ariaHidden || undefined}
  >
    {services.map((service) => (
      <span key={service} className="inline-flex items-center">
        {service}
        <Star />
      </span>
    ))}
  </span>
);

export const GoldenBand = () => (
  <div className="overflow-hidden border-y border-brand-dark/10 bg-brand-gold py-[9px] text-brand-dark md:py-[20px]">
    <div className="relative -top-[0.5px] md:-top-[3px]">
      <div className="flex w-max animate-marquee whitespace-nowrap font-serif text-[42px] font-extrabold italic leading-[42px] tracking-[-0.004em] md:text-[28px] md:leading-[38px] md:tracking-[-0.025em]">
        {Array.from({ length: 6 }).map((_, index) => (
          <MarqueeGroup key={index} ariaHidden={index > 0} />
        ))}
      </div>
    </div>
  </div>
);
