import { useState } from 'react';
import { siteContent } from '../../content/site';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-8 bg-brand-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* Lado Esquerdo */}
        <div>
          <p className="text-brand-dark/40 uppercase tracking-[0.2em] text-xs font-sans mb-2">Antes de vir</p>
          <h2 className="text-5xl font-serif text-brand-dark leading-tight">
            Dúvidas <br />
            <span className="italic text-brand-DEFAULT">frequentes</span>
          </h2>
        </div>

        {/* Lado Direito - Acordeão */}
        <div className="space-y-4">
          {siteContent.faq.map((item, index) => (
            <div key={index} className="border-b border-brand-dark/10 pb-6">
              <button 
                className="w-full text-left font-serif text-xl flex justify-between items-center group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`${openIndex === index ? 'text-brand-DEFAULT' : 'text-brand-dark'}`}>
                   {openIndex === index ? '▼' : '▶'} <span className="ml-2">{item.question}</span>
                </span>
              </button>
              {openIndex === index && (
                <div className="mt-4 pl-6 text-brand-dark/70 font-sans leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
