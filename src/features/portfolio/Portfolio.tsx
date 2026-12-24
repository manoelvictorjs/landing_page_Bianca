import { siteContent } from '../../content/site';

export const Portfolio = () => {
  return (
    <section
      id="portfolio"
      className="bg-brand-cream pb-[56px] pt-14 md:pb-[88px] lg:pb-[90px] lg:pt-[176px]"
    >
      <div className="mx-auto w-[calc(100%-48px)] max-w-[1056px]">
        <p className="text-[12px] font-semibold uppercase leading-[17px] tracking-[0.28em] text-brand">
          Portfólio
        </p>
        <h2 className="mt-[13px] font-serif text-[40px] font-bold leading-[1.04] tracking-[-0.01em] text-brand-dark sm:text-[56px]">
          Trabalhos
          <br />
          <span className="font-medium italic text-[1.035em] text-brand">recentes</span>
        </h2>

        {/* Grade 2x5 — colunas ímpares em arco, pares em retângulo arredondado */}
        <div className="mt-8 grid grid-cols-2 gap-[15px] sm:grid-cols-3 md:mt-[30px] md:grid-cols-5">
          {siteContent.portfolio.map((item, index) => {
            const isArch = (index % 5) % 2 === 0;
            return (
              <figure
                key={item.id}
                className={`group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-b-[10px] md:rounded-b-[12px] ${
                  isArch
                    ? 'rounded-t-[72px] sm:rounded-t-[84px] md:rounded-t-[100px]'
                    : 'rounded-t-[14px]'
                }`}
              >
                <img
                  src={item.image}
                  alt={`${item.category} — trabalho de Bianca S.B`}
                  loading={index < 5 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
};
