import { useMemo, useState } from 'react';
import { siteContent } from '../../content/site';
import { formatWhatsAppMessage } from '../../lib/whatsapp';

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" className="h-[16px] w-[16px]" aria-hidden="true">
    <path
      d="M3.2 8.4 L6.6 11.8 L12.8 4.6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 16 16" className="h-[15px] w-[15px]" aria-hidden="true">
    <path
      d="M8 3.2 V12.8 M3.2 8 H12.8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

export const Services = () => {
  // O primeiro serviço já vem marcado (como na referência)
  const [selectedIds, setSelectedIds] = useState<string[]>(['1']);

  const selectedNames = useMemo(
    () =>
      siteContent.services
        .filter((service) => selectedIds.includes(service.id))
        .map((service) => service.name),
    [selectedIds],
  );

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section id="servicos" className="bg-brand-dark pb-[72px] pt-[64px] text-brand-cream lg:pb-[90px] lg:pt-[110px]">
      <div className="mx-auto flex w-[calc(100%-48px)] max-w-[1056px] flex-col gap-y-9 lg:grid lg:grid-cols-[1fr_492px] lg:gap-x-[117px]">
        {/* Coluna esquerda: título + CTA (no mobile a CTA vira item próprio, com order-3, depois da lista) */}
        <div className="contents lg:col-start-1 lg:row-start-1 lg:block">
          <div className="order-1">
            <p className="text-[12px] font-semibold uppercase leading-[17px] tracking-[0.28em] text-brand-gold">
              Menu
            </p>
            <h2 className="mt-[13px] font-serif text-[40px] font-bold leading-[1.04] tracking-[-0.01em] text-brand-cream sm:text-[56px]">
              Monte seu
              <br />
              <span className="font-medium italic text-[1.035em] text-brand">atendimento</span>
            </h2>
            <p className="mt-[20px] hidden text-[16px] leading-[1.6] text-brand-cream/90 lg:block">
              Escolha os serviços e envie o pedido pronto.
            </p>
          </div>

          <a
            href={formatWhatsAppMessage(selectedNames)}
            target="_blank"
            rel="noopener noreferrer"
            className="order-3 flex h-[56px] w-full items-center justify-center gap-[8px] rounded-full bg-brand-gold text-[16px] font-semibold text-brand-dark transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.04] lg:mt-[27px] lg:w-[300px]"
          >
            Enviar escolha no WhatsApp <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Lista de serviços */}
        <ul className="order-2 lg:col-start-2 lg:row-start-1">
          {siteContent.services.map((service, index) => {
            const isSelected = selectedIds.includes(service.id);
            return (
              <li
                key={service.id}
                className="relative flex h-[86px] items-start justify-between border-b border-brand/40 lg:h-[98.5px]"
              >
                <div className="flex items-start gap-[11px] pt-[16px] lg:gap-[13.5px] lg:pt-[24px]">
                  <span className="w-[20px] shrink-0 pt-[6px] font-serif text-[16px] font-bold italic leading-none text-brand-gold lg:-ml-[3px] lg:w-auto lg:pt-[15px] lg:text-[20px]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-[20px] font-bold leading-[1.2] text-brand-cream">
                      {service.name}
                    </h3>
                    <p className="mt-[11px] text-[13px] leading-none text-brand-cream/70">
                      {service.price} · {service.duration}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-pressed={isSelected}
                  aria-label={
                    isSelected
                      ? `Remover ${service.name} do pedido`
                      : `Adicionar ${service.name} ao pedido`
                  }
                  className={`absolute right-0 top-[14px] flex h-[44px] w-[44px] items-center justify-center rounded-full border transition-colors duration-300 lg:top-[27px] ${
                    isSelected
                      ? 'border-brand-gold bg-brand-gold text-brand-dark'
                      : 'border-brand-gold/80 bg-transparent text-brand-gold hover:bg-brand-gold/10'
                  }`}
                >
                  {isSelected ? <CheckIcon /> : <PlusIcon />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
