import { siteContent } from '../../content/site';
import { formatWhatsAppMessage } from '../../lib/whatsapp';
import { HeroBackdrop } from '../../components/art/HeroBackdrop';
import { RotatingSeal } from '../../components/art/RotatingSeal';

const navItems = [
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Menu', href: '#servicos' },
  { label: 'Contato', href: '#contato' },
];

const Logo = ({ className = '' }: { className?: string }) => (
  <a href="#top" className={`font-serif leading-none text-brand-cream ${className}`}>
    <span className="font-bold tracking-[-0.01em]">Bianca S.B</span>{' '}
    <span className="font-medium italic tracking-[-0.01em] text-brand-gold">Nail Designer</span>
  </a>
);

const BookingButton = ({ className = '' }: { className?: string }) => (
  <a
    href={formatWhatsAppMessage([])}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-[8px] rounded-full bg-brand-gold font-semibold text-brand-dark transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.04] ${className}`}
  >
    {siteContent.hero.cta} <span aria-hidden="true">→</span>
  </a>
);

const HeroPhoto = ({ className = '', imgClassName = '' }: { className?: string; imgClassName?: string }) => (
  <div className={className}>
    <div
      className="absolute -bottom-[7px] -left-[8px] right-[3px] top-[5px] rounded-[190px] border border-brand-goldsoft/80"
      aria-hidden="true"
    />
    <img
      src="/images/portfolio/foto_de_unha_2.avif"
      alt="Nail art em tons de rosa com detalhes dourados e flores brancas"
      className={`relative h-full w-full object-cover ${imgClassName}`}
    />
  </div>
);

export const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-dark text-brand-cream">
      {/* ---------- Desktop (lg+) ---------- */}
      <div className="relative hidden h-[715px] w-full lg:block">
        <HeroBackdrop className="absolute inset-0 h-full w-full" />

        <div className="relative z-10 mx-auto h-full w-[calc(100%-48px)] max-w-[1056px]">
          <header className="absolute inset-x-0 top-[34px] z-20 flex items-start justify-between">
            <Logo className="mt-[4px] text-[22px]" />
            <nav aria-label="Navegação principal" className="-mt-[2px] mr-[1px] flex items-center gap-[9.5px] text-[12px] font-medium text-brand-cream">
              {navItems.map((item, index) => (
                <span key={item.href} className="flex items-center gap-[9.5px]">
                  {index > 0 && (
                    <span className="text-brand-cream/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <a href={item.href} className="transition-colors hover:text-brand-gold">
                    {item.label}
                  </a>
                </span>
              ))}
            </nav>
          </header>

          <div className="absolute left-0 top-[166px] z-10 w-[600px]">
            <h1 className="font-serif text-[clamp(74px,7.7vw,99px)] font-bold leading-[0.92] tracking-[-0.02em] text-brand-cream">
              Arte na
              <br />
              ponta
              <br />
              <span className="font-medium italic tracking-[-0.012em] text-brand-gold">dos dedos</span>
            </h1>
            <p className="mt-[31px] text-[19px] leading-[1.5] text-brand-cream">
              {siteContent.hero.subtitle}{' '}
          <a
            href={siteContent.hero.city.mapaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-brand-gold"
          >
            {siteContent.hero.city.nome}
          </a>
          {siteContent.hero.subtitleEnd}
            </p>
            <BookingButton className="mt-[29px] h-[56px] w-[310px] text-[16px]" />
          </div>

          <HeroPhoto
            className="absolute left-[58.6%] top-[124px] z-10 aspect-[370/510] w-[35.04%] max-w-[370px]"
            imgClassName="rounded-[185px]"
          />

          <RotatingSeal className="absolute left-[86.36%] top-[95px] z-20 w-[106px]" />
        </div>
      </div>

      {/* ---------- Mobile / Tablet (< lg) ---------- */}
      <div className="relative lg:hidden">
        <svg
          viewBox="0 0 390 420"
          preserveAspectRatio="xMaxYMax slice"
          className="pointer-events-none absolute bottom-0 right-0 h-[420px] w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-mobile-blue" x1="180" y1="0" x2="390" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#86AECF" />
              <stop offset="0.5" stopColor="#5B8BB5" />
              <stop offset="1" stopColor="#2B5076" />
            </linearGradient>
            <linearGradient id="hero-mobile-wave" x1="0" y1="360" x2="360" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#9EC1DE" />
              <stop offset="1" stopColor="#3F6A92" />
            </linearGradient>
          </defs>
          <path
            fill="url(#hero-mobile-blue)"
            d="M250,0 C 225,40 185,70 182,120 C 180,160 205,180 220,205 C 190,260 165,330 160,420 L 390,420 L 390,0 Z"
          />
          <path
            fill="none"
            stroke="#D9B27A"
            strokeWidth="1"
            opacity="0.8"
            d="M-10,330 C 80,270 190,300 260,330 C 310,352 360,330 400,300"
          />
          <path
            fill="url(#hero-mobile-wave)"
            d="M0,384 C 40,368 90,366 140,382 C 190,398 240,408 290,398 C 330,390 360,398 390,420 L 0,420 Z"
          />
        </svg>

        <div className="relative z-10 px-6 pb-16 pt-6">
          <header className="flex items-center justify-between gap-4">
            <Logo className="text-[19px]" />
            <nav aria-label="Navegação principal" className="hidden items-center gap-[8px] text-[12px] font-medium text-brand-cream sm:flex">
              {navItems.map((item, index) => (
                <span key={item.href} className="flex items-center gap-[8px]">
                  {index > 0 && (
                    <span className="text-brand-cream/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <a href={item.href} className="transition-colors hover:text-brand-gold">
                    {item.label}
                  </a>
                </span>
              ))}
            </nav>
          </header>

          <div className="pt-14">
            <h1 className="font-serif text-[clamp(56px,16vw,84px)] font-bold leading-[0.94] tracking-[-0.02em] text-brand-cream">
              Arte na
              <br />
              ponta
              <br />
              <span className="font-medium italic tracking-[-0.012em] text-brand-gold">dos dedos</span>
            </h1>
            <p className="mt-6 max-w-[320px] text-[17px] leading-[1.55] text-brand-cream">
              {siteContent.hero.subtitle}{' '}
              <a
                href={siteContent.hero.city.mapaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-brand-gold"
              >
                {siteContent.hero.city.nome}
              </a>
              {siteContent.hero.subtitleEnd}
            </p>
            <BookingButton className="mt-7 h-[54px] w-[280px] text-[15px]" />
          </div>

          <div className="relative mx-auto mt-14 w-[74%] max-w-[300px]">
            <HeroPhoto
              className="relative aspect-[370/510] w-full"
              imgClassName="rounded-[150px]"
            />
            <RotatingSeal className="absolute -right-5 -top-7 z-20 w-[88px]" />
          </div>
        </div>
      </div>
    </section>
  );
};
