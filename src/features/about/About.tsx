import { siteContent } from '../../content/site';

export const About = () => {
  return (
    <section className="bg-brand-cream pt-14 lg:pt-[85px]">
      <div className="mx-auto w-[calc(100%-48px)] max-w-[1056px]">
        {/* Cabeçalho no mobile (empilhado acima da imagem, como na referência) */}
        <div className="lg:hidden">
          <p className="text-[12px] font-semibold uppercase leading-[17px] tracking-[0.28em] text-brand">
            A Artista
          </p>
          <h2 className="mt-[10px] font-serif text-[40px] font-bold leading-[1.04] tracking-[-0.01em] text-brand-dark">
            Cada unha,
            <br />
            <span className="font-medium italic text-[1.035em] text-brand">um detalhe seu</span>
          </h2>
        </div>

        <div className="mt-7 flex items-start gap-4 lg:mt-0 lg:gap-0">
          {/* Retrato em arco */}
          <div className="w-[48%] max-w-[360px] shrink-0 lg:ml-[66px] lg:w-[360px]">
            <img
              src={siteContent.about.image}
              alt="Bianca S.B, nail designer"
              className="aspect-[360/460] w-full rounded-b-[12px] rounded-t-[140px] object-cover lg:rounded-t-[180px]"
            />
          </div>

          {/* Texto */}
          <div className="flex flex-1 flex-col self-end lg:ml-[138px] lg:block lg:self-start lg:pt-[110px]">
            <div className="hidden lg:block">
              <p className="text-[12px] font-semibold uppercase leading-[17px] tracking-[0.28em] text-brand">
                A Artista
              </p>
              <h2 className="mt-[11px] font-serif text-[56px] font-bold leading-[1.04] tracking-[-0.01em] text-brand-dark">
                Cada unha,
                <br />
                <span className="font-medium italic text-[1.035em] text-brand">um detalhe seu</span>
              </h2>
            </div>
            <p className="text-[14px] leading-[1.6] text-brand-dark sm:text-[15px] lg:mt-[14px] lg:max-w-[470px] lg:text-[18px] lg:leading-[1.65]">
              {siteContent.about.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
