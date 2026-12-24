import { siteContent } from '../../content/site';

const Star = () => (
  <svg viewBox="0 0 14 14" className="h-[14px] w-[14px] shrink-0 md:h-[16px] md:w-[16px]" aria-hidden="true">
    <path
      d="M7 0 L9 4.2 L13.4 4.7 L10 7.8 L11 12.2 L7 9.9 L3 12.2 L4 7.8 L0.6 4.7 L5 4.2 Z"
      fill="currentColor"
    />
  </svg>
);

export const Testimonials = () => {
  const testimonial = siteContent.testimonials[0];

  return (
    <section className="bg-brand-blue px-6 pb-[72px] pt-[64px] text-center text-brand-cream lg:pb-[106px] lg:pt-[92px]">
      <div className="mx-auto max-w-[1040px]">
        <div className="flex justify-center gap-[7px] text-brand-gold" aria-label="Avaliação 5 de 5 estrelas">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} />
          ))}
        </div>

        <blockquote>
          <p className="mt-[11px] font-serif text-[27px] font-normal leading-[1.3] text-brand-cream sm:text-[36px]">
            &ldquo;{testimonial.text}&rdquo;
          </p>
          <footer className="mt-[21px] font-sans text-[15px] leading-[1.6] text-brand-cream sm:text-[16px]">
            {testimonial.author}
          </footer>
        </blockquote>
      </div>
    </section>
  );
};
