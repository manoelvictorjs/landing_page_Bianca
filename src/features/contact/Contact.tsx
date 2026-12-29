import { siteContent } from '../../content/site';
import { formatWhatsAppMessage } from '../../lib/whatsapp';

export const Contact = () => {
  const { address, hours, instagram } = siteContent.contact;

  return (
    <footer className="bg-brand-dark px-6 pb-[72px] pt-[60px] text-center text-brand-cream lg:pb-[88px] lg:pt-[111px]">
      <div className="mx-auto max-w-[900px]">
        <h2 className="font-serif text-[40px] font-bold leading-[1.0] tracking-[-0.01em] text-brand-cream sm:text-[56px]">
          Sua vez de
          <br />
          <span className="font-medium italic text-[1.035em] text-brand">brilhar</span>
        </h2>

        <p className="mt-[22px] text-[15px] leading-[1.5] text-brand-cream">
          {address} <span className="text-brand-cream/60">·</span> {hours}
        </p>
        
        <p className="mt-2 text-[15px] leading-[1.5] text-brand-cream">
          <a
            href="https://instagram.com/_nailsbsb"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-brand-gold"
          >
            {instagram}
          </a>
        </p>

        {siteContent.contact.mapEmbedUrl && (
          <div className="mx-auto mt-8 max-w-[600px] overflow-hidden rounded-2xl border border-white/10 grayscale-[0.3] transition-all hover:grayscale-0">
            <iframe
              src={siteContent.contact.mapEmbedUrl}
              width="100%"
              height="300"
              style={{ border: 0 }}
              allow="fullscreen"
              allowFullScreen
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms allow-presentation"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Localização de Bianca S.B Nail Designer"
            ></iframe>
          </div>
        )}

        <a
          href={formatWhatsAppMessage([])}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-[38px] inline-flex h-[56px] w-[300px] items-center justify-center gap-[8px] rounded-full bg-brand-gold text-[16px] font-semibold text-brand-dark transition-all duration-300 hover:-translate-y-0.5 hover:brightness-[1.04]"
        >
          Chamar no WhatsApp <span aria-hidden="true">→</span>
        </a>
      </div>
    </footer>
  );
};
