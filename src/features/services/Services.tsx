import { siteContent } from '../../content/site';

export const Services = () => {
  return (
    <section className="py-20 px-8 bg-brand-dark text-brand-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Lado Esquerdo */}
        <div>
          <p className="text-brand-gold uppercase tracking-widest text-sm mb-2">Menu</p>
          <h2 className="text-5xl font-serif mb-4">Monte seu <span className="italic">atendimento</span></h2>
          <p className="text-brand-cream/70 mb-8">Escolha os serviços e envie o pedido pronto.</p>
          <button className="px-8 py-3 bg-brand-gold text-brand-dark font-semibold rounded-full hover:opacity-90 transition-opacity">
            Enviar escolha no WhatsApp →
          </button>
        </div>

        {/* Lado Direito (Lista) */}
        <div className="space-y-6">
          {siteContent.services.map((service, index) => (
            <div key={service.id} className="flex justify-between items-center border-b border-brand-cream/20 pb-4">
              <div className="flex items-center gap-4">
                <span className="text-brand-gold font-serif text-xl">0{index + 1}</span>
                <div>
                  <h3 className="text-xl font-serif">{service.name}</h3>
                  <p className="text-sm opacity-70">R$ {service.price} - {service.duration}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full border border-brand-gold flex items-center justify-center">
                +
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
